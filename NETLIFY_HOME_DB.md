# Netlify公開時に自宅PCのPostgreSQLを使う

NetlifyにはReact画面を公開し、APIとPostgreSQLは自宅PCで動かす構成です。ブラウザーはNetlify上の画面から、自宅PCで動いているAPIのHTTPS公開URLへ接続します。PostgreSQLの5432番ポートはインターネットへ公開しません。

## 自宅PC側

1. PostgreSQLを起動し、`.env` の `PGHOST`、`PGPORT`、`PGDATABASE`、`PGUSER`、`PGPASSWORD` を確認します。
2. HTTPSのトンネルまたはリバースプロキシを使い、外部からのAPI通信をPCの `http://localhost:3001` へ転送します。ここで得るHTTPS URLを控えます。
3. `.env` の `CORS_ORIGIN` に、Netlifyの公開サイトURLを設定します。例：`CORS_ORIGIN=https://example.netlify.app`
4. `.env` に強い `JWT_SECRET` と、推測されにくい `ADMIN_CODE` を設定し、APIを起動します：`npm run start:api`

PC、API、PostgreSQL、インターネット接続が止まると、公開サイトからDBを利用できません。

## Netlify側

Netlifyのサイト設定で環境変数 `VITE_API_BASE_URL` を追加し、自宅PCのAPIに転送するHTTPS URLを設定します。末尾の `/` は付けません。環境変数を追加・変更したら再デプロイします。

ビルドコマンドと公開ディレクトリは `netlify.toml` に設定済みです。`.env` はGitへ追加せず、PostgreSQLのパスワードをNetlifyのフロントエンド環境変数へ登録しないでください。

お気に入り、コレクション、グッズ所持状況、レビュー、メモ、タグ、シーン投票はアカウントIDごとにAPI経由でDBへ保存します。既存ブラウザーのローカル保存データは、ユーザーが次にログインしたときDBへ移行します。
