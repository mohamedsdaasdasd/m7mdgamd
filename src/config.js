import 'dotenv/config';

function toBool(value, fallback) {
  if (value == null || value === '') return fallback;
  return !['false', '0', 'no', 'off'].includes(String(value).toLowerCase());
}

function toList(value) {
  return String(value ?? '')
    .split(',')
    .map((item) => item.trim())
    .filter(Boolean);
}

export const config = {
  token: (process.env.DISCORD_TOKEN ?? '').trim(),
  clientId: (process.env.CLIENT_ID ?? '').trim(),
  guildId: (process.env.GUILD_ID ?? '').trim(),
  autoRoleIds: toList(process.env.AUTO_ROLE_IDS),
  enablePresence: toBool(process.env.ENABLE_PRESENCE, false),
};

export function requireEnv(keys) {
  const envNames = {
    token: 'DISCORD_TOKEN',
    clientId: 'CLIENT_ID',
    guildId: 'GUILD_ID',
  };

  const missing = keys.filter((key) => !config[key]);
  if (missing.length > 0) {
    throw new Error(
      `Missing required .env values: ${missing
        .map((key) => envNames[key] ?? key)
        .join(', ')}. Copy .env.example to .env and fill it first.`
    );
  }
}
