import "dotenv/config";
import express from "express";
import pg from "pg";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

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

app.use(express.json({ limit: "4mb" }));

const jwtSecret = process.env.JWT_SECRET;
if (!jwtSecret) throw new Error("JWT_SECRETを.envに設定してください。");

await pool.query(`
  CREATE TABLE IF NOT EXISTS auth_accounts (
    account_id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    username VARCHAR(50) NOT NULL UNIQUE,
    display_name VARCHAR(100),
    email VARCHAR(255),
    password_hash TEXT NOT NULL,
    avatar_data TEXT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP
  )
`);
await pool.query("ALTER TABLE auth_accounts ADD COLUMN IF NOT EXISTS username VARCHAR(50)");
await pool.query("ALTER TABLE auth_accounts ADD COLUMN IF NOT EXISTS avatar_data TEXT");
await pool.query("ALTER TABLE auth_accounts ADD COLUMN IF NOT EXISTS display_name VARCHAR(100)");
await pool.query("ALTER TABLE auth_accounts ALTER COLUMN display_name DROP NOT NULL");
await pool.query("ALTER TABLE auth_accounts ALTER COLUMN email DROP NOT NULL");
await pool.query("UPDATE auth_accounts SET username = split_part(email, '@', 1) WHERE username IS NULL AND email IS NOT NULL");
await pool.query("CREATE UNIQUE INDEX IF NOT EXISTS auth_accounts_username_lower_idx ON auth_accounts (LOWER(username))");

app.post("/api/auth/register", async (request, response) => {
  const { username, password, avatarData = null } = request.body;
  const strongPassword = typeof password === "string"
    && password.length >= 8
    && /[A-Z]/.test(password)
    && /[a-z]/.test(password)
    && /[0-9]/.test(password)
    && /[^A-Za-z0-9]/.test(password);
  if (typeof username !== "string" || !/^[\p{L}\p{N}_.-]{3,50}$/u.test(username.trim()) || !strongPassword) {
    return response.status(400).json({ error: "ユーザー名は3〜50文字で、パスワードは大文字・小文字・数字・記号を含む8文字以上にしてください。" });
  }
  if (avatarData !== null && (typeof avatarData !== "string" || !/^data:image\/(png|jpeg|webp|gif);base64,/.test(avatarData) || avatarData.length > 3_000_000)) {
    return response.status(400).json({ error: "画像はPNG、JPEG、WebP、GIF形式で3MB以内にしてください。" });
  }
  try {
    const passwordHash = await bcrypt.hash(password, 12);
    const { rows } = await pool.query(
      `INSERT INTO auth_accounts (username, display_name, password_hash, avatar_data)
       VALUES ($1, $1, $2, $3)
       RETURNING account_id, username, avatar_data`,
      [username.trim(), passwordHash, avatarData]
    );
    const account = rows[0];
    const token = jwt.sign({ sub: String(account.account_id) }, jwtSecret, { expiresIn: "7d" });
    response.status(201).json({ token, user: { id: account.account_id, name: account.username, avatar: account.avatar_data } });
  } catch (error) {
    if (error.code === "23505") return response.status(409).json({ error: "このユーザー名は登録済みです。" });
    console.error("Could not register account:", error.message);
    response.status(500).json({ error: "新規登録に失敗しました。" });
  }
});

app.post("/api/auth/login", async (request, response) => {
  const { username, password } = request.body;
  if (typeof username !== "string" || typeof password !== "string") {
    return response.status(400).json({ error: "ユーザー名とパスワードを入力してください。" });
  }
  try {
    const { rows } = await pool.query(
      "SELECT account_id, username, avatar_data, password_hash FROM auth_accounts WHERE LOWER(username) = LOWER($1)",
      [username.trim()]
    );
    const account = rows[0];
    if (!account || !(await bcrypt.compare(password, account.password_hash))) {
      return response.status(401).json({ error: "ユーザー名またはパスワードが正しくありません。" });
    }
    const token = jwt.sign({ sub: String(account.account_id) }, jwtSecret, { expiresIn: "7d" });
    response.json({ token, user: { id: account.account_id, name: account.username, avatar: account.avatar_data } });
  } catch (error) {
    console.error("Could not log in:", error.message);
    response.status(500).json({ error: "ログインに失敗しました。" });
  }
});

const requireLogin = (request, response, next) => {
  const token = request.get("authorization")?.replace(/^Bearer\s+/i, "");
  if (!token) return response.status(401).json({ error: "ログインしてください。" });
  try {
    request.accountId = jwt.verify(token, jwtSecret).sub;
    next();
  } catch {
    response.status(401).json({ error: "ログインの有効期限が切れました。もう一度ログインしてください。" });
  }
};

app.put("/api/auth/me", requireLogin, async (request, response) => {
  const { username, password, avatarData } = request.body;
  if (username !== undefined && (typeof username !== "string" || !/^[\p{L}\p{N}_.-]{3,50}$/u.test(username.trim()))) {
    return response.status(400).json({ error: "ユーザー名は3〜50文字で入力してください。" });
  }
  if (password !== undefined && (typeof password !== "string" || password.length < 8 || !/[A-Z]/.test(password) || !/[a-z]/.test(password) || !/[0-9]/.test(password) || !/[^A-Za-z0-9]/.test(password))) {
    return response.status(400).json({ error: "パスワードは大文字・小文字・数字・記号を含む8文字以上にしてください。" });
  }
  if (avatarData !== undefined && avatarData !== null && (typeof avatarData !== "string" || !/^data:image\/(png|jpeg|webp|gif);base64,/.test(avatarData) || avatarData.length > 3_000_000)) {
    return response.status(400).json({ error: "画像はPNG、JPEG、WebP、GIF形式で3MB以内にしてください。" });
  }
  try {
    const current = await pool.query("SELECT username, avatar_data, password_hash FROM auth_accounts WHERE account_id = $1", [request.accountId]);
    if (!current.rows[0]) return response.status(404).json({ error: "アカウントが見つかりません。" });
    const account = current.rows[0];
    const nextUsername = username?.trim() || account.username;
    const nextAvatar = avatarData === undefined ? account.avatar_data : avatarData;
    const nextPasswordHash = password ? await bcrypt.hash(password, 12) : account.password_hash;
    const { rows } = await pool.query(
      `UPDATE auth_accounts SET username = $1, display_name = $1, avatar_data = $2, password_hash = $3
       WHERE account_id = $4 RETURNING account_id, username, avatar_data`,
      [nextUsername, nextAvatar, nextPasswordHash, request.accountId]
    );
    response.json({ user: { id: rows[0].account_id, name: rows[0].username, avatar: rows[0].avatar_data } });
  } catch (error) {
    if (error.code === "23505") return response.status(409).json({ error: "このユーザー名はすでに使われています。" });
    console.error("Could not update account:", error.message);
    response.status(500).json({ error: "アカウント設定を保存できませんでした。" });
  }
});

app.get("/api/health", async (_request, response) => {
  try {
    await pool.query("SELECT 1");
    response.json({ status: "ok", database: process.env.PGDATABASE || "disney_archive" });
  } catch (error) {
    console.error("Database health check failed:", error.message);
    response.status(503).json({ error: "データベースに接続できません。設定を確認してください。" });
  }
});

app.get("/api/characters", requireLogin, async (_request, response) => {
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

app.post("/api/characters", requireLogin, async (request, response) => {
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

app.put("/api/characters/:id", requireLogin, async (request, response) => {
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

app.delete("/api/characters/:id", requireLogin, async (request, response) => {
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
