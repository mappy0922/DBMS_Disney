import "dotenv/config";
import express from "express";
import pg from "pg";

const { Pool } = pg;
const app = express();
const port = Number(process.env.API_PORT || 3001);
const pool = new Pool({
  host: process.env.PGHOST || "localhost",
  port: Number(process.env.PGPORT || 5432),
  database: process.env.PGDATABASE || "disney_archive",
  user: process.env.PGUSER || "postgres",
  password: process.env.PGPASSWORD,
});

app.use(express.json());

app.get("/api/health", async (_request, response) => {
  try {
    await pool.query("SELECT 1");
    response.json({ status: "ok", database: process.env.PGDATABASE || "disney_archive" });
  } catch (error) {
    console.error("Database health check failed:", error.message);
    response.status(503).json({ error: "データベースに接続できません。設定を確認してください。" });
  }
});

app.get("/api/characters", async (_request, response) => {
  try {
    const { rows } = await pool.query(
      `SELECT character_id, name, description, personality, species_id, created_at
       FROM characters ORDER BY character_id`
    );
    response.json(rows);
  } catch (error) {
    console.error("Could not list characters:", error.message);
    response.status(500).json({ error: "キャラクター一覧を取得できませんでした。" });
  }
});

app.post("/api/characters", async (request, response) => {
  const { name, description = null, personality = null } = request.body;
  if (typeof name !== "string" || !name.trim()) {
    return response.status(400).json({ error: "キャラクター名を入力してください。" });
  }
  try {
    const { rows } = await pool.query(
      `INSERT INTO characters (name, description, personality)
       VALUES ($1, $2, $3)
       RETURNING character_id, name, description, personality, species_id, created_at`,
      [name.trim(), description, personality]
    );
    response.status(201).json(rows[0]);
  } catch (error) {
    console.error("Could not create character:", error.message);
    response.status(500).json({ error: "キャラクターを登録できませんでした。" });
  }
});

app.put("/api/characters/:id", async (request, response) => {
  const id = Number(request.params.id);
  const { name, description = null, personality = null } = request.body;
  if (!Number.isSafeInteger(id) || id < 1) {
    return response.status(400).json({ error: "IDが正しくありません。" });
  }
  if (typeof name !== "string" || !name.trim()) {
    return response.status(400).json({ error: "キャラクター名を入力してください。" });
  }
  try {
    const { rows } = await pool.query(
      `UPDATE characters
       SET name = $1, description = $2, personality = $3
       WHERE character_id = $4
       RETURNING character_id, name, description, personality, species_id, created_at`,
      [name.trim(), description, personality, id]
    );
    if (!rows[0]) return response.status(404).json({ error: "キャラクターが見つかりません。" });
    response.json(rows[0]);
  } catch (error) {
    console.error("Could not update character:", error.message);
    response.status(500).json({ error: "キャラクターを更新できませんでした。" });
  }
});

app.delete("/api/characters/:id", async (request, response) => {
  const id = Number(request.params.id);
  if (!Number.isSafeInteger(id) || id < 1) {
    return response.status(400).json({ error: "IDが正しくありません。" });
  }
  try {
    const result = await pool.query("DELETE FROM characters WHERE character_id = $1", [id]);
    if (result.rowCount === 0) return response.status(404).json({ error: "キャラクターが見つかりません。" });
    response.status(204).end();
  } catch (error) {
    console.error("Could not delete character:", error.message);
    response.status(500).json({ error: "キャラクターを削除できませんでした。" });
  }
});

app.listen(port, () => console.log(`API server listening on http://localhost:${port}`));
