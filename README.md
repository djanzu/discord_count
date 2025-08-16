# Discord Count

DiscordのOAuth2認証を使用して、ユーザーが参加しているDiscordサーバーの数を表示するWebアプリケーションです。

## 機能

- Discord OAuth2認証によるログイン
- ユーザーが参加しているDiscordサーバー数の表示
- シンプルなWebインターフェース

## 前提条件

- Node.js (v16以上)
- Discord Developer Portalで作成したアプリケーション

## セットアップ

### 1. 依存関係のインストール

```bash
npm install
```

### 2. 環境変数の設定

`.env`ファイルを作成し、以下の環境変数を設定してください：

```env
CLIENT_ID=your_discord_client_id
CLIENT_SECRET=your_discord_client_secret
REDIRECT_URI=http://localhost:5173/callback
```

### 3. Discord Developer Portalでの設定

1. [Discord Developer Portal](https://discord.com/developers/applications)にアクセス
2. 新しいアプリケーションを作成
3. OAuth2設定で以下の項目を設定：
   - Redirect URI: `http://localhost:5173/callback`
   - Scopes: `identify`, `guilds`

## 使用方法

### アプリケーションの起動

```bash
node index.mjs
```

### アクセス

ブラウザで `http://localhost:5173` にアクセスしてください。

### 認証フロー

1. 「Discordでログイン」リンクをクリック
2. Discordの認証画面でログイン
3. アプリケーションの権限を承認
4. 参加しているサーバー数が表示されます

## 技術スタック

- **Node.js** - サーバーサイドJavaScriptランタイム
- **Express.js** - Webアプリケーションフレームワーク
- **Discord.js** - Discord APIクライアント
- **node-fetch** - HTTPリクエストライブラリ
- **dotenv** - 環境変数管理

## プロジェクト構造

```
discord_count/
├── index.mjs          # メインアプリケーションファイル
├── package.json       # プロジェクト設定と依存関係
├── memo.md           # 開発メモ
└── README.md         # このファイル
```

## ライセンス

ISC License

## 注意事項

- このアプリケーションは開発・学習目的で作成されています
- Discord APIの利用規約に従ってご利用ください
- 本番環境で使用する場合は、適切なセキュリティ対策を実施してください
