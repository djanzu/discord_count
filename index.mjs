import express from "express";
import fetch from "node-fetch";
import "dotenv/config";

const app = express();
const port = 5173;

const authorizeUrl = `https://discord.com/api/oauth2/authorize?client_id=${process.env.CLIENT_ID}&redirect_uri=${encodeURIComponent(process.env.REDIRECT_URI)}&response_type=code&scope=identify%20guilds`;

// 認可開始
app.get("/", (req, res) => {
  res.send(`<a href="${authorizeUrl}">Discordでログイン</a>`);
});

// コールバック
app.get("/callback", async (req, res) => {
  const code = req.query.code;
  if (!code) return res.send("コードがありません");

  // アクセストークン取得
  const tokenResponse = await fetch("https://discord.com/api/oauth2/token", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      client_id: process.env.CLIENT_ID,
      client_secret: process.env.CLIENT_SECRET,
      grant_type: "authorization_code",
      code,
      redirect_uri: process.env.REDIRECT_URI,
    }),
  });
  const tokenData = await tokenResponse.json();

  // サーバー一覧取得
  const guildResponse = await fetch("https://discord.com/api/users/@me/guilds", {
    headers: { Authorization: `Bearer ${tokenData.access_token}` },
  });
  const guilds = await guildResponse.json();

  res.send(`参加サーバー数: ${guilds.length}`);
});

app.listen(port, () => {
  console.log(`http://localhost:${port} で起動中`);
});
