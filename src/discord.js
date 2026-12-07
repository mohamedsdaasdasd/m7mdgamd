import { Client, GatewayIntentBits } from 'discord.js';
import { config } from './config.js';

export function createClient({ members = true, bot = false } = {}) {
  const intents = [GatewayIntentBits.Guilds];

  if (bot) {
    intents.push(
      GatewayIntentBits.GuildMessages,
      GatewayIntentBits.MessageContent,
      GatewayIntentBits.GuildVoiceStates,
      GatewayIntentBits.GuildModeration
    );
  }

  if (members) {
    intents.push(GatewayIntentBits.GuildMembers);
  }

  // Presence is optional because it is a privileged intent.
  if (config.enablePresence) {
    intents.push(GatewayIntentBits.GuildPresences);
  }

  return new Client({ intents });
}

export async function connect(options = {}) {
  const client = createClient(options);

  client.on('error', (error) => console.error('[discord] client error:', error.message));
  client.on('warn', (message) => console.warn('[discord] warning:', message));

  await client.login(config.token);

  if (!client.isReady()) {
    await Promise.race([
      new Promise((resolve) => client.once('ready', resolve)),
      new Promise((_, reject) =>
        setTimeout(() => reject(new Error('Timed out waiting for the Discord client to become ready.')), 30_000)
      ),
    ]);
  }

  return client;
}

export async function fetchGuild(client) {
  const guild = await client.guilds.fetch(config.guildId);
  console.log(`[discord] connected to: ${guild.name} (${guild.id})`);

  console.log('[discord] fetching members...');
  await guild.members.fetch(
    config.enablePresence ? { withPresences: true } : undefined
  );
  console.log(`[discord] members cached: ${guild.members.cache.size}`);

  await guild.channels.fetch();
  return guild;
}
