import { ChannelType } from 'discord.js';
import { writeJson } from './store.js';

const TYPE_NAMES = {
  [ChannelType.GuildText]: 'text',
  [ChannelType.GuildVoice]: 'voice',
  [ChannelType.GuildCategory]: 'category',
  [ChannelType.GuildAnnouncement]: 'announcement',
  [ChannelType.GuildStageVoice]: 'stage',
  [ChannelType.GuildForum]: 'forum',
  [ChannelType.GuildMedia]: 'media',
  [ChannelType.PublicThread]: 'public_thread',
  [ChannelType.PrivateThread]: 'private_thread',
};

function channelInfo(channel) {
  return {
    id: channel.id,
    name: channel.name,
    type: TYPE_NAMES[channel.type] ?? String(channel.type),
    topic: channel.topic ?? null,
    position: channel.rawPosition,
    parentId: channel.parentId ?? null,
    nsfw: channel.nsfw ?? false,
    slowmode: channel.rateLimitPerUser ?? 0,
    userLimit: channel.userLimit ?? null,
  };
}

export async function runInspect(guild) {
  await guild.channels.fetch();
  await guild.roles.fetch();

  const allChannels = [...guild.channels.cache.values()];
  const categories = allChannels
    .filter((channel) => channel.type === ChannelType.GuildCategory)
    .sort((a, b) => a.rawPosition - b.rawPosition);
  const nonCategories = allChannels
    .filter((channel) => channel.type !== ChannelType.GuildCategory)
    .sort((a, b) => a.rawPosition - b.rawPosition);

  const structure = categories.map((category) => ({
    ...channelInfo(category),
    channels: nonCategories
      .filter((channel) => channel.parentId === category.id)
      .map(channelInfo),
  }));

  const uncategorized = nonCategories
    .filter((channel) => !channel.parentId)
    .map(channelInfo);

  const roles = [...guild.roles.cache.values()]
    .sort((a, b) => b.position - a.position)
    .map((role) => ({
      id: role.id,
      name: role.name,
      color: role.hexColor,
      position: role.position,
      hoist: role.hoist,
      mentionable: role.mentionable,
      managed: role.managed,
      permissions: role.permissions.toArray(),
    }));

  const data = {
    generatedAt: new Date().toISOString(),
    guild: {
      id: guild.id,
      name: guild.name,
      description: guild.description ?? null,
      memberCount: guild.memberCount,
      ownerId: guild.ownerId,
    },
    categories: structure,
    uncategorized,
    roles,
  };

  await writeJson('server-structure.json', data);

  console.log('');
  console.log(`[inspect] ${guild.name} (${guild.id}) - ~${guild.memberCount} members`);

  for (const category of structure) {
    console.log('');
    console.log(`[${category.name}]`);
    for (const channel of category.channels) {
      console.log(
        `  # ${channel.name} (${channel.type})${channel.topic ? ` — ${channel.topic}` : ''}`
      );
    }
  }

  if (uncategorized.length > 0) {
    console.log('');
    console.log('[بدون كاتيجوري]');
    for (const channel of uncategorized) {
      console.log(`  # ${channel.name} (${channel.type})`);
    }
  }

  console.log('');
  console.log(`[inspect] roles: ${roles.map((role) => role.name).join(' | ')}`);
  console.log('[inspect] wrote data/server-structure.json');
}
