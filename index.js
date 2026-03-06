const {
  Client,
  GatewayIntentBits,
  PermissionsBitField
} = require("discord.js");

const express = require("express");
const bodyParser = require("body-parser");

const TOKEN = "MTQ3ODEzMjczMzE3ODkzNzU1Ng.GRHEdY.v1lwO430ac1tz0vCvCKf8O28nBJwA866Gt3qkg";
const CLIENT_ID = "1478132733178937556";
const GUILD_ID = "1478133667573534940";

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMembers,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent
  ]
});

/* ================= BOT READY ================= */

client.once("ready", () => {
  console.log(`🤖 Bot online come ${client.user.tag}`);
});

/* ================= SLASH COMMAND BASE ================= */

client.on("interactionCreate", async interaction => {
  if (!interaction.isChatInputCommand()) return;

  if (interaction.commandName === "ping") {
    return interaction.reply("🏓 Pong!");
  }
});

/* ================= XP SYSTEM ================= */

const xp = new Map();

client.on("messageCreate", message => {
  if (message.author.bot) return;

  let userXP = xp.get(message.author.id) || 0;
  userXP += 5;
  xp.set(message.author.id, userXP);
});

/* ================= DASHBOARD WEB ================= */

const app = express();
app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());

// Home
app.get("/", (req, res) => {

  const guilds = client.guilds.cache.map(g =>
    `<li><b>${g.name}</b> - ${g.memberCount} membri</li>`
  ).join("");

  res.send(`
    <h1>🔥 Dashboard Bot Discord</h1>
    <h2>Server collegati:</h2>
    <ul>${guilds}</ul>

    <h2>Invia messaggio in un canale</h2>
    <form method="POST" action="/send">
      <input name="channelId" placeholder="ID Canale"><br><br>
      <input name="message" placeholder="Messaggio"><br><br>
      <button type="submit">Invia</button>
    </form>
  `);
});

// Invia messaggio
app.post("/send", async (req, res) => {
  const { channelId, message } = req.body;

  const channel = client.channels.cache.get(channelId);

  if (!channel) return res.send("❌ Canale non trovato");

  await channel.send(message);
  res.send("✅ Messaggio inviato!");
});

app.listen(3000, () => {
  console.log("🌐 Dashboard online su http://localhost:3000");
});

/* ================= LOGIN ================= */

client.login(TOKEN);