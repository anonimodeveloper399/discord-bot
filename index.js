require("dotenv").config();
const { Client, GatewayIntentBits } = require("discord.js");

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent,
    GatewayIntentBits.GuildMembers
  ]
});

/* =======================
   CONFIGURACIÓN
======================= */

const PREFIX = "!";

// ROLES (SOLO IDs — SIN @&)
const ROLES = {
  OWNER: "1461481304670339092",
  DEVELOPER: "1462147060181631177",
  DIRECTOR: "1461483125363310632",
  MOD_GLOBAL: "1461175168289345557",
  MOD_DISCORD: "1461174903645409360",
  INVITADO: "1461122459280609482"
};

// Estado del club
let clubAbierto = false;

/* =======================
   BOT LISTO
======================= */

client.once("ready", () => {
  console.log(`✅ Bot conectado como ${client.user.tag}`);
});

/* =======================
   COMANDOS
======================= */

client.on("messageCreate", async (message) => {
  if (message.author.bot) return;
  if (!message.guild) return;
  if (!message.content.startsWith(PREFIX)) return;

  const args = message.content.slice(PREFIX.length).trim().split(/ +/);
  const command = args.shift().toLowerCase();

  // 👤 Member seguro
  const member = message.member;
  if (!member) return;

  const roles = member.roles.cache;

  /* =======================
     PERMISOS
  ======================= */

  const isAdminCupula =
    roles.has(ROLES.OWNER) ||
    roles.has(ROLES.DEVELOPER) ||
    roles.has(ROLES.DIRECTOR) ||
    roles.has(ROLES.MOD_GLOBAL) ||
    roles.has(ROLES.MOD_DISCORD);

  const isAdminEstado =
    roles.has(ROLES.OWNER) ||
    roles.has(ROLES.DEVELOPER) ||
    roles.has(ROLES.DIRECTOR);

  /* =======================
     !CUPULA
  ======================= */

  if (command === "cupula") {
    if (!isAdminCupula) {
      return message.reply("⛔ No tienes permisos para usar este comando.");
    }

    return message.channel.send(
`🏛 **CÚPULA ADMINISTRATIVA — SANTOSS CLUB NIGHT**
━━━━━━━━━━━━━━━━━━

👑 **OWNER**
<@&${ROLES.OWNER}>

🛠 **DEVELOPER**
<@&${ROLES.DEVELOPER}>

🎩 **DIRECTOR**
<@&${ROLES.DIRECTOR}>

🌐 **MODERADOR GLOBAL**
<@&${ROLES.MOD_GLOBAL}>

💬 **MODERADOR DISCORD**
<@&${ROLES.MOD_DISCORD}>

━━━━━━━━━━━━━━━━━━`
    );
  }

  /* =======================
     !ABRIR
  ======================= */

  if (command === "abrir") {
    if (!isAdminEstado) {
      return message.reply("⛔ Solo OWNER, DEVELOPER o DIRECTOR pueden abrir el club.");
    }

    clubAbierto = true;

    return message.channel.send(
`🟢 **SANTOSS CLUB NIGHT**
━━━━━━━━━━━━━━━━━━
✨ El club se encuentra **ABIERTO**
🎶 Música en vivo
🍸 Buen ambiente
🕺 ¡Te esperamos!
━━━━━━━━━━━━━━━━━━`
    );
  }

  /* =======================
     !CERRAR
  ======================= */

  if (command === "cerrar") {
    if (!isAdminEstado) {
      return message.reply("⛔ Solo OWNER, DEVELOPER o DIRECTOR pueden cerrar el club.");
    }

    clubAbierto = false;

    return message.channel.send(
`🔴 **SANTOSS CLUB NIGHT**
━━━━━━━━━━━━━━━━━━
⛔ El club se encuentra **CERRADO**
🕒 Abriremos próximamente
📢 Mantente atento a los anuncios
━━━━━━━━━━━━━━━━━━`
    );
  }

  /* =======================
     !ESTADO (TODOS)
  ======================= */

  if (command === "estado") {
    return message.channel.send(
      clubAbierto
        ? `🟢 **SANTOSS CLUB NIGHT**
━━━━━━━━━━━━━━━━━━
✨ El club se encuentra **ABIERTO**
🎶 Música en vivo
🍸 Buen ambiente
🕺 ¡Te esperamos!
━━━━━━━━━━━━━━━━━━`
        : `🔴 **SANTOSS CLUB NIGHT**
━━━━━━━━━━━━━━━━━━
⛔ El club se encuentra **CERRADO**
🕒 Abriremos próximamente
📢 Mantente atento a los anuncios
━━━━━━━━━━━━━━━━━━`
    );
  }
});

/* =======================
   LOGIN
======================= */

client.login(process.env.TOKEN);
