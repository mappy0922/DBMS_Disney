import "dotenv/config";
import express from "express";
import pg from "pg";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import nodemailer from "nodemailer";
import crypto from "node:crypto";

const { Pool } = pg;
const app = express();
const port = Number(process.env.API_PORT || 3001);
const corsOrigin = process.env.CORS_ORIGIN?.replace(/\/$/, "");
const pool = new Pool({
  host: process.env.PGHOST || "localhost",
  port: Number(process.env.PGPORT || 5432),
  database: process.env.PGDATABASE || "disney_archive",
  user: process.env.PGUSER || "postgres",
  password: process.env.PGPASSWORD,
});

app.use(express.json({ limit: "4mb" }));
app.use((request, response, next) => {
  const origin = request.get("origin");
  if (origin && corsOrigin && origin === corsOrigin) {
    response.set("Access-Control-Allow-Origin", corsOrigin);
    response.set("Access-Control-Allow-Methods", "GET,POST,PUT,PATCH,DELETE,OPTIONS");
    response.set("Access-Control-Allow-Headers", "Authorization,Content-Type");
    response.set("Vary", "Origin");
  }
  if (request.method === "OPTIONS") {
    if (!origin || (corsOrigin && origin === corsOrigin)) return response.sendStatus(204);
    return response.sendStatus(403);
  }
  next();
});

await pool.query("ALTER TABLE characters ADD COLUMN IF NOT EXISTS name_ja VARCHAR(150)");
await pool.query("ALTER TABLE works ADD COLUMN IF NOT EXISTS title_ja VARCHAR(200)");

const jwtSecret = process.env.JWT_SECRET;
const adminCode = process.env.ADMIN_CODE ?? "000";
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
await pool.query("CREATE UNIQUE INDEX IF NOT EXISTS auth_accounts_email_lower_idx ON auth_accounts (LOWER(email)) WHERE email IS NOT NULL");

const starterCharacters = [
  ["エルサ", "氷の魔法を持つアレンデール王国の女王。", "責任感が強い・魔法"],
  ["アナ", "姉エルサを大切に思う、明るく行動的な王女。", "勇敢・前向き"],
  ["ラプンツェル", "長い髪に不思議な力を秘めたプリンセス。", "好奇心旺盛・絵が好き"],
  ["ミッキーマウス", "世界中で愛される、冒険好きなマウス。", "陽気・いたずら好き"],
  ["シンバ", "仲間とともに成長し、王国を取り戻すライオン。", "勇敢・仲間思い"],
  ["アリエル", "人間の世界に憧れる、海の王女。", "好奇心旺盛・歌好き"],
];
for (const [name, description, personality] of starterCharacters) {
  await pool.query(
    `INSERT INTO characters (name, description, personality)
     SELECT $1::varchar(150), $2::text, $3::text
     WHERE NOT EXISTS (SELECT 1 FROM characters WHERE name = $1::varchar(150))`,
    [name, description, personality]
  );
}

await pool.query(`CREATE TABLE IF NOT EXISTS account_recovery_tokens (
  token_hash TEXT PRIMARY KEY,
  account_id BIGINT NOT NULL REFERENCES auth_accounts(account_id) ON DELETE CASCADE,
  recovery_type VARCHAR(20) NOT NULL CHECK (recovery_type IN ('username', 'password')),
  expires_at TIMESTAMPTZ NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP
)`);

app.post("/api/auth/recovery/request", async (request, response) => {
  const { type, identifier } = request.body;
  if (!["username", "password"].includes(type) || typeof identifier !== "string" || !identifier.trim()) {
    return response.status(400).json({ error: "入力内容を確認してください。" });
  }
  const genericMessage = "登録情報に一致する場合、リセット用URLをメールで送信しました。";
  try {
    const query = type === "username"
      ? await pool.query("SELECT account_id, email FROM auth_accounts WHERE LOWER(email) = LOWER($1)", [identifier.trim()])
      : await pool.query("SELECT account_id, email FROM auth_accounts WHERE LOWER(username) = LOWER($1)", [identifier.trim()]);
    const account = query.rows[0];
    if (!account?.email) return response.json({ message: genericMessage });
    const host = process.env.SMTP_HOST;
    const from = process.env.SMTP_FROM;
    if (!host || !from) return response.status(503).json({ error: "メール送信設定がありません。SMTP_HOST、SMTP_FROMなどを.envに設定してください。" });
    const token = crypto.randomBytes(32).toString("hex");
    const tokenHash = crypto.createHash("sha256").update(token).digest("hex");
    await pool.query("DELETE FROM account_recovery_tokens WHERE account_id = $1 OR expires_at < NOW()", [account.account_id]);
    await pool.query(
      "INSERT INTO account_recovery_tokens (token_hash, account_id, recovery_type, expires_at) VALUES ($1, $2, $3, NOW() + INTERVAL '30 minutes')",
      [tokenHash, account.account_id, type]
    );
    const transporter = nodemailer.createTransport({
      host,
      port: Number(process.env.SMTP_PORT || 587),
      secure: process.env.SMTP_SECURE === "true",
      auth: process.env.SMTP_USER ? { user: process.env.SMTP_USER, pass: process.env.SMTP_PASSWORD } : undefined,
    });
    const baseUrl = process.env.APP_BASE_URL || "http://localhost:5173";
    const url = `${baseUrl}/?recovery=${token}`;
    await transporter.sendMail({
      from,
      to: account.email,
      subject: type === "username" ? "ユーザー名の確認" : "パスワードの再設定",
      text: `次のURLを開いてください（30分間有効です）。\n${url}\n\nこの操作に心当たりがない場合は、このメールを無視してください。`,
    });
    response.json({ message: genericMessage });
  } catch (error) {
    console.error("Could not send recovery email:", error.message);
    response.status(500).json({ error: "メールを送信できませんでした。メール設定を確認してください。" });
  }
});

app.post("/api/auth/recovery/username", async (request, response) => {
  const { email, password } = request.body;
  if (typeof email !== "string" || typeof password !== "string") {
    return response.status(400).json({ error: "登録メールアドレスとパスワードを入力してください。" });
  }
  try {
    const { rows } = await pool.query(
      "SELECT username, password_hash FROM auth_accounts WHERE LOWER(email) = LOWER($1)",
      [email.trim()]
    );
    if (!rows[0] || !(await bcrypt.compare(password, rows[0].password_hash))) {
      return response.status(401).json({ error: "メールアドレスまたはパスワードが正しくありません。" });
    }
    response.json({ username: rows[0].username });
  } catch (error) {
    console.error("Could not recover username:", error.message);
    response.status(500).json({ error: "ユーザー名を確認できませんでした。" });
  }
});

app.post("/api/auth/recovery/password", async (request, response) => {
  const { username, email, newPassword, passwordConfirmation } = request.body;
  const strongPassword = typeof newPassword === "string" && newPassword.length >= 8
    && /[A-Z]/.test(newPassword) && /[a-z]/.test(newPassword)
    && /[0-9]/.test(newPassword) && /[^A-Za-z0-9]/.test(newPassword);
  if (typeof username !== "string" || typeof email !== "string" || !strongPassword || newPassword !== passwordConfirmation) {
    return response.status(400).json({ error: "ユーザー名・登録メールアドレスと、新しいパスワード（条件を満たすもの・確認用一致）を入力してください。" });
  }
  try {
    const { rows } = await pool.query(
      "SELECT account_id FROM auth_accounts WHERE LOWER(username) = LOWER($1) AND LOWER(email) = LOWER($2)",
      [username.trim(), email.trim()]
    );
    if (!rows[0]) return response.status(401).json({ error: "ユーザー名またはメールアドレスが正しくありません。" });
    const passwordHash = await bcrypt.hash(newPassword, 12);
    await pool.query("UPDATE auth_accounts SET password_hash = $1 WHERE account_id = $2", [passwordHash, rows[0].account_id]);
    response.json({ message: "パスワードを再設定しました。新しいパスワードでログインしてください。" });
  } catch (error) {
    console.error("Could not reset password:", error.message);
    response.status(500).json({ error: "パスワードを再設定できませんでした。" });
  }
});

app.post("/api/auth/recovery/complete", async (request, response) => {
  const { token, newPassword, passwordConfirmation } = request.body;
  if (typeof token !== "string") return response.status(400).json({ error: "リセットURLが正しくありません。" });
  const tokenHash = crypto.createHash("sha256").update(token).digest("hex");
  try {
    const { rows } = await pool.query(
      `SELECT t.account_id, t.recovery_type, a.username
       FROM account_recovery_tokens t JOIN auth_accounts a USING (account_id)
       WHERE t.token_hash = $1 AND t.expires_at > NOW()`,
      [tokenHash]
    );
    const recovery = rows[0];
    if (!recovery) return response.status(400).json({ error: "リセットURLの期限が切れているか、すでに使用されています。" });
    if (recovery.recovery_type === "username") {
      await pool.query("DELETE FROM account_recovery_tokens WHERE token_hash = $1", [tokenHash]);
      return response.json({ type: "username", username: recovery.username });
    }
    const validPassword = typeof newPassword === "string" && newPassword.length >= 8 && /[A-Z]/.test(newPassword) && /[a-z]/.test(newPassword) && /[0-9]/.test(newPassword) && /[^A-Za-z0-9]/.test(newPassword);
    if (!validPassword || newPassword !== passwordConfirmation) {
      return response.status(400).json({ error: "新しいパスワードの条件を満たし、確認用と一致させてください。" });
    }
    const passwordHash = await bcrypt.hash(newPassword, 12);
    await pool.query("UPDATE auth_accounts SET password_hash = $1 WHERE account_id = $2", [passwordHash, recovery.account_id]);
    await pool.query("DELETE FROM account_recovery_tokens WHERE token_hash = $1", [tokenHash]);
    response.json({ type: "password", message: "パスワードを再設定しました。ログイン画面からログインしてください。" });
  } catch (error) {
    console.error("Could not complete account recovery:", error.message);
    response.status(500).json({ error: "再設定に失敗しました。" });
  }
});

app.get("/api/auth/recovery/:token", async (request, response) => {
  const tokenHash = crypto.createHash("sha256").update(request.params.token).digest("hex");
  try {
    const { rows } = await pool.query(
      "SELECT recovery_type FROM account_recovery_tokens WHERE token_hash = $1 AND expires_at > NOW()",
      [tokenHash]
    );
    if (!rows[0]) return response.status(400).json({ error: "リセットURLの期限が切れているか、正しくありません。" });
    response.json({ type: rows[0].recovery_type });
  } catch (error) {
    console.error("Could not validate recovery URL:", error.message);
    response.status(500).json({ error: "リセットURLを確認できませんでした。" });
  }
});

app.post("/api/auth/register", async (request, response) => {
  const { username, email, password, avatarData = null } = request.body;
  const validEmail = typeof email === "string" && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
  const strongPassword = typeof password === "string"
    && password.length >= 8
    && /[A-Z]/.test(password)
    && /[a-z]/.test(password)
    && /[0-9]/.test(password)
    && /[^A-Za-z0-9]/.test(password);
  if (typeof username !== "string" || !/^[\p{L}\p{N}_.-]{3,50}$/u.test(username.trim()) || !validEmail || !strongPassword) {
    return response.status(400).json({ error: "ユーザー名、正しいメールアドレスを入力し、パスワードは大文字・小文字・数字・記号を含む8文字以上にしてください。" });
  }
  if (avatarData !== null && (typeof avatarData !== "string" || !/^data:image\/(png|jpeg|webp|gif);base64,/.test(avatarData) || avatarData.length > 3_000_000)) {
    return response.status(400).json({ error: "画像はPNG、JPEG、WebP、GIF形式で3MB以内にしてください。" });
  }
  try {
    const passwordHash = await bcrypt.hash(password, 12);
    const { rows } = await pool.query(
      `INSERT INTO auth_accounts (username, display_name, email, password_hash, avatar_data)
       VALUES ($1, $1, LOWER($2), $3, $4)
       RETURNING account_id, username, email, avatar_data`,
      [username.trim(), email.trim(), passwordHash, avatarData]
    );
    const account = rows[0];
    const token = jwt.sign({ sub: String(account.account_id) }, jwtSecret, { expiresIn: "7d" });
    response.status(201).json({ token, user: { id: account.account_id, name: account.username, email: account.email, avatar: account.avatar_data } });
  } catch (error) {
    if (error.code === "23505") return response.status(409).json({ error: "このユーザー名またはメールアドレスは登録済みです。" });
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
      "SELECT account_id, username, email, avatar_data, password_hash FROM auth_accounts WHERE LOWER(username) = LOWER($1)",
      [username.trim()]
    );
    const account = rows[0];
    if (!account || !(await bcrypt.compare(password, account.password_hash))) {
      return response.status(401).json({ error: "ユーザー名またはパスワードが正しくありません。" });
    }
    const token = jwt.sign({ sub: String(account.account_id) }, jwtSecret, { expiresIn: "7d" });
    response.json({ token, user: { id: account.account_id, name: account.username, email: account.email, avatar: account.avatar_data } });
  } catch (error) {
    console.error("Could not log in:", error.message);
    response.status(500).json({ error: "ログインに失敗しました。" });
  }
});

app.post("/api/auth/admin-login", (request, response) => {
  if (typeof request.body?.code !== "string" || request.body.code !== adminCode) return response.status(401).json({ error: "管理者コードが正しくありません。" });
  const token = jwt.sign({ sub: "admin", role: "admin" }, jwtSecret, { expiresIn: "8h" });
  response.json({ token });
});

const requireLogin = async (request, response, next) => {
  const token = request.get("authorization")?.replace(/^Bearer\s+/i, "");
  if (!token) return response.status(401).json({ error: "ログインが必要です。" });
  try {
    const payload = jwt.verify(token, jwtSecret);
    if (payload.role === "admin") return response.status(403).json({ error: "この操作にはユーザー権限が必要です。" });
    if (!/^\d+$/.test(String(payload.sub))) return response.status(401).json({ error: "認証情報が正しくありません。" });
    const { rows } = await pool.query("SELECT account_id FROM auth_accounts WHERE account_id = $1", [payload.sub]);
    if (!rows.length) return response.status(401).json({ error: "このアカウントは削除されています。" });
    request.accountId = payload.sub;
    request.readOnly = payload.role === "admin-viewer";
    next();
  } catch {
    response.status(401).json({ error: "ログインの有効期限が切れています。" });
  }
};

const requireWritableLogin = (request, response, next) => {
  if (request.readOnly) return response.status(403).json({ error: "閲覧専用モードでは変更できません。" });
  next();
};

const requireAdmin = (request, response, next) => {
  const token = request.get("authorization")?.replace(/^Bearer\s+/i, "");
  if (!token) return response.status(401).json({ error: "管理者ログインが必要です。" });
  try {
    const payload = jwt.verify(token, jwtSecret);
    if (payload.role !== "admin") return response.status(403).json({ error: "管理者権限が必要です。" });
    next();
  } catch {
    response.status(401).json({ error: "管理者ログインの有効期限が切れています。" });
  }
};

app.get("/api/admin/users", requireAdmin, async (_request, response) => {
  try {
    const { rows } = await pool.query("SELECT account_id AS id, username, email, avatar_data AS avatar, created_at FROM auth_accounts ORDER BY created_at DESC, account_id DESC");
    response.json(rows);
  } catch (error) {
    console.error("Could not list accounts:", error.message);
    response.status(500).json({ error: "ユーザー一覧を取得できませんでした。" });
  }
});

app.post("/api/admin/users/:id/view", requireAdmin, async (request, response) => {
  const accountId = request.params.id;
  if (!/^\d+$/.test(accountId)) return response.status(400).json({ error: "ユーザーIDが正しくありません。" });
  try {
    const { rows } = await pool.query("SELECT account_id AS id, username AS name, email, avatar_data AS avatar FROM auth_accounts WHERE account_id = $1", [accountId]);
    if (!rows[0]) return response.status(404).json({ error: "ユーザーが見つかりません。" });
    const token = jwt.sign({ sub: String(rows[0].id), role: "admin-viewer" }, jwtSecret, { expiresIn: "30m" });
    response.json({ token, user: rows[0] });
  } catch (error) {
    console.error("Could not open account view:", error.message);
    response.status(500).json({ error: "ユーザー画面を開けませんでした。" });
  }
});

app.delete("/api/admin/users/:id", requireAdmin, async (request, response) => {
  const accountId = request.params.id;
  if (!/^\d+$/.test(accountId)) return response.status(400).json({ error: "ユーザーIDが正しくありません。" });
  try {
    const result = await pool.query("DELETE FROM auth_accounts WHERE account_id = $1", [accountId]);
    if (!result.rowCount) return response.status(404).json({ error: "ユーザーが見つかりません。" });
    response.status(204).end();
  } catch (error) {
    console.error("Could not delete account:", error.message);
    response.status(500).json({ error: "ユーザーを削除できませんでした。" });
  }
});

await pool.query(`CREATE TABLE IF NOT EXISTS account_favorites (
  account_id BIGINT NOT NULL REFERENCES auth_accounts(account_id) ON DELETE CASCADE,
  character_id BIGINT NOT NULL REFERENCES characters(character_id) ON DELETE CASCADE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (account_id, character_id)
)`);

await pool.query(`CREATE TABLE IF NOT EXISTS account_app_data (
  account_id BIGINT PRIMARY KEY REFERENCES auth_accounts(account_id) ON DELETE CASCADE,
  data JSONB NOT NULL DEFAULT '{}'::jsonb,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP
)`);

const accountDataKeys = new Set(["collections", "userGoods", "reviews", "memo", "tags", "sceneVotes"]);
app.get("/api/me/data", requireLogin, async (request, response) => {
  try {
    const { rows } = await pool.query("SELECT data FROM account_app_data WHERE account_id = $1", [request.accountId]);
    response.json(rows[0]?.data || {});
  } catch (error) {
    console.error("Could not load account data:", error.message);
    response.status(500).json({ error: "ユーザー情報を読み込めませんでした。" });
  }
});

app.patch("/api/me/data", requireLogin, requireWritableLogin, async (request, response) => {
  const { key, value } = request.body || {};
  if (!accountDataKeys.has(key) || value === undefined) return response.status(400).json({ error: "保存する情報が正しくありません。" });
  try {
    await pool.query(
      `INSERT INTO account_app_data (account_id, data) VALUES ($1, jsonb_build_object($2::text, $3::jsonb))
       ON CONFLICT (account_id) DO UPDATE SET data = account_app_data.data || jsonb_build_object($2::text, $3::jsonb), updated_at = CURRENT_TIMESTAMP`,
      [request.accountId, key, JSON.stringify(value)]
    );
    response.status(204).end();
  } catch (error) {
    console.error("Could not save account data:", error.message);
    response.status(500).json({ error: "ユーザー情報をDBに保存できませんでした。" });
  }
});

app.get("/api/me/favorites", requireLogin, async (request, response) => {
  try {
    const { rows } = await pool.query(
      "SELECT character_id FROM account_favorites WHERE account_id = $1 ORDER BY created_at",
      [request.accountId]
    );
    response.json(rows.map(row => row.character_id));
  } catch (error) {
    console.error("Could not load favorites:", error.message);
    response.status(500).json({ error: "お気に入りを読み込めませんでした。" });
  }
});

app.post("/api/me/favorites", requireLogin, requireWritableLogin, async (request, response) => {
  const characterId = Number(request.body.characterId);
  if (!Number.isSafeInteger(characterId) || characterId < 1) return response.status(400).json({ error: "キャラクターIDが正しくありません。" });
  try {
    await pool.query(
      "INSERT INTO account_favorites (account_id, character_id) VALUES ($1, $2) ON CONFLICT DO NOTHING",
      [request.accountId, characterId]
    );
    response.status(204).end();
  } catch (error) {
    if (error.code === "23503") return response.status(404).json({ error: "キャラクターが見つかりません。" });
    console.error("Could not add favorite:", error.message);
    response.status(500).json({ error: "お気に入りに登録できませんでした。" });
  }
});

app.delete("/api/me/favorites/:characterId", requireLogin, requireWritableLogin, async (request, response) => {
  const characterId = Number(request.params.characterId);
  if (!Number.isSafeInteger(characterId) || characterId < 1) return response.status(400).json({ error: "キャラクターIDが正しくありません。" });
  try {
    await pool.query("DELETE FROM account_favorites WHERE account_id = $1 AND character_id = $2", [request.accountId, characterId]);
    response.status(204).end();
  } catch (error) {
    console.error("Could not remove favorite:", error.message);
    response.status(500).json({ error: "お気に入りを解除できませんでした。" });
  }
});

app.delete("/api/auth/me", requireLogin, requireWritableLogin, async (request, response) => {
  const { password } = request.body || {};
  if (typeof password !== "string" || !password) {
    return response.status(400).json({ error: "本人確認のため、現在のパスワードを入力してください。" });
  }
  try {
    const { rows } = await pool.query("SELECT password_hash FROM auth_accounts WHERE account_id = $1", [request.accountId]);
    if (!rows[0] || !(await bcrypt.compare(password, rows[0].password_hash))) {
      return response.status(401).json({ error: "パスワードが正しくありません。" });
    }
    await pool.query("DELETE FROM auth_accounts WHERE account_id = $1", [request.accountId]);
    response.status(204).end();
  } catch (error) {
    console.error("Could not delete account:", error.message);
    response.status(500).json({ error: "アカウントを削除できませんでした。" });
  }
});

app.put("/api/auth/me", requireLogin, requireWritableLogin, async (request, response) => {
  const { username, email, currentPassword, password, passwordConfirmation, avatarData } = request.body;
  if (username !== undefined && (typeof username !== "string" || !/^[\p{L}\p{N}_.-]{3,50}$/u.test(username.trim()))) {
    return response.status(400).json({ error: "ユーザー名は3〜50文字で入力してください。" });
  }
  if (password !== undefined && (typeof password !== "string" || password.length < 8 || !/[A-Z]/.test(password) || !/[a-z]/.test(password) || !/[0-9]/.test(password) || !/[^A-Za-z0-9]/.test(password))) {
    return response.status(400).json({ error: "パスワードは大文字・小文字・数字・記号を含む8文字以上にしてください。" });
  }
  if (password !== undefined && password !== passwordConfirmation) {
    return response.status(400).json({ error: "新しいパスワードと確認用パスワードが一致しません。" });
  }
  if (email !== undefined && (typeof email !== "string" || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()))) {
    return response.status(400).json({ error: "正しいメールアドレスを入力してください。" });
  }
  if (avatarData !== undefined && avatarData !== null && (typeof avatarData !== "string" || !/^data:image\/(png|jpeg|webp|gif);base64,/.test(avatarData) || avatarData.length > 3_000_000)) {
    return response.status(400).json({ error: "画像はPNG、JPEG、WebP、GIF形式で3MB以内にしてください。" });
  }
  try {
    const current = await pool.query("SELECT username, email, avatar_data, password_hash FROM auth_accounts WHERE account_id = $1", [request.accountId]);
    if (!current.rows[0]) return response.status(404).json({ error: "アカウントが見つかりません。" });
    const account = current.rows[0];
    if (password !== undefined && (typeof currentPassword !== "string" || !(await bcrypt.compare(currentPassword, account.password_hash)))) {
      return response.status(400).json({ error: "現在のパスワードが正しくありません。" });
    }
    const nextUsername = username?.trim() || account.username;
    const nextEmail = email?.trim().toLowerCase() || account.email;
    const nextAvatar = avatarData === undefined ? account.avatar_data : avatarData;
    const nextPasswordHash = password ? await bcrypt.hash(password, 12) : account.password_hash;
    const { rows } = await pool.query(
      `UPDATE auth_accounts SET username = $1, display_name = $1, email = $2, avatar_data = $3, password_hash = $4
       WHERE account_id = $5 RETURNING account_id, username, email, avatar_data`,
      [nextUsername, nextEmail, nextAvatar, nextPasswordHash, request.accountId]
    );
    response.json({ user: { id: rows[0].account_id, name: rows[0].username, email: rows[0].email, avatar: rows[0].avatar_data } });
  } catch (error) {
    if (error.code === "23505") return response.status(409).json({ error: "このユーザー名またはメールアドレスはすでに使われています。" });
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
      `SELECT c.character_id, COALESCE(c.name_ja, c.name) AS name, c.description, c.personality, c.species_id, c.created_at,
              COALESCE(voice_data.names, ARRAY[]::varchar[]) AS voices,
              COALESCE(ARRAY_AGG(DISTINCT w.title_ja ORDER BY w.title_ja)
                FILTER (WHERE w.work_id IS NOT NULL AND w.title_ja IS NOT NULL
                  AND w.title_ja NOT IN ('ディズニー プリンセス', 'ディズニーヴィランズ', 'ミッキー＆フレンズ')),
                ARRAY[]::varchar[]) AS works
       FROM characters c
       LEFT JOIN character_works cw ON cw.character_id = c.character_id
       LEFT JOIN works w ON w.work_id = cw.work_id
       LEFT JOIN LATERAL (
         SELECT ARRAY_AGG(DISTINCT va.name ORDER BY va.name) AS names
         FROM character_voices cv
         JOIN voice_actors va ON va.voice_actor_id = cv.voice_actor_id
         WHERE cv.character_id = c.character_id
       ) voice_data ON TRUE
       WHERE c.name_ja IS NOT NULL
       GROUP BY c.character_id, voice_data.names
       ORDER BY COALESCE(c.name_ja, c.name)`
    );
    response.json(rows);
  } catch (error) {
    console.error("Could not list characters:", error.message);
    response.status(500).json({ error: "キャラクター一覧を取得できませんでした。" });
  }
});

app.post("/api/characters", requireLogin, requireWritableLogin, async (request, response) => {
  const { name, description = null, personality = null } = request.body;
  if (typeof name !== "string" || !name.trim()) {
    return response.status(400).json({ error: "キャラクター名を入力してください。" });
  }
  try {
    const { rows } = await pool.query(
      `INSERT INTO characters (name, name_ja, description, personality)
       VALUES ($1, $1, $2, $3)
       RETURNING character_id, name, description, personality, species_id, created_at`,
      [name.trim(), description, personality]
    );
    response.status(201).json(rows[0]);
  } catch (error) {
    console.error("Could not create character:", error.message);
    response.status(500).json({ error: "キャラクターを登録できませんでした。" });
  }
});

app.put("/api/characters/:id", requireLogin, requireWritableLogin, async (request, response) => {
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
       SET name = $1, name_ja = $1, description = $2, personality = $3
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

app.delete("/api/characters/:id", requireLogin, requireWritableLogin, async (request, response) => {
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
