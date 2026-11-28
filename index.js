const { Client, GatewayIntentBits, Events } = require("discord.js");

const client = new Client({
  intents: [GatewayIntentBits.Guilds]
});

client.once(Events.ClientReady, (bot) => {
  console.log(`✅ Super Studio est connecté : ${bot.user.tag}`);
});

client.on(Events.InteractionCreate, async (interaction) => {
  if (!interaction.isChatInputCommand()) return;

  if (interaction.commandName === "help") {
    await interaction.reply({
      content:
        "🤖 **Super Studio**\n\n" +
        "🎫 `/ticket` — Créer un ticket\n" +
        "⚙️ `/ticket-config` — Configurer les tickets\n" +
        "🎛️ `/ticket-panel` — Envoyer le panel ticket\n" +
        "💤 `/absence` — Déclarer une absence\n" +
        "📋 `/absence-liste` — Voir les absences\n" +
        "📜 `/reglement` — Afficher le règlement",
      ephemeral: true
    });
  }
});

client.login(process.env.DISCORD_TOKEN);
