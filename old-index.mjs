import { Client, GatewayIntentBits } from 'discord.js';
import 'dotenv/config';

const client = new Client({ intents: [] });

client.once('ready', async () => {
  // APIから最新の所属サーバー一覧を取得（キャッシュより確実）
  const guilds = await client.guilds.fetch();
  console.log(`参加サーバー数: ${guilds.size}`);
  process.exit(0);
});

client.login(process.env.DISCORD_TOKEN);
