#!/usr/bin/env node
import { config, requireEnv } from './config.js';
import { connect } from './discord.js';
import { runInspect } from './inspect.js';
import { startBot } from './bot.js';
import { runSetup } from './setup.js';
import { runPolish } from './polish.js';

const USAGE = `
CIA Discord Bot & Server Toolkit

Commands:
  npm run inspect              Inspect current server channels and roles (read-only)
  npm run setup                Preview planned roles, channels, and permissions (dry-run)
  npm run setup -- --apply     Apply the planned setup to the server
  npm run bot                  Start CIA Architect bot
  npm run help                 Show this help message
`;

async function main() {
  const [command, ...rest] = process.argv.slice(2);
  const apply = rest.includes('--apply');
  const wipeTest = rest.includes('--wipe-test-server');

  switch (command) {
    case 'inspect': {
      requireEnv(['token', 'guildId']);
      let client;
      try {
        client = await connect({ members: false });
        const guild = await client.guilds.fetch(config.guildId);
        await runInspect(guild);
      } finally {
        client?.destroy();
      }
      break;
    }

    case 'setup': {
      requireEnv(['token', 'guildId']);
      let client;
      try {
        client = await connect({ members: false });
        const guild = await client.guilds.fetch(config.guildId);
        await runSetup(guild, { apply, wipeTest });
      } finally {
        client?.destroy();
      }
      break;
    }

    case 'polish': {
      requireEnv(['token', 'guildId']);
      let client;
      try {
        client = await connect({ members: false });
        const guild = await client.guilds.fetch(config.guildId);
        await runPolish(guild);
      } finally {
        client?.destroy();
      }
      break;
    }

    case 'bot':
      await startBot();
      break;

    case undefined:
    case 'help':
    case '--help':
      console.log(USAGE);
      break;

    default:
      console.error(`Unknown command: ${command}`);
      console.log(USAGE);
      process.exitCode = 1;
  }
}

main().catch((error) => {
  console.error('');
  console.error(`ERROR: ${error.message}`);
  process.exitCode = 1;
});
