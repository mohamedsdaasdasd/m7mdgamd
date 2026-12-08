import { AutoModerationActionType, AutoModerationRuleEventType, AutoModerationRuleTriggerType, ChannelType, PermissionFlagsBits } from 'discord.js';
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

// Only truly missing channels when applying to the existing CIA server
const MISSING_CHANNELS_CIA = [
  { name: 'roles', category: '──── ୨୧ ────', type: ChannelType.GuildText },
];

const LOG_CHANNELS = ['message-log', 'voice-log', 'member-log', 'mod-log', 'server-log', 'ticket-log'];
const UPPER_ROLE_NAMES = ['Emperor', 'KinGs'];

// Bleed-inspired read-only info channels (members view, cannot send messages)
const READ_ONLY_CHANNEL_NAMES = new Set(['rules', 'news', 'boost', 'roles', 'control', 'level']);
// Public chat channels where Muted role is explicitly denied send/react/speak
const PUBLIC_CHAT_CHANNEL_NAMES = new Set(['talking', 'commanding', 'fishing', 'redacted', 'randoms', 'support', 'forum-discussion']);

const BOOSTER_PERMS = [
  PermissionFlagsBits.CreateInstantInvite,
  PermissionFlagsBits.ChangeNickname,
  PermissionFlagsBits.EmbedLinks,
  PermissionFlagsBits.AttachFiles,
  PermissionFlagsBits.UseExternalEmojis,
  PermissionFlagsBits.UseExternalStickers,
  PermissionFlagsBits.AddReactions,
  PermissionFlagsBits.SendVoiceMessages,
  PermissionFlagsBits.UseSoundboard,
];

const KINGS_PERMS = [
  PermissionFlagsBits.ManageGuild,
  PermissionFlagsBits.ManageChannels,
  PermissionFlagsBits.ManageMessages,
  PermissionFlagsBits.ManageThreads,
  PermissionFlagsBits.KickMembers,
  PermissionFlagsBits.BanMembers,
  PermissionFlagsBits.ModerateMembers,
  PermissionFlagsBits.MuteMembers,
  PermissionFlagsBits.DeafenMembers,
  PermissionFlagsBits.MoveMembers,
  PermissionFlagsBits.ViewAuditLog,
];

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

async function ensureAutoModRules(guild, modLogChannel, { apply = false } = {}) {
  const existing = await guild.autoModerationRules.fetch().catch(() => new Map());
  const existingNames = new Set([...existing.values()].map((r) => r.name));

  const desiredRules = [
    {
      name: 'CIA: Block Suspected Spam',
      eventType: AutoModerationRuleEventType.MessageSend,
      triggerType: AutoModerationRuleTriggerType.Spam,
      actions: [
        { type: AutoModerationActionType.BlockMessage },
        ...(modLogChannel ? [{ type: AutoModerationActionType.SendAlertMessage, metadata: { channel: modLogChannel.id } }] : []),
      ],
    },
    {
      name: 'CIA: Block Discord Invites',
      eventType: AutoModerationRuleEventType.MessageSend,
      triggerType: AutoModerationRuleTriggerType.Keyword,
      triggerMetadata: {
        regexPatterns: ['https?://(www\\.)?(discord\\.gg|discord\\.com/invite)/[A-Za-z0-9-]+', 'discord\\.gg/[A-Za-z0-9-]+'],
      },
      actions: [
        { type: AutoModerationActionType.BlockMessage },
        ...(modLogChannel ? [{ type: AutoModerationActionType.SendAlertMessage, metadata: { channel: modLogChannel.id } }] : []),
      ],
    },
    {
      name: 'CIA: Block Mention Spam (20+)',
      eventType: AutoModerationRuleEventType.MessageSend,
      triggerType: AutoModerationRuleTriggerType.MentionSpam,
      triggerMetadata: { mentionTotalLimit: 20, mentionRaidProtectionEnabled: true },
      actions: [
        { type: AutoModerationActionType.BlockMessage },
        { type: AutoModerationActionType.Timeout, metadata: { durationSeconds: 600 } },
        ...(modLogChannel ? [{ type: AutoModerationActionType.SendAlertMessage, metadata: { channel: modLogChannel.id } }] : []),
      ],
    },
  ];

  const toCreate = desiredRules.filter((r) => !existingNames.has(r.name));
  console.log(`[setup] AutoMod rules to create (${toCreate.length}): ${toCreate.map((r) => r.name).join(', ') || 'None'}`);

  if (!apply) return;
  for (const rule of toCreate) {
    await guild.autoModerationRules
      .create({ ...rule, enabled: true, reason: 'CIA Setup: bleed-inspired AutoMod' })
      .then(() => console.log(`+ Created AutoMod rule: ${rule.name}`))
      .catch((err) => console.warn(`! AutoMod rule "${rule.name}" skipped: ${err.message}`));
  }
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
          { name: 'KinGs', color: '#EF4444', permissions: KINGS_PERMS, hoist: true, reason: 'Protection & Upper Staff' },
          { name: 'Close Friends', color: '#38BDF8', permissions: [], hoist: true, reason: 'Friends' },
          { name: 'Crimson', color: '#EC4899', permissions: BOOSTER_PERMS, hoist: false, reason: 'Boost Nitro' },
          { name: 'Muted', color: null, permissions: [], hoist: false, reason: 'Punishment role (0 perms, channel overwrites)' },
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

  const readOnlyTargets = [...guild.channels.cache.values()].filter(
    (ch) => ch.isTextBased() && READ_ONLY_CHANNEL_NAMES.has(ch.name)
  );
  const publicChatTargets = [...guild.channels.cache.values()].filter(
    (ch) => ch.type !== ChannelType.GuildCategory && PUBLIC_CHAT_CHANNEL_NAMES.has(ch.name)
  );
  const hiddenTargets = [...guild.channels.cache.values()].filter(
    (ch) =>
      ch.type !== ChannelType.GuildCategory &&
      (ch.name.includes('𝑺̲𝑬̲𝑪̲𝑹̲𝑻̲') || ch.parent?.name === 'Private' || ch.parent?.name === 'Server Log')
  );

  console.log('');
  console.log(`[setup] Guild: ${guild.name} (${guild.id})`);
  console.log(`[setup] Mode: ${apply ? 'APPLY (LIVE CHANGES)' : 'DRY-RUN (NO CHANGES)'}`);
  console.log(`[setup] Roles to create (${rolesToCreate.length}): ${rolesToCreate.map((r) => r.name).join(', ') || 'None'}`);
  console.log(`[setup] Missing channels to create (${channelsToCreate.length}): ${channelsToCreate.map((c) => c.name).join(', ') || 'None'}`);
  console.log(`[setup] Log channels to create (${logsToCreate.length}): ${logsToCreate.join(', ') || 'None'}`);
  console.log(`[setup] Read-only channel overwrites (${readOnlyTargets.length}): ${readOnlyTargets.map((c) => c.name).join(', ') || 'None'}`);
  console.log(`[setup] Muted deny overwrites (${publicChatTargets.length}): ${publicChatTargets.map((c) => c.name).join(', ') || 'None'}`);
  console.log(`[setup] Hidden channels for Shadow Access (${hiddenTargets.length}): ${hiddenTargets.map((c) => c.name).join(', ') || 'None'}`);

  await ensureAutoModRules(guild, existingChannels.get('mod-log'), { apply: false });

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

  // Align KinGs, Crimson, and Muted base permissions on existing server (without overwriting Emperor)
  if (!isTestWipe) {
    const kingsRole = existingRoles.get('KinGs');
    if (kingsRole?.editable) {
      await kingsRole.setPermissions(KINGS_PERMS, 'CIA Setup: align KinGs upper staff perms');
      console.log('~ Updated permissions on role: KinGs');
    }
    const crimsonRole = existingRoles.get('Crimson');
    if (crimsonRole?.editable) {
      await crimsonRole.setPermissions(BOOSTER_PERMS, 'CIA Setup: align Crimson booster perks');
      console.log('~ Updated permissions on role: Crimson');
    }
    const mutedRole = existingRoles.get('Muted');
    if (mutedRole?.editable) {
      await mutedRole.setPermissions([], 'CIA Setup: Muted = 0 base permissions (channel overwrites)');
      console.log('~ Cleared base permissions on role: Muted');
    }
  }

  const upperRoles = UPPER_ROLE_NAMES.map((n) => existingRoles.get(n)).filter(Boolean);
  const shadowRole = existingRoles.get('Shadow Access');
  const mutedRole = existingRoles.get('Muted');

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
    // Prefer category that already contains #rules if creating #roles on CIA
    let parent = [...guild.channels.cache.values()].find(
      (c) => c.type === ChannelType.GuildCategory && c.name.toLowerCase() === ch.category.toLowerCase()
    );
    if (!isTestWipe && ch.name === 'roles') {
      const rulesCh = existingChannels.get('rules');
      if (rulesCh?.parent) parent = rulesCh.parent;
    }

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

  // Apply bleed-inspired read-only overwrites on info channels
  for (const ch of existingChannels.values()) {
    if (ch.isTextBased() && READ_ONLY_CHANNEL_NAMES.has(ch.name)) {
      await ch.permissionOverwrites.edit(
        guild.roles.everyone,
        { ViewChannel: true, ReadMessageHistory: true, SendMessages: false, CreatePublicThreads: false },
        { reason: 'CIA Setup: read-only info channel' }
      );
      console.log(`~ Set read-only overwrites on: #${ch.name}`);
    }
    if (mutedRole && ch.type !== ChannelType.GuildCategory && PUBLIC_CHAT_CHANNEL_NAMES.has(ch.name)) {
      await ch.permissionOverwrites.edit(
        mutedRole,
        { SendMessages: false, AddReactions: false, CreatePublicThreads: false, CreatePrivateThreads: false, SendMessagesInThreads: false },
        { reason: 'CIA Setup: Muted role deny in public channels' }
      );
      console.log(`~ Set Muted deny overwrites on: #${ch.name}`);
    }
  }

  if (shadowRole) {
    for (const ch of existingChannels.values()) {
      const isHidden =
        ch.type !== ChannelType.GuildCategory &&
        (ch.name.includes('𝑺̲𝑬̲𝑪̲𝑹̲𝑻̲') || ch.parent?.name === 'Private' || ch.parent?.name === 'Server Log');
      if (!isHidden) continue;

      const perms =
        ch.type === ChannelType.GuildVoice
          ? { ViewChannel: true, Connect: true, Speak: true }
          : { ViewChannel: true, ReadMessageHistory: true, SendMessages: true };
      await ch.permissionOverwrites.edit(shadowRole, perms, { reason: 'Grant Shadow Access view/write/join only' });
      console.log(`~ Granted Shadow Access on: ${ch.name}`);
    }
  }

  await ensureAutoModRules(guild, existingChannels.get('mod-log'), { apply: true });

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
