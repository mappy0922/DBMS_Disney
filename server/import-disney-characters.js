import "dotenv/config";
import pg from "pg";

const { Pool } = pg;
const pool = new Pool({
  host: process.env.PGHOST || "localhost",
  port: Number(process.env.PGPORT || 5432),
  database: process.env.PGDATABASE || "disney_archive",
  user: process.env.PGUSER || "postgres",
  password: process.env.PGPASSWORD,
});

const pageSize = 100;
let page = 1;
let imported = 0;
let totalSeen = 0;

try {
  while (true) {
    const response = await fetch(`https://api.disneyapi.dev/character?page=${page}&pageSize=${pageSize}`);
    if (!response.ok) throw new Error(`Disney API returned HTTP ${response.status} on page ${page}`);
    const payload = await response.json();
    const entries = Array.isArray(payload.data) ? payload.data : [];
    if (!entries.length) break;

    const records = entries
      .filter(item => typeof item.name === "string" && item.name.trim())
      .map(item => ({
        name: item.name.trim().slice(0, 150),
        works: [...new Set([...(item.films || []), ...(item.shortFilms || []), ...(item.tvShows || [])]
          .filter(value => typeof value === "string" && value.trim())
          .map(value => value.trim().slice(0, 200)))],
      }));

    const result = await pool.query(`
      WITH source AS (
        SELECT DISTINCT ON (LOWER(name)) name, works
        FROM jsonb_to_recordset($1::jsonb) AS row_data(name text, works text[])
        ORDER BY LOWER(name)
      ), inserted_characters AS (
        INSERT INTO characters (name)
        SELECT source.name::varchar(150)
        FROM source
        WHERE NOT EXISTS (
          SELECT 1 FROM characters existing WHERE LOWER(existing.name) = LOWER(source.name)
        )
        RETURNING character_id, name
      ), matched_characters AS (
        SELECT DISTINCT ON (LOWER(source.name)) source.name, source.works, characters.character_id
        FROM source
        JOIN characters ON LOWER(characters.name) = LOWER(source.name)
        ORDER BY LOWER(source.name), characters.character_id
      ), work_titles AS (
        SELECT DISTINCT BTRIM(work_title)::varchar(200) AS title
        FROM source, LATERAL UNNEST(source.works) AS work_title
        WHERE BTRIM(work_title) <> ''
      ), inserted_works AS (
        INSERT INTO works (title)
        SELECT work_titles.title FROM work_titles
        WHERE NOT EXISTS (SELECT 1 FROM works existing WHERE LOWER(existing.title) = LOWER(work_titles.title))
        RETURNING work_id, title
      ), matched_works AS (
        SELECT DISTINCT ON (LOWER(all_work.title)) all_work.work_id, all_work.title
        FROM (
          SELECT work_id, title FROM inserted_works
          UNION ALL
          SELECT work_id, title FROM works
        ) AS all_work
        JOIN work_titles ON LOWER(work_titles.title) = LOWER(all_work.title)
        ORDER BY LOWER(all_work.title), all_work.work_id
      ), inserted_links AS (
        INSERT INTO character_works (character_id, work_id)
        SELECT matched_characters.character_id, matched_works.work_id
        FROM matched_characters
        CROSS JOIN LATERAL UNNEST(matched_characters.works) AS related_work(title)
        JOIN matched_works ON LOWER(matched_works.title) = LOWER(related_work.title)
        WHERE NOT EXISTS (
          SELECT 1 FROM character_works existing_link
          WHERE existing_link.character_id = matched_characters.character_id
            AND existing_link.work_id = matched_works.work_id
        )
        RETURNING 1
      )
      SELECT (SELECT COUNT(*) FROM inserted_characters)::int AS characters_added,
             (SELECT COUNT(*) FROM inserted_works)::int AS works_added,
             (SELECT COUNT(*) FROM inserted_links)::int AS links_added
    `, [JSON.stringify(records)]);

    totalSeen += records.length;
    imported += result.rows[0].characters_added;
    console.log(`Page ${page}: checked ${totalSeen}; added ${imported} characters, ${result.rows[0].works_added} works, ${result.rows[0].links_added} links`);
    if (!payload.info?.nextPage || entries.length < pageSize) break;
    page += 1;
  }
  console.log(`Import complete. Checked ${totalSeen} API records; added ${imported} new characters.`);
} catch (error) {
  console.error("Character import failed:", error.message);
  process.exitCode = 1;
} finally {
  await pool.end();
}
