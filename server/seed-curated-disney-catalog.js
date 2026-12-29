import "dotenv/config";
import pg from "pg";
import { curatedFilms } from "./curated-disney-data.js";
import { curatedCharacterVoices } from "./curated-voice-data.js";
import { officialDisneyFilms } from "./official-disney-data.js";

const { Pool } = pg;
const pool = new Pool({
  host: process.env.PGHOST || "localhost",
  port: Number(process.env.PGPORT || 5432),
  database: process.env.PGDATABASE || "disney_archive",
  user: process.env.PGUSER || "postgres",
  password: process.env.PGPASSWORD,
});

let translatedCharacters = 0;
let translatedWorks = 0;

try {
  await pool.query("ALTER TABLE characters ADD COLUMN IF NOT EXISTS name_ja VARCHAR(150)");
  await pool.query("ALTER TABLE works ADD COLUMN IF NOT EXISTS title_ja VARCHAR(200)");
  await pool.query("BEGIN");

  for (const film of [...curatedFilms, ...officialDisneyFilms]) {
    const workResult = await pool.query(
      `WITH existing AS (
         SELECT work_id
         FROM works
         WHERE title_ja = $2 OR LOWER(title) = LOWER($1)
         ORDER BY CASE WHEN title_ja = $2 THEN 0 ELSE 1 END, work_id
         LIMIT 1
       ), inserted AS (
         INSERT INTO works (title, title_ja)
         SELECT $1, $2 WHERE NOT EXISTS (SELECT 1 FROM existing)
         RETURNING work_id
       )
       SELECT work_id FROM existing UNION ALL SELECT work_id FROM inserted LIMIT 1`,
      [film.source, film.title]
    );
    const workId = workResult.rows[0].work_id;
    await pool.query("UPDATE works SET title_ja = $1 WHERE work_id = $2", [film.title, workId]);
    translatedWorks += 1;

    for (const [sourceName, japaneseName] of film.characters) {
      const characterResult = await pool.query(
        `WITH existing AS (
         SELECT character_id
         FROM characters
         WHERE name_ja = $2 OR LOWER(name) = LOWER($1)
         ORDER BY CASE WHEN name_ja = $2 THEN 0 ELSE 1 END, character_id
         LIMIT 1
         ), inserted AS (
           INSERT INTO characters (name, name_ja)
           SELECT $1, $2 WHERE NOT EXISTS (SELECT 1 FROM existing)
           RETURNING character_id
         )
         SELECT character_id FROM existing UNION ALL SELECT character_id FROM inserted LIMIT 1`,
        [sourceName, japaneseName]
      );
      const characterId = characterResult.rows[0].character_id;
      await pool.query("UPDATE characters SET name_ja = $1 WHERE character_id = $2", [japaneseName, characterId]);
      await pool.query(
        `INSERT INTO character_works (character_id, work_id)
         SELECT $1, $2 WHERE NOT EXISTS (
           SELECT 1 FROM character_works WHERE character_id = $1 AND work_id = $2
         )`,
        [characterId, workId]
      );
      translatedCharacters += 1;
    }
  }

  // Normalize legacy rows that share an original character name but were left
  // behind when an earlier seed created a second row for the official alias.
  for (const film of [...curatedFilms, ...officialDisneyFilms]) {
    for (const [sourceName, japaneseName] of film.characters) {
      await pool.query(
        "UPDATE characters SET name_ja = $1 WHERE LOWER(name) = LOWER($2)",
        [japaneseName, sourceName]
      );
    }
  }

  for (const credit of curatedCharacterVoices) {
    const character = await pool.query(
      `SELECT character_id FROM characters WHERE name_ja = $1
       ORDER BY (name = name_ja) DESC, character_id LIMIT 1`,
      [credit.character]
    );
    const work = await pool.query(
      "SELECT work_id FROM works WHERE title_ja = $1 ORDER BY work_id LIMIT 1",
      [credit.work]
    );
    if (!character.rows.length || !work.rows.length) {
      throw new Error(`Character or work missing for voice credit: ${credit.character}`);
    }
    let actor = await pool.query(
      "SELECT voice_actor_id FROM voice_actors WHERE name = $1 AND language = $2 ORDER BY voice_actor_id LIMIT 1",
      [credit.actor, credit.language]
    );
    if (!actor.rows.length) {
      actor = await pool.query(
        "INSERT INTO voice_actors (name, language) VALUES ($1, $2) RETURNING voice_actor_id",
        [credit.actor, credit.language]
      );
    }
    await pool.query(
      `INSERT INTO character_voices (character_id, voice_actor_id, work_id)
       VALUES ($1, $2, $3) ON CONFLICT DO NOTHING`,
      [character.rows[0].character_id, actor.rows[0].voice_actor_id, work.rows[0].work_id]
    );
  }

  await pool.query("DELETE FROM characters WHERE name_ja = 'ライリーのパパとママ'");
  await pool.query("DELETE FROM characters WHERE name_ja = 'コンピュータ'");

  await pool.query(
    `DELETE FROM character_works cw
     USING characters c, works w
     WHERE cw.character_id = c.character_id AND cw.work_id = w.work_id
       AND c.name_ja = 'バック（ホーム・オン・ザ・レンジ）'
       AND w.title_ja = 'アーロと少年'`
  );

  const duplicateGroups = await pool.query(`
    SELECT name_ja, ARRAY_AGG(character_id ORDER BY (name = name_ja) DESC, character_id) AS character_ids
    FROM characters
    WHERE name_ja IS NOT NULL
    GROUP BY name_ja
    HAVING COUNT(*) > 1
  `);
  for (const { character_ids: ids } of duplicateGroups.rows) {
    const [keepId, ...duplicateIds] = ids;
    for (const duplicateId of duplicateIds) {
      const mappings = [
        ["character_works", "character_id, work_id", "SELECT $1, work_id FROM character_works WHERE character_id = $2"],
        ["character_voices", "character_id, voice_actor_id, work_id", "SELECT $1, voice_actor_id, work_id FROM character_voices WHERE character_id = $2"],
        ["scene_characters", "scene_id, character_id", "SELECT scene_id, $1 FROM scene_characters WHERE character_id = $2"],
        ["character_goods", "character_id, goods_id", "SELECT $1, goods_id FROM character_goods WHERE character_id = $2"],
        ["favorites", "user_id, character_id", "SELECT user_id, $1 FROM favorites WHERE character_id = $2"],
        ["account_favorites", "account_id, character_id", "SELECT account_id, $1 FROM account_favorites WHERE character_id = $2"],
      ];
      for (const [table, columns, selection] of mappings) {
        await pool.query(
          `INSERT INTO ${table} (${columns}) ${selection} ON CONFLICT DO NOTHING`,
          [keepId, duplicateId]
        );
        await pool.query(`DELETE FROM ${table} WHERE character_id = $1`, [duplicateId]);
      }
      await pool.query(
        `INSERT INTO character_relationships (character_id, related_character_id, relationship_type)
         SELECT CASE WHEN character_id = $2 THEN $1 ELSE character_id END,
                CASE WHEN related_character_id = $2 THEN $1 ELSE related_character_id END,
                relationship_type
         FROM character_relationships
         WHERE (character_id = $2 OR related_character_id = $2)
           AND CASE WHEN character_id = $2 THEN $1 ELSE character_id END
               <> CASE WHEN related_character_id = $2 THEN $1 ELSE related_character_id END
         ON CONFLICT DO NOTHING`,
        [keepId, duplicateId]
      );
      await pool.query(
        "DELETE FROM character_relationships WHERE character_id = $1 OR related_character_id = $1",
        [duplicateId]
      );
      await pool.query("DELETE FROM characters WHERE character_id = $1", [duplicateId]);
    }
  }

  await pool.query("COMMIT");
  console.log(`Curated catalog ready: ${translatedCharacters} character entries across ${translatedWorks} films.`);
} catch (error) {
  await pool.query("ROLLBACK").catch(() => {});
  console.error("Could not prepare the curated catalog:", error.message);
  process.exitCode = 1;
} finally {
  await pool.end();
}
