import { ChannelType, PermissionFlagsBits } from 'discord.js';
import {
  COLOR_ROLES,
  GAME_ROLES,
  PING_ROLES,
  buildColorsPanelPayload,
  buildRolesPanelPayload,
} from './modules/selfRoles.js';
import { buildTicketPanelPayload } from './modules/tickets.js';
import { buildVoicePanelPayload } from './modules/tempVoice.js';
import { buildRulesPanelPayload } from './commands/rules.js';

const TEST_GUILD_ID = '1131912311758651462'; // Evial Server

const BASE_CATEGORIES = ['Information', 'chatter', '# - Voice', 'help', 'Private', 'Server Log'];

const BASE_CHANNELS = [
  { name: 'rules', category: 'Information', type: ChannelType.GuildText },
  { name: 'news', category: 'Information', type: ChannelType.GuildText },
  { name: 'boost', category: 'Information', type: ChannelType.GuildText },
  { name: 'roles', category: 'Information', type: ChannelType.GuildText },

  { name: 'talking', category: 'chatter', type: ChannelType.GuildText },
  { name: 'commanding', category: 'chatter', type: ChannelType.GuildText },
  { name: 'fishing', category: 'chatter', type: ChannelType.GuildText },
  { name: 'randoms', category: 'chatter', type: ChannelType.GuildText },

  { name: 'Creator Channel', category: '# - Voice', type: ChannelType.GuildVoice },
  { name: 'control', category: '# - Voice', type: ChannelType.GuildText },

  { name: 'support', category: 'help', type: ChannelType.GuildText },
];

const PRIVATE_CHANNELS = [
  { name: 'secret-chat', category: 'Private', type: ChannelType.GuildText },
  { name: 'The White House', category: 'Private', type: ChannelType.GuildVoice },
  { name: 'SOS', category: 'Private', type: ChannelType.GuildVoice },
  { name: 'VIP', category: 'Private', type: ChannelType.GuildVoice },
  { name: 'Ministry of War', category: 'Private', type: ChannelType.GuildVoice },
];

const MISSING_CHANNELS_CIA = [
  { name: 'roles', category: 'Information', type: ChannelType.GuildText },
];

const LOG_CHANNELS = ['message-log', 'voice-log', 'member-log', 'mod-log', 'server-log', 'ticket-log'];
const UPPER_ROLE_NAMES = ['Emperor', 'KinGs'];

async function wipeTestServer(guild) {
  if (guild.id !== TEST_GUILD_ID) {
    throw new Error(`Safety guard: --wipe-test-server is ONLY allowed on ${TEST_GUILD_ID}, not ${guild.id}`);
  }

  console.log(`[wipe] Deleting all channels in ${guild.name} (${guild.id})...`);
  await guild.channels.fetch();
  for (const channel of guild.channels.cache.values()) {
    await channel.delete('Wipe test server before applying CIA blueprint').catch((err) => {
      console.warn(`[wipe] skipped channel ${channel.name}: ${err.message}`);
    });
  }

  console.log('[wipe] Deleting deletable roles...');
  await guild.roles.fetch();
  const meHighest = guild.members.me.roles.highest.position;
  for (const role of guild.roles.cache.values()) {
    if (role.id === guild.roles.everyone.id || role.managed || role.position >= meHighest) continue;
    await role.delete('Wipe test server before applying CIA blueprint').catch((err) => {
      console.warn(`[wipe] skipped role ${role.name}: ${err.message}`);
    });
  }
  console.log('[wipe] Test server wiped cleanly.');
}

export async function runSetup(guild, { apply = false, wipeTest = false } = {}) {
  const isTestWipe = wipeTest && guild.id === TEST_GUILD_ID;

  if (wipeTest && guild.id !== TEST_GUILD_ID) {
    throw new Error(`Safety guard: cannot wipe guild ${guild.id}.`);
  }

  if (isTestWipe && apply) {
    await wipeTestServer(guild);
  }

  await guild.channels.fetch();
  await guild.roles.fetch();

  const existingRoles = new Map(guild.roles.cache.map((r) => [r.name, r]));
  const existingChannels = new Map(guild.channels.cache.map((c) => [c.name, c]));

  const desiredRoles = [
    ...(isTestWipe
      ? [
          { name: 'Emperor', color: '#F59E0B', permissions: [PermissionFlagsBits.Administrator], hoist: true, reason: 'Owner / Top Admin' },
          {
            name: 'KinGs',
            color: '#EF4444',
            permissions: [
              PermissionFlagsBits.ManageGuild,
              PermissionFlagsBits.ManageChannels,
              PermissionFlagsBits.ManageMessages,
              PermissionFlagsBits.KickMembers,
              PermissionFlagsBits.BanMembers,
              PermissionFlagsBits.ModerateMembers,
              PermissionFlagsBits.ViewAuditLog,
            ],
            hoist: true,
            reason: 'Protection & Upper Staff',
          },
          { name: 'Close Friends', color: '#38BDF8', permissions: [], hoist: true, reason: 'Friends' },
          { name: 'Crimson', color: '#EC4899', permissions: [], hoist: false, reason: 'Boost Nitro' },
        ]
      : []),
    { name: 'Shadow Access', color: '#475569', permissions: [], hoist: false, reason: 'إظهار الرومات المخفية بدون تعديل' },
    ...COLOR_ROLES.map((c) => ({ name: c.name, color: c.hex, permissions: [], hoist: false, reason: 'Color Role' })),
    ...PING_ROLES.map((r) => ({ name: r.name, color: null, permissions: [], hoist: false, reason: 'Ping Role' })),
    ...GAME_ROLES.map((g) => ({ name: g.name, color: null, permissions: [], hoist: false, reason: 'Game Role' })),
    ...(isTestWipe ? [{ name: 'Members', color: null, permissions: [], hoist: false, reason: 'Base Member Role' }] : []),
  ];

  const rolesToCreate = desiredRoles.filter((r) => !existingRoles.has(r.name));
  const channelsSource = isTestWipe ? [...BASE_CHANNELS, ...PRIVATE_CHANNELS] : MISSING_CHANNELS_CIA;
  const channelsToCreate = channelsSource.filter((c) => !existingChannels.has(c.name));
  const logsToCreate = LOG_CHANNELS.filter((name) => !existingChannels.has(name));

  console.log('');
  console.log(`[setup] Guild: ${guild.name} (${guild.id})`);
  console.log(`[setup] Mode: ${apply ? 'APPLY (LIVE CHANGES)' : 'DRY-RUN (NO CHANGES)'}`);
  console.log(`[setup] Roles to create (${rolesToCreate.length}): ${rolesToCreate.map((r) => r.name).join(', ') || 'None'}`);
  console.log(`[setup] Channels to create (${channelsToCreate.length}): ${channelsToCreate.map((c) => c.name).join(', ') || 'None'}`);
  console.log(`[setup] Log channels to create (${logsToCreate.length}): ${logsToCreate.join(', ') || 'None'}`);

  if (!apply) {
    console.log('');
    console.log('[setup] Dry-run complete. No changes were made.');
    return;
  }

  for (const r of rolesToCreate) {
    const created = await guild.roles.create({
      name: r.name,
      colors: r.color ? { primaryColor: r.color } : undefined,
      permissions: r.permissions ?? [],
      hoist: Boolean(r.hoist),
      reason: `CIA Setup: ${r.reason}`,
    });
    existingRoles.set(created.name, created);
    console.log(`+ Created role: ${created.name}`);
  }

  const upperRoles = UPPER_ROLE_NAMES.map((n) => existingRoles.get(n)).filter(Boolean);
  const shadowRole = existingRoles.get('Shadow Access');

  if (isTestWipe) {
    for (const catName of BASE_CATEGORIES) {
      if (existingChannels.has(catName)) continue;
      const isHiddenCat = catName === 'Private' || catName === 'Server Log';
      const overwrites = isHiddenCat
        ? [
            { id: guild.roles.everyone.id, deny: [PermissionFlagsBits.ViewChannel] },
            { id: guild.members.me.id, allow: [PermissionFlagsBits.ViewChannel, PermissionFlagsBits.SendMessages, PermissionFlagsBits.Connect] },
            ...upperRoles.map((r) => ({
              id: r.id,
              allow: [PermissionFlagsBits.ViewChannel, PermissionFlagsBits.ReadMessageHistory, PermissionFlagsBits.SendMessages, PermissionFlagsBits.Connect, PermissionFlagsBits.Speak],
            })),
            ...(shadowRole
              ? [
                  {
                    id: shadowRole.id,
                    allow: [PermissionFlagsBits.ViewChannel, PermissionFlagsBits.ReadMessageHistory, PermissionFlagsBits.SendMessages, PermissionFlagsBits.Connect, PermissionFlagsBits.Speak],
                  },
                ]
              : []),
          ]
        : undefined;

      const createdCat = await guild.channels.create({
        name: catName,
        type: ChannelType.GuildCategory,
        permissionOverwrites: overwrites,
        reason: 'CIA Setup: Category',
      });
      existingChannels.set(createdCat.name, createdCat);
      console.log(`+ Created category: [${createdCat.name}]`);
    }
  }

  for (const ch of channelsToCreate) {
    const parent = [...guild.channels.cache.values()].find(
      (c) => c.type === ChannelType.GuildCategory && c.name.toLowerCase() === ch.category.toLowerCase()
    );
    const isPrivate = ch.category === 'Private';
    const overwrites = isPrivate
      ? [
          { id: guild.roles.everyone.id, deny: [PermissionFlagsBits.ViewChannel] },
          { id: guild.members.me.id, allow: [PermissionFlagsBits.ViewChannel, PermissionFlagsBits.SendMessages, PermissionFlagsBits.Connect] },
          ...upperRoles.map((r) => ({
            id: r.id,
            allow: [PermissionFlagsBits.ViewChannel, PermissionFlagsBits.ReadMessageHistory, PermissionFlagsBits.SendMessages, PermissionFlagsBits.Connect, PermissionFlagsBits.Speak],
          })),
          ...(shadowRole
            ? [
                {
                  id: shadowRole.id,
                  allow: [PermissionFlagsBits.ViewChannel, PermissionFlagsBits.ReadMessageHistory, PermissionFlagsBits.SendMessages, PermissionFlagsBits.Connect, PermissionFlagsBits.Speak],
                },
              ]
            : []),
        ]
      : undefined;

    const created = await guild.channels.create({
      name: ch.name,
      type: ch.type,
      parent: parent?.id ?? null,
      permissionOverwrites: overwrites,
      reason: 'CIA Setup: channel',
    });
    existingChannels.set(created.name, created);
    console.log(`+ Created channel: ${created.name}`);
  }

  const logCategory = [...guild.channels.cache.values()].find(
    (c) => c.type === ChannelType.GuildCategory && c.name === 'Server Log'
  );
  const logOverwrites = [
    { id: guild.roles.everyone.id, deny: [PermissionFlagsBits.ViewChannel] },
    { id: guild.members.me.id, allow: [PermissionFlagsBits.ViewChannel, PermissionFlagsBits.SendMessages] },
    ...upperRoles.map((r) => ({
      id: r.id,
      allow: [PermissionFlagsBits.ViewChannel, PermissionFlagsBits.ReadMessageHistory],
    })),
    ...(shadowRole
      ? [
          {
            id: shadowRole.id,
            allow: [
              PermissionFlagsBits.ViewChannel,
              PermissionFlagsBits.ReadMessageHistory,
              PermissionFlagsBits.SendMessages,
            ],
          },
        ]
      : []),
  ];

  for (const logName of logsToCreate) {
    const created = await guild.channels.create({
      name: logName,
      type: ChannelType.GuildText,
      parent: logCategory?.id ?? null,
      permissionOverwrites: logOverwrites,
      reason: 'CIA Setup: ProBot-style log channel',
    });
    existingChannels.set(created.name, created);
    console.log(`+ Created log channel: #${created.name}`);
  }

  if (shadowRole && !isTestWipe) {
    const hiddenTargets = guild.channels.cache.filter(
      (ch) =>
        ch.type !== ChannelType.GuildCategory &&
        (ch.name.includes('𝑺̲𝑬̲𝑪̲𝑹̲𝑻̲') || ch.parent?.name === 'Private' || ch.parent?.name === 'Server Log')
    );
    for (const ch of hiddenTargets.values()) {
      const perms =
        ch.type === ChannelType.GuildVoice
          ? { ViewChannel: true, Connect: true, Speak: true }
          : { ViewChannel: true, ReadMessageHistory: true, SendMessages: true };
      await ch.permissionOverwrites.edit(shadowRole, perms, { reason: 'Grant Shadow Access view/write/join only' });
      console.log(`~ Granted Shadow Access on: ${ch.name}`);
    }
  }

  // Post interactive panels on fresh test server
  if (isTestWipe) {
    const rulesCh = existingChannels.get('rules');
    const rolesCh = existingChannels.get('roles');
    const supportCh = existingChannels.get('support');
    const controlCh = existingChannels.get('control');

    if (rulesCh?.isTextBased()) await rulesCh.send(buildRulesPanelPayload());
    if (rolesCh?.isTextBased()) {
      await rolesCh.send(buildColorsPanelPayload());
      await rolesCh.send(buildRolesPanelPayload());
    }
    if (supportCh?.isTextBased()) await supportCh.send(buildTicketPanelPayload());
    if (controlCh?.isTextBased()) await controlCh.send(buildVoicePanelPayload());
    console.log('[setup] Posted all interactive panels in #rules, #roles, #support, #control');
  }

  console.log('[setup] Done!');
}
