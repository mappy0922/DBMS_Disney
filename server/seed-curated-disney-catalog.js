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

const getCharacterDisplayName = (film, sourceName, japaneseName) => {
  const individualNames = {
    Ducky: "ダッキー",
    Bunny: "バニー",
    "Mr. Potato Head": "ミスター・ポテトヘッド",
    "Mrs. Potato Head": "ミセス・ポテトヘッド",
  };
  if (individualNames[sourceName]) return individualNames[sourceName];
  if (sourceName === "ブレイズ" && film.source === "ティンカー・ベル") {
    return "ブレイズ";
  }
  if (sourceName === "ブレイズ" && film.source === "トイ・ストーリー５") {
    return "ブレイズ";
  }
  return japaneseName;
};

const getCharacterSourceName = (film, sourceName) => {
  if (sourceName === "ブレイズ" && film.source === "ティンカー・ベル") return "Blaze (Tinker Bell)";
  if (sourceName === "ブレイズ" && film.source === "トイ・ストーリー５") return "Blaze (Toy Story 5)";
  if (sourceName === "Tom" && film.source === "Up") return "Tom (Up)";
  if (sourceName === "\u30c8\u30e0" && film.source === "\u79c1\u304c\u30d3\u30fc\u30d0\u30fc\u306b\u306a\u308b\u6642") return "Tom (Hoppers)";
  return sourceName;
};

try {
  await pool.query("ALTER TABLE characters ADD COLUMN IF NOT EXISTS name_ja VARCHAR(150)");
  await pool.query("ALTER TABLE works ADD COLUMN IF NOT EXISTS title_ja VARCHAR(200)");
  await pool.query("BEGIN");

  await pool.query(
    "DELETE FROM characters WHERE name = $1 AND name_ja = $2",
    ["\u30d5\u30eb\u30fc\u30af", "\u30d5\u30eb\u30fc\u30af\u3068\u30e9\u30c0\u30fc"]
  );
  await pool.query(
    "DELETE FROM characters WHERE name = $1 AND name_ja = $2",
    ["Flo (Finding Nemo)", "\u30d5\u30ed\u30fc\uff08\u30d5\u30a1\u30a4\u30f3\u30c7\u30a3\u30f3\u30b0\u30fb\u30cb\u30e2\uff09"]
  );
  await pool.query(
    "DELETE FROM characters WHERE name = $1 AND name_ja = $2",
    ["Dolphin", "\u30a4\u30eb\u30ab"]
  );
  for (const [sourceName, japaneseName] of [
    ["Lobster", "\u30ed\u30d6\u30b9\u30bf\u30fc"],
    ["Little Fish", "\u5c0f\u3055\u306a\u9b5a"],
    ["Big Fish", "\u5927\u304d\u306a\u9b5a"],
  ]) {
    await pool.query(
      "DELETE FROM characters WHERE name = $1 AND name_ja = $2",
      [sourceName, japaneseName]
    );
  }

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

    for (const [sourceName, originalJapaneseName] of film.characters) {
      const japaneseName = getCharacterDisplayName(film, sourceName, originalJapaneseName);
      const characterSourceName = getCharacterSourceName(film, sourceName);
      const characterResult = await pool.query(
        `WITH existing AS (
         SELECT character_id
         FROM characters
         WHERE (name_ja = $2 AND LOWER(name) = LOWER($1)) OR LOWER(name) = LOWER($1)
         ORDER BY CASE WHEN LOWER(name) = LOWER($1) THEN 0 ELSE 1 END, character_id
         LIMIT 1
         ), inserted AS (
           INSERT INTO characters (name, name_ja)
           SELECT $1, $2 WHERE NOT EXISTS (SELECT 1 FROM existing)
           RETURNING character_id
         )
         SELECT character_id FROM existing UNION ALL SELECT character_id FROM inserted LIMIT 1`,
        [characterSourceName, japaneseName]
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
    for (const [sourceName, originalJapaneseName] of film.characters) {
      const japaneseName = getCharacterDisplayName(film, sourceName, originalJapaneseName);
      const characterSourceName = getCharacterSourceName(film, sourceName);
      await pool.query(
        "UPDATE characters SET name_ja = $1 WHERE LOWER(name) = LOWER($2)",
        [japaneseName, characterSourceName]
      );
    }
  }

  for (const credit of curatedCharacterVoices) {
    const character = await pool.query(
      `SELECT c.character_id FROM characters c
       JOIN character_works cw ON cw.character_id = c.character_id
       JOIN works w ON w.work_id = cw.work_id
       WHERE c.name_ja = $1 AND w.title_ja = $2
       ORDER BY (LOWER(c.name) = LOWER($3)) DESC, cw.work_id, c.character_id LIMIT 1`,
      [credit.character, credit.work, credit.sourceCharacter || credit.character]
    );
    if (!character.rows.length) {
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
       SELECT $1, $2, cw.work_id FROM character_works cw JOIN works w ON w.work_id = cw.work_id
       WHERE cw.character_id = $1 AND w.title_ja = $3 ON CONFLICT DO NOTHING`,
      [character.rows[0].character_id, actor.rows[0].voice_actor_id, credit.work]
    );
  }

  // Older imports stored both Blazes as one character. Split its work links
  // and keep each character attached only to its own film.
  const blazeTargets = [
    { name: "ブレイズ", sourceName: "Blaze (Tinker Bell)", work: "ティンカー・ベル" },
    { name: "ブレイズ", sourceName: "Blaze (Toy Story 5)", work: "トイ・ストーリー５" },
  ];
  for (const target of blazeTargets) {
    const englishWork = target.work === "ティンカー・ベル" ? "Tinker Bell (film)" : "Toy Story 5";
    let work = await pool.query(
      "SELECT work_id FROM works WHERE title = $1 OR title_ja = $2 ORDER BY CASE WHEN title = $1 THEN 0 ELSE 1 END, work_id LIMIT 1",
      [englishWork, target.work]
    );
    if (!work.rows.length) {
      work = await pool.query(
        "INSERT INTO works (title, title_ja) VALUES ($1, $2) RETURNING work_id",
        [englishWork, target.work]
      );
    }
    await pool.query("UPDATE works SET title_ja = $1 WHERE work_id = $2", [target.work, work.rows[0].work_id]);
    let character = await pool.query(
      "SELECT character_id FROM characters WHERE name = $1 ORDER BY character_id LIMIT 1",
      [target.sourceName]
    );
    if (!character.rows.length) {
      character = await pool.query(
        "INSERT INTO characters (name, name_ja) VALUES ($1, $2) RETURNING character_id",
        [target.sourceName, target.name]
      );
    }
    await pool.query("UPDATE characters SET name_ja = $1 WHERE character_id = $2", [target.name, character.rows[0].character_id]);
  }
  const blazeTargetRows = [];
  for (const target of blazeTargets) {
    const result = await pool.query(
      `SELECT c.character_id, w.work_id
       FROM characters c CROSS JOIN works w
       WHERE c.name = $2 AND w.title_ja = $1
       ORDER BY CASE WHEN w.title = $3 THEN 0 ELSE 1 END, c.character_id LIMIT 1`,
      [target.work, target.sourceName, target.work === "ティンカー・ベル" ? "Tinker Bell (film)" : "Toy Story 5"]
    );
    if (result.rows.length) blazeTargetRows.push({ ...target, ...result.rows[0] });
  }
  const oldBlazes = await pool.query(
    "SELECT character_id FROM characters WHERE LOWER(name) = 'blaze' OR (name = 'ブレイズ' AND name_ja <> 'ブレイズ') OR (name = 'ブレイズ' AND name_ja <> 'ブレイズ')"
  );
  for (const { character_id: oldId } of oldBlazes.rows) {
    for (const target of blazeTargetRows) {
      const targetId = target.character_id;
      await pool.query(
        `INSERT INTO character_works (character_id, work_id)
         SELECT $1, cw.work_id FROM character_works cw JOIN works w ON w.work_id = cw.work_id
         WHERE cw.character_id = $2 AND
           (($3 = 'ティンカー・ベル' AND (w.title = 'ティンカー・ベル' OR w.title_ja = 'ティンカー・ベル' OR w.title ILIKE 'Tinker Bell%'))
            OR ($3 = 'トイ・ストーリー５' AND (w.title = 'トイ・ストーリー５' OR w.title_ja = 'トイ・ストーリー５' OR w.title ILIKE 'Toy Story 5%')))
         ON CONFLICT DO NOTHING`,
        [targetId, oldId, target.work]
      );
      await pool.query(
        `INSERT INTO character_voices (character_id, voice_actor_id, work_id)
         SELECT $1, cv.voice_actor_id, cv.work_id FROM character_voices cv
         JOIN works w ON w.work_id = cv.work_id WHERE cv.character_id = $2 AND
           (($3 = 'ティンカー・ベル' AND (w.title = 'ティンカー・ベル' OR w.title_ja = 'ティンカー・ベル' OR w.title ILIKE 'Tinker Bell%'))
            OR ($3 = 'トイ・ストーリー５' AND (w.title = 'トイ・ストーリー５' OR w.title_ja = 'トイ・ストーリー５' OR w.title ILIKE 'Toy Story 5%')))
         ON CONFLICT DO NOTHING`,
        [targetId, oldId, target.work]
      );
      await pool.query(
        `INSERT INTO scene_characters (scene_id, character_id)
         SELECT sc.scene_id, $1 FROM scene_characters sc
         JOIN scenes s ON s.scene_id = sc.scene_id
         JOIN works w ON w.work_id = s.work_id WHERE sc.character_id = $2 AND
           (($3 = 'ティンカー・ベル' AND (w.title = 'ティンカー・ベル' OR w.title_ja = 'ティンカー・ベル' OR w.title ILIKE 'Tinker Bell%'))
            OR ($3 = 'トイ・ストーリー５' AND (w.title = 'トイ・ストーリー５' OR w.title_ja = 'トイ・ストーリー５' OR w.title ILIKE 'Toy Story 5%')))
         ON CONFLICT DO NOTHING`,
        [targetId, oldId, target.work]
      );
      await pool.query(
        `INSERT INTO favorites (user_id, character_id)
         SELECT user_id, $1 FROM favorites WHERE character_id = $2 ON CONFLICT DO NOTHING`,
        [targetId, oldId]
      );
      await pool.query(
        `INSERT INTO account_favorites (account_id, character_id)
         SELECT account_id, $1 FROM account_favorites WHERE character_id = $2 ON CONFLICT DO NOTHING`,
        [targetId, oldId]
      );
      await pool.query(
        `INSERT INTO character_goods (character_id, goods_id)
         SELECT $1, goods_id FROM character_goods WHERE character_id = $2 ON CONFLICT DO NOTHING`,
        [targetId, oldId]
      );
      await pool.query(
        `INSERT INTO character_relationships (character_id, related_character_id, relationship_type)
         SELECT $1, related_character_id, relationship_type FROM character_relationships
         WHERE character_id = $2 AND related_character_id <> $1 ON CONFLICT DO NOTHING`,
        [targetId, oldId]
      );
      await pool.query(
        `INSERT INTO character_relationships (character_id, related_character_id, relationship_type)
         SELECT character_id, $1, relationship_type FROM character_relationships
         WHERE related_character_id = $2 AND character_id <> $1 ON CONFLICT DO NOTHING`,
        [targetId, oldId]
      );
    }
    await pool.query(
      `DELETE FROM character_works cw USING works w
       WHERE cw.character_id = $1 AND cw.work_id = w.work_id AND
         (w.title ILIKE 'Tinker Bell%' OR w.title = 'Pixie Preview' OR w.title ILIKE 'Toy Story 5%' OR
          w.title IN ('ティンカー・ベル', 'トイ・ストーリー５'))`,
      [oldId]
    );
    await pool.query(
      `DELETE FROM character_voices cv USING works w
       WHERE cv.character_id = $1 AND cv.work_id = w.work_id
         AND (w.title ILIKE 'Tinker Bell%' OR w.title = 'Pixie Preview' OR w.title ILIKE 'Toy Story 5%' OR
              w.title IN ('ティンカー・ベル', 'トイ・ストーリー５'))`,
      [oldId]
    );
    await pool.query(
      `DELETE FROM scene_characters sc USING scenes s, works w
       WHERE sc.character_id = $1 AND sc.scene_id = s.scene_id AND s.work_id = w.work_id
         AND (w.title ILIKE 'Tinker Bell%' OR w.title = 'Pixie Preview' OR w.title ILIKE 'Toy Story 5%' OR
              w.title IN ('ティンカー・ベル', 'トイ・ストーリー５'))`,
      [oldId]
    );
    await pool.query(
      `DELETE FROM character_relationships
       WHERE character_id = $1 OR related_character_id = $1`,
      [oldId]
    );
    await pool.query("DELETE FROM character_goods WHERE character_id = $1", [oldId]);
    await pool.query("DELETE FROM favorites WHERE character_id = $1", [oldId]);
    await pool.query("DELETE FROM account_favorites WHERE character_id = $1", [oldId]);
    await pool.query(
      `DELETE FROM characters c WHERE c.character_id = $1
       AND NOT EXISTS (SELECT 1 FROM character_works cw WHERE cw.character_id = c.character_id)
       AND NOT EXISTS (SELECT 1 FROM character_voices cv WHERE cv.character_id = c.character_id)
       AND NOT EXISTS (SELECT 1 FROM scene_characters sc WHERE sc.character_id = c.character_id)`,
      [oldId]
    );
  }
  for (const target of blazeTargetRows) {
    await pool.query(
      "DELETE FROM character_works WHERE character_id = $1 AND work_id <> $2",
      [target.character_id, target.work_id]
    );
    await pool.query(
      "DELETE FROM character_voices WHERE character_id = $1 AND work_id <> $2",
      [target.character_id, target.work_id]
    );
    await pool.query(
      `DELETE FROM scene_characters sc USING scenes s
       WHERE sc.character_id = $1 AND sc.scene_id = s.scene_id AND s.work_id <> $2`,
      [target.character_id, target.work_id]
    );
  }

  await pool.query(
    `DELETE FROM character_works cw
     USING characters c, works w
     WHERE cw.character_id = c.character_id AND cw.work_id = w.work_id
       AND c.name_ja = 'ジェームズ・P・サリバン（サリー）'
       AND w.title_ja = 'カーズ'`
  );

  await pool.query("DELETE FROM characters WHERE name_ja = 'ライリーのパパとママ'");
  await pool.query("DELETE FROM characters WHERE name_ja = 'コンピュータ'");
  await pool.query(
    `DELETE FROM character_works cw
     USING characters c, works w
     WHERE cw.character_id = c.character_id AND cw.work_id = w.work_id
       AND c.name_ja = 'グイド' AND LOWER(c.name) = 'guido'
       AND w.title_ja IN ('カーズ', 'カーズ／クロスロード')`
  );
  await pool.query(
    `DELETE FROM character_voices cv
     USING characters c, works w
     WHERE cv.character_id = c.character_id AND cv.work_id = w.work_id
       AND c.name_ja = 'グイド' AND LOWER(c.name) = 'guido'
       AND w.title_ja IN ('カーズ', 'カーズ／クロスロード')`
  );

  await pool.query(
    `DELETE FROM character_works cw
     USING characters c, works w
     WHERE cw.character_id = c.character_id AND cw.work_id = w.work_id
       AND c.name_ja = 'バック（ホーム・オン・ザ・レンジ）'
       AND w.title_ja = 'アーロと少年'`
  );

  // Older catalog imports used the same short label for different characters.
  // Move each work-specific link to the formal character record before removing
  // an obsolete alias record (for example, Cars' Sally and Sulley).
  const characterAliases = [
    { alias: "サリー", canonical: "サリー・カレーラ", work: "カーズ" },
    { alias: "サリー", canonical: "ジェームズ・P・サリバン（サリー）", work: "モンスターズ・インク" },
  ];
  for (const { alias, canonical, work } of characterAliases) {
    const targetResult = await pool.query(
      "SELECT character_id FROM characters WHERE name_ja = $1 ORDER BY character_id LIMIT 1",
      [canonical]
    );
    if (!targetResult.rows.length) continue;
    const targetId = targetResult.rows[0].character_id;
    const aliasResult = await pool.query(
      "SELECT character_id FROM characters WHERE name_ja = $1 AND character_id <> $2",
      [alias, targetId]
    );
    for (const { character_id: aliasId } of aliasResult.rows) {
      await pool.query(
        `INSERT INTO character_works (character_id, work_id)
         SELECT $1, cw.work_id FROM character_works cw JOIN works w ON w.work_id = cw.work_id
         WHERE cw.character_id = $2 AND w.title_ja = $3 ON CONFLICT DO NOTHING`,
        [targetId, aliasId, work]
      );
      await pool.query(
        `DELETE FROM character_works cw USING works w
         WHERE cw.work_id = w.work_id AND cw.character_id = $1 AND w.title_ja = $2`,
        [aliasId, work]
      );
      await pool.query(
        `INSERT INTO character_voices (character_id, voice_actor_id, work_id)
         SELECT $1, cv.voice_actor_id, cv.work_id FROM character_voices cv JOIN works w ON w.work_id = cv.work_id
         WHERE cv.character_id = $2 AND w.title_ja = $3 ON CONFLICT DO NOTHING`,
        [targetId, aliasId, work]
      );
      await pool.query(
        `DELETE FROM character_voices cv USING works w
         WHERE cv.work_id = w.work_id AND cv.character_id = $1 AND w.title_ja = $2`,
        [aliasId, work]
      );
      await pool.query(
        `INSERT INTO scene_characters (scene_id, character_id)
         SELECT sc.scene_id, $1 FROM scene_characters sc JOIN scenes s ON s.scene_id = sc.scene_id
         JOIN works w ON w.work_id = s.work_id
         WHERE sc.character_id = $2 AND w.title_ja = $3 ON CONFLICT DO NOTHING`,
        [targetId, aliasId, work]
      );
      await pool.query(
        `DELETE FROM scene_characters sc USING scenes s, works w
         WHERE sc.scene_id = s.scene_id AND s.work_id = w.work_id
           AND sc.character_id = $1 AND w.title_ja = $2`,
        [aliasId, work]
      );
    }
  }
  await pool.query(`
    DELETE FROM characters c
    WHERE c.name_ja = 'サリー'
      AND NOT EXISTS (SELECT 1 FROM character_works cw WHERE cw.character_id = c.character_id)
      AND NOT EXISTS (SELECT 1 FROM character_voices cv WHERE cv.character_id = c.character_id)
      AND NOT EXISTS (SELECT 1 FROM scene_characters sc WHERE sc.character_id = c.character_id)
      AND NOT EXISTS (SELECT 1 FROM character_goods cg WHERE cg.character_id = c.character_id)
      AND NOT EXISTS (SELECT 1 FROM favorites f WHERE f.character_id = c.character_id)
      AND NOT EXISTS (SELECT 1 FROM account_favorites af WHERE af.character_id = c.character_id)
      AND NOT EXISTS (SELECT 1 FROM character_relationships cr
                      WHERE cr.character_id = c.character_id OR cr.related_character_id = c.character_id)
  `);

  const lightyearTitle = "\u30d0\u30ba\u30fb\u30e9\u30a4\u30c8\u30a4\u30e4\u30fc";
  await pool.query(
    `DELETE FROM character_voices cv
     USING characters c, works w
     WHERE cv.character_id = c.character_id AND cv.work_id = w.work_id
       AND c.name = 'M-O' AND w.title_ja = $1`,
    [lightyearTitle]
  );
  await pool.query(
    `DELETE FROM scene_characters sc
     USING characters c, scenes s, works w
     WHERE sc.character_id = c.character_id AND sc.scene_id = s.scene_id
       AND s.work_id = w.work_id AND c.name = 'M-O' AND w.title_ja = $1`,
    [lightyearTitle]
  );
  await pool.query(
    `DELETE FROM character_works cw
     USING characters c, works w
     WHERE cw.character_id = c.character_id AND cw.work_id = w.work_id
       AND c.name = 'M-O' AND w.title_ja = $1`,
    [lightyearTitle]
  );

  const duplicateGroups = await pool.query(`
    SELECT name_ja, ARRAY_AGG(character_id ORDER BY (name = name_ja) DESC, character_id) AS character_ids
    FROM characters
    WHERE name_ja IS NOT NULL AND name_ja <> 'グイド' AND name_ja <> 'ブレイズ' AND name_ja <> '\u30e2\u30fc'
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
