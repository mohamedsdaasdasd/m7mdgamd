import http from 'node:http';
import { REST, Routes, Collection, Events } from 'discord.js';
import { config, requireEnv } from './config.js';
import { connect } from './discord.js';
import { modCommands } from './commands/moderation.js';
import { adminCommands } from './commands/admin.js';
import { engagementCommands, setupEngagement } from './commands/engagement.js';
import { rulesCommand } from './commands/rules.js';
import { selfRoleCommand, setupSelfRoles } from './modules/selfRoles.js';
import { ticketCommand, setupTickets } from './modules/tickets.js';
import { tempVoiceCommand, setupTempVoice } from './modules/tempVoice.js';
import { setupAutoRole } from './modules/autoRole.js';
import { setupLogs } from './modules/logs.js';

const ALL_COMMANDS = [
  ...modCommands,
  ...adminCommands,
  ...engagementCommands,
  rulesCommand,
  selfRoleCommand,
  ticketCommand,
  tempVoiceCommand,
];

export async function deployCommands(clientId, guildId, token) {
  const rest = new REST({ version: '10' }).setToken(token);
  const body = ALL_COMMANDS.map((cmd) => cmd.data.toJSON());
  await rest.put(Routes.applicationGuildCommands(clientId, guildId), { body });
  console.log(`[bot] registered ${body.length} slash commands for guild ${guildId}`);
}

export async function startBot() {
  requireEnv(['token', 'guildId']);

  const client = await connect({ members: true, bot: true });
  const commands = new Collection();
  for (const cmd of ALL_COMMANDS) {
    commands.set(cmd.data.name, cmd);
  }

  await deployCommands(config.clientId || client.user.id, config.guildId, config.token);

  setupAutoRole(client);
  setupLogs(client);
  setupSelfRoles(client);
  setupTickets(client);
  setupTempVoice(client);
  setupEngagement(client);

  client.on(Events.InteractionCreate, async (interaction) => {
    if (!interaction.isChatInputCommand()) return;
    const command = commands.get(interaction.commandName);
    if (!command) return;

    try {
      await command.execute(interaction);
    } catch (error) {
      console.error(`[cmd:${interaction.commandName}]`, error);
      const reply = {
        content: `حدث خطأ أثناء تنفيذ الأمر: \`${error.message}\``,
        ephemeral: true,
      };
      if (interaction.replied || interaction.deferred) {
        await interaction.followUp(reply).catch(() => {});
      } else {
        await interaction.reply(reply).catch(() => {});
      }
    }
  });

  console.log(`[bot] CIA Architect is online as ${client.user.tag}`);

  if (process.env.PORT) {
    const port = Number.parseInt(process.env.PORT, 10) || 3000;
    http
      .createServer((_req, res) => {
        res.writeHead(200, { 'Content-Type': 'text/plain' });
        res.end('CIA Architect is running');
      })
      .listen(port, () => console.log(`[health] listening on port ${port}`));
  }

  return client;
}
