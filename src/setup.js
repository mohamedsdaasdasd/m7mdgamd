import {
  AutoModerationActionType,
  AutoModerationRuleEventType,
  AutoModerationRuleTriggerType,
  ChannelType,
  GuildOnboardingMode,
  GuildOnboardingPromptType,
  PermissionFlagsBits,
} from 'discord.js';
import {
  AGE_ROLES,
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
  { name: 'welcome', category: 'Information', type: ChannelType.GuildText },
  { name: 'rules', category: 'Information', type: ChannelType.GuildText },
  { name: 'news', category: 'Information', type: ChannelType.GuildText },
  { name: 'boost', category: 'Information', type: ChannelType.GuildText },
  { name: 'roles', category: 'Information', type: ChannelType.GuildText },

  { name: 'talking', category: 'chatter', type: ChannelType.GuildText },
  { name: 'commanding', category: 'chatter', type: ChannelType.GuildText },
  { name: 'randoms', category: 'chatter', type: ChannelType.GuildText },
  { name: 'art', category: 'chatter', type: ChannelType.GuildText },
  { name: 'streaks', category: 'chatter', type: ChannelType.GuildText },
  { name: 'suggest', category: 'chatter', type: ChannelType.GuildText },

  { name: 'Creator Channel', category: '# - Voice', type: ChannelType.GuildVoice },
  { name: 'control', category: '# - Voice', type: ChannelType.GuildText },
  { name: 'Eclipse', category: '# - Voice', type: ChannelType.GuildVoice },
  { name: 'Sinister', category: '# - Voice', type: ChannelType.GuildVoice },
  { name: 'AFK', category: '# - Voice', type: ChannelType.GuildVoice },

  { name: 'support', category: 'help', type: ChannelType.GuildText },
];

const PRIVATE_CHANNELS = [
  { name: 'secret-chat', category: 'Private', type: ChannelType.GuildText },
  { name: 'War Room', category: 'Private', type: ChannelType.GuildVoice },
  { name: 'Command Lounge', category: 'Private', type: ChannelType.GuildVoice },
  { name: 'Safe House', category: 'Private', type: ChannelType.GuildVoice },
  { name: 'Black Vault', category: 'Private', type: ChannelType.GuildVoice },
];

// Only truly missing channels when applying to the existing CIA server
const MISSING_CHANNELS_CIA = [
  { name: 'welcome', category: '──── ୨୧ ────', type: ChannelType.GuildText },
  { name: 'roles', category: '──── ୨୧ ────', type: ChannelType.GuildText },
];

const LOG_CHANNELS = ['message-log', 'voice-log', 'member-log', 'mod-log', 'server-log', 'ticket-log', 'automod'];
// Map existing ProBot log channels on CIA to clean names (no deletion!)
const PROBOT_LOG_RENAME_MAP = [
  { match: '𝒑𝒓𝒐𝒅𝒆𝒍𝒆𝒕𝒆', target: 'message-log' },
  { match: '𝗣𝗿𝗼𝗝𝗼𝗶𝗻-𝗗𝗶𝘀𝗰𝗼𝗻𝗻𝗰𝗲𝘁-𝗩𝗼𝗶𝗰𝗲', target: 'voice-log' },
  { match: '𝒑𝒓𝒐𝗝𝗼𝗶𝗻-𝒍𝒆𝗳𝒕', target: 'member-log' },
  { match: 'ᴘʀᴏʙᴀɴ-ᴜɴʙᴀɴ', target: 'mod-log' },
  { match: '𝗣𝗿𝗼𝗨𝗽𝗱𝗮𝘁𝗲𝗥𝗼𝗹𝗲', target: 'server-log' },
  { match: '𝗣𝗿𝗼𝗗𝗲𝗹𝗲𝘁𝗲𝗥𝗼𝗹𝗲', target: 'ticket-log' },
  { match: '𝒑𝒓𝒐logs', target: 'automod' },
];
// Upper/staff roles ONLY (Emperor & KinGs are completely untouched/excluded)
const UPPER_ROLE_NAMES = ['Overseer', 'Director', 'Station Chief', 'Handler', 'Special', 'Moderator'];

// Bleed-inspired read-only info channels (members view, cannot send messages or threads)
const READ_ONLY_CHANNEL_NAMES = new Set(['welcome', 'rules', 'news', 'boost', 'roles', 'control', 'level', 'support']);
// Public chat channels where @everyone chats, Pic/gif/Crimson get media, Muted is denied, Staff moderates
const PUBLIC_CHAT_CHANNEL_NAMES = new Set([
  'talking',
  'commanding',
  'redacted',
  'randoms',
  'art',
  'streaks',
  'suggest',
  'forum-discussion',
]);

// Exact base permissions for @everyone (bleed baseline + Activities)
const EVERYONE_BASE_PERMS = [
  PermissionFlagsBits.CreateInstantInvite,
  PermissionFlagsBits.AddReactions,
  PermissionFlagsBits.Stream,
  PermissionFlagsBits.ViewChannel,
  PermissionFlagsBits.SendMessages,
  PermissionFlagsBits.ReadMessageHistory,
  PermissionFlagsBits.UseExternalEmojis,
  PermissionFlagsBits.Connect,
  PermissionFlagsBits.Speak,
  PermissionFlagsBits.UseVAD,
  PermissionFlagsBits.ChangeNickname,
  PermissionFlagsBits.UseApplicationCommands,
  PermissionFlagsBits.RequestToSpeak,
  PermissionFlagsBits.UseExternalStickers,
  PermissionFlagsBits.UseExternalSounds,
  PermissionFlagsBits.SendVoiceMessages,
  PermissionFlagsBits.UseEmbeddedActivities,
];

const BOOSTER_PERMS = [
  ...EVERYONE_BASE_PERMS,
  PermissionFlagsBits.EmbedLinks,
  PermissionFlagsBits.AttachFiles,
  PermissionFlagsBits.CreatePublicThreads,
  PermissionFlagsBits.CreatePrivateThreads,
  PermissionFlagsBits.SendMessagesInThreads,
  PermissionFlagsBits.UseSoundboard,
];

// Full bleed-style permission sets (without unchecked Admin sprawl)
const STATION_CHIEF_PERMS = [
  ...BOOSTER_PERMS,
  PermissionFlagsBits.ManageGuild,
  PermissionFlagsBits.ManageChannels,
  PermissionFlagsBits.ManageRoles,
  PermissionFlagsBits.ManageWebhooks,
  PermissionFlagsBits.ManageMessages,
  PermissionFlagsBits.ManageThreads,
  PermissionFlagsBits.ManageEvents,
  PermissionFlagsBits.CreateEvents,
  PermissionFlagsBits.ManageGuildExpressions,
  PermissionFlagsBits.CreateGuildExpressions,
  PermissionFlagsBits.ManageNicknames,
  PermissionFlagsBits.KickMembers,
  PermissionFlagsBits.BanMembers,
  PermissionFlagsBits.ModerateMembers,
  PermissionFlagsBits.MuteMembers,
  PermissionFlagsBits.DeafenMembers,
  PermissionFlagsBits.MoveMembers,
  PermissionFlagsBits.PrioritySpeaker,
  PermissionFlagsBits.PinMessages,
  PermissionFlagsBits.BypassSlowmode,
  PermissionFlagsBits.ViewAuditLog,
  PermissionFlagsBits.ViewGuildInsights,
  PermissionFlagsBits.MentionEveryone,
  PermissionFlagsBits.SendPolls,
];

const HANDLER_PERMS = [
  ...BOOSTER_PERMS,
  PermissionFlagsBits.KickMembers,
  PermissionFlagsBits.BanMembers,
  PermissionFlagsBits.ModerateMembers,
  PermissionFlagsBits.ManageMessages,
  PermissionFlagsBits.ManageThreads,
  PermissionFlagsBits.ManageNicknames,
  PermissionFlagsBits.MuteMembers,
  PermissionFlagsBits.DeafenMembers,
  PermissionFlagsBits.MoveMembers,
  PermissionFlagsBits.PrioritySpeaker,
  PermissionFlagsBits.ManageEvents,
  PermissionFlagsBits.CreateEvents,
  PermissionFlagsBits.ManageGuildExpressions,
  PermissionFlagsBits.CreateGuildExpressions,
  PermissionFlagsBits.PinMessages,
  PermissionFlagsBits.BypassSlowmode,
  PermissionFlagsBits.ViewAuditLog,
  PermissionFlagsBits.ViewGuildInsights,
  PermissionFlagsBits.SendPolls,
];

const SPECIAL_PERMS = [
  ...BOOSTER_PERMS,
  PermissionFlagsBits.KickMembers,
  PermissionFlagsBits.ModerateMembers,
  PermissionFlagsBits.ManageMessages,
  PermissionFlagsBits.ManageThreads,
  PermissionFlagsBits.ManageNicknames,
  PermissionFlagsBits.MuteMembers,
  PermissionFlagsBits.DeafenMembers,
  PermissionFlagsBits.MoveMembers,
  PermissionFlagsBits.PrioritySpeaker,
  PermissionFlagsBits.PinMessages,
  PermissionFlagsBits.BypassSlowmode,
  PermissionFlagsBits.ViewAuditLog,
  PermissionFlagsBits.SendPolls,
];

const MODERATOR_PERMS = [
  ...BOOSTER_PERMS,
  PermissionFlagsBits.ModerateMembers,
  PermissionFlagsBits.ManageMessages,
  PermissionFlagsBits.ManageThreads,
  PermissionFlagsBits.ManageNicknames,
  PermissionFlagsBits.MuteMembers,
  PermissionFlagsBits.DeafenMembers,
  PermissionFlagsBits.MoveMembers,
  PermissionFlagsBits.PinMessages,
  PermissionFlagsBits.BypassSlowmode,
  PermissionFlagsBits.ViewAuditLog,
];

const VOICE_CONTROL_PERMS = [
  PermissionFlagsBits.Stream,
  PermissionFlagsBits.Speak,
  PermissionFlagsBits.MuteMembers,
  PermissionFlagsBits.DeafenMembers,
  PermissionFlagsBits.MoveMembers,
  PermissionFlagsBits.UseVAD,
  PermissionFlagsBits.UseSoundboard,
  PermissionFlagsBits.UseExternalSounds,
];

const VERIFIER_PERMS = [
  PermissionFlagsBits.ManageNicknames,
  PermissionFlagsBits.ViewChannel,
  PermissionFlagsBits.SendMessages,
  PermissionFlagsBits.ReadMessageHistory,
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
    { name: 'Overseer', color: null, permissions: [PermissionFlagsBits.Administrator], hoist: true, reason: 'Supreme Staff (Admin)' },
    { name: 'Director', color: null, permissions: [PermissionFlagsBits.Administrator], hoist: true, reason: 'Deputy Staff (Admin)' },
    { name: 'Station Chief', color: null, permissions: STATION_CHIEF_PERMS, hoist: true, reason: 'Senior Management (like bleed)' },
    { name: 'Handler', color: null, permissions: HANDLER_PERMS, hoist: true, reason: 'Head Moderator (like bleed Eternals)' },
    { name: 'Special', color: null, permissions: SPECIAL_PERMS, hoist: true, reason: 'Trusted Staff (like bleed Primals, no Admin)' },
    { name: 'Moderator', color: null, permissions: MODERATOR_PERMS, hoist: true, reason: 'Moderator (like bleed Mortals)' },
    { name: 'Voice Control', color: null, permissions: VOICE_CONTROL_PERMS, hoist: true, reason: 'Voice Management only (like bleed)' },
    { name: 'Verifier', color: null, permissions: VERIFIER_PERMS, hoist: true, reason: 'Member Verification (like bleed)' },
    { name: 'Pic', color: null, permissions: [PermissionFlagsBits.AttachFiles], hoist: false, reason: 'Attach Files permission' },
    { name: 'gif', color: null, permissions: [PermissionFlagsBits.EmbedLinks], hoist: false, reason: 'Embed Links permission' },
    ...(isTestWipe
      ? [
          { name: 'Close Friends', color: '#38BDF8', permissions: [], hoist: true, reason: 'Friends' },
          { name: 'Crimson', color: '#EC4899', permissions: BOOSTER_PERMS, hoist: false, reason: 'Boost Nitro' },
          { name: 'Muted', color: null, permissions: [], hoist: false, reason: 'Punishment role (0 perms, channel overwrites)' },
        ]
      : []),
    { name: 'Shadow Access', color: '#475569', permissions: [], hoist: false, reason: 'إظهار الرومات المخفية بدون تعديل' },
    ...COLOR_ROLES.map((c) => ({ name: c.name, color: c.hex, permissions: [], hoist: false, reason: 'Color Role' })),
    ...AGE_ROLES.map((a) => ({ name: a.name, color: null, permissions: [], hoist: false, reason: 'Age Role' })),
    ...PING_ROLES.map((r) => ({ name: r.name, color: null, permissions: [], hoist: false, reason: 'Ping Role' })),
    ...GAME_ROLES.map((g) => ({ name: g.name, color: null, permissions: [], hoist: false, reason: 'Game Role' })),
    ...(isTestWipe ? [{ name: 'Members', color: null, permissions: [], hoist: false, reason: 'Base Member Role' }] : []),
  ];

  const rolesToCreate = desiredRoles.filter((r) => !existingRoles.has(r.name));
  const channelsSource = isTestWipe ? [...BASE_CHANNELS, ...PRIVATE_CHANNELS] : MISSING_CHANNELS_CIA;
  const channelsToCreate = channelsSource.filter((c) => !existingChannels.has(c.name));
  const logsToRename = !isTestWipe
    ? PROBOT_LOG_RENAME_MAP.filter((m) => existingChannels.has(m.match) && !existingChannels.has(m.target))
    : [];
  const plannedTargetNames = new Set(logsToRename.map((m) => m.target));
  const logsToCreate = LOG_CHANNELS.filter((name) => !existingChannels.has(name) && !plannedTargetNames.has(name));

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
  console.log(
    `[setup] ProBot logs to rename (${logsToRename.length}): ${logsToRename.map((m) => `${m.match} -> ${m.target}`).join(', ') || 'None'}`
  );
  console.log(`[setup] Log channels to create (${logsToCreate.length}): ${logsToCreate.join(', ') || 'None'}`);
  console.log(`[setup] Read-only channel overwrites (${readOnlyTargets.length}): ${readOnlyTargets.map((c) => c.name).join(', ') || 'None'}`);
  console.log(`[setup] Muted deny overwrites (${publicChatTargets.length}): ${publicChatTargets.map((c) => c.name).join(', ') || 'None'}`);
  console.log(`[setup] Hidden channels for Shadow Access (${hiddenTargets.length}): ${hiddenTargets.map((c) => c.name).join(', ') || 'None'}`);

  await ensureAutoModRules(guild, existingChannels.get('automod') ?? existingChannels.get('mod-log'), { apply: false });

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

  // Align @everyone to bleed's 16 base permissions
  await guild.roles.everyone.setPermissions(EVERYONE_BASE_PERMS, 'CIA Setup: bleed @everyone baseline').catch(() => {});

  // Align Crimson and Muted base permissions on existing server (Emperor & KinGs are NEVER touched)
  if (!isTestWipe) {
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
  const probotRole = [...existingRoles.values()].find((r) => r.name.includes('ProBot'));
  const logOverwrites = [
    { id: guild.roles.everyone.id, deny: [PermissionFlagsBits.ViewChannel] },
    { id: guild.members.me.id, allow: [PermissionFlagsBits.ViewChannel, PermissionFlagsBits.SendMessages] },
    ...(probotRole
      ? [{ id: probotRole.id, deny: [PermissionFlagsBits.ViewChannel, PermissionFlagsBits.SendMessages] }]
      : []),
    ...upperRoles.map((r) => ({
      id: r.id,
      allow: [PermissionFlagsBits.ViewChannel, PermissionFlagsBits.ReadMessageHistory],
      deny: [PermissionFlagsBits.SendMessages],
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

  // Rename existing ProBot log channels on CIA (never delete!) and apply clean log overwrites
  for (const m of logsToRename) {
    const ch = existingChannels.get(m.match);
    if (!ch) continue;
    await ch.setName(m.target, 'CIA Setup: repurpose ProBot log channel for CIA Architect');
    await ch.permissionOverwrites.set(logOverwrites, 'CIA Setup: bleed-style log visibility + block ProBot');
    existingChannels.delete(m.match);
    existingChannels.set(m.target, ch);
    console.log(`~ Renamed log channel: ${m.match} -> #${m.target}`);
  }

  // Ensure any remaining channels in Server Log also block ProBot
  if (logCategory && probotRole) {
    await logCategory.permissionOverwrites.edit(
      probotRole,
      { ViewChannel: false, SendMessages: false },
      { reason: 'CIA Setup: stop ProBot from managing Server Log' }
    );
  }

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

  // Apply bleed-inspired internal channel overwrites (for @everyone, Muted, Pic, gif, Crimson, Staff, Voice Control)
  const picRole = existingRoles.get('Pic');
  const gifRole = existingRoles.get('gif');
  const crimsonRole = existingRoles.get('Crimson');
  const voiceCtrlRole = existingRoles.get('Voice Control');
  const modRoles = ['Station Chief', 'Handler', 'Special', 'Moderator']
    .map((n) => existingRoles.get(n))
    .filter(Boolean);

  for (const ch of existingChannels.values()) {
    if (ch.isTextBased() && READ_ONLY_CHANNEL_NAMES.has(ch.name)) {
      await ch.permissionOverwrites.edit(
        guild.roles.everyone,
        {
          ViewChannel: true,
          ReadMessageHistory: true,
          SendMessages: false,
          AddReactions: false,
          CreatePublicThreads: false,
          CreatePrivateThreads: false,
          SendMessagesInThreads: false,
        },
        { reason: 'CIA Setup: bleed-style read-only info channel' }
      );
      if (mutedRole) {
        await ch.permissionOverwrites.edit(
          mutedRole,
          { SendMessages: false, AddReactions: false },
          { reason: 'CIA Setup: Muted deny' }
        );
      }
      for (const mr of modRoles) {
        await ch.permissionOverwrites.edit(
          mr,
          { ViewChannel: true, SendMessages: true, ManageMessages: true },
          { reason: 'CIA Setup: Staff manage read-only channel' }
        );
      }
      console.log(`~ Set bleed read-only overwrites on: #${ch.name}`);
    }

    if (ch.type !== ChannelType.GuildCategory && PUBLIC_CHAT_CHANNEL_NAMES.has(ch.name)) {
      await ch.permissionOverwrites.edit(
        guild.roles.everyone,
        { ViewChannel: true, SendMessages: true, ReadMessageHistory: true },
        { reason: 'CIA Setup: public chat baseline' }
      );
      if (picRole) {
        await ch.permissionOverwrites.edit(picRole, { AttachFiles: true }, { reason: 'CIA Setup: Pic AttachFiles' });
      }
      if (gifRole) {
        await ch.permissionOverwrites.edit(gifRole, { EmbedLinks: true }, { reason: 'CIA Setup: gif EmbedLinks' });
      }
      if (crimsonRole) {
        await ch.permissionOverwrites.edit(
          crimsonRole,
          { AttachFiles: true, EmbedLinks: true, UseExternalEmojis: true, UseExternalStickers: true },
          { reason: 'CIA Setup: Booster media perks' }
        );
      }
      if (mutedRole) {
        await ch.permissionOverwrites.edit(
          mutedRole,
          { SendMessages: false, AddReactions: false, CreatePublicThreads: false, CreatePrivateThreads: false, SendMessagesInThreads: false },
          { reason: 'CIA Setup: Muted role deny in public channels' }
        );
      }
      for (const mr of modRoles) {
        await ch.permissionOverwrites.edit(
          mr,
          { ManageMessages: true, ManageThreads: true, PinMessages: true },
          { reason: 'CIA Setup: Staff chat moderation' }
        );
      }
      console.log(`~ Set bleed chat overwrites on: #${ch.name}`);
    }

    if (ch.type === ChannelType.GuildVoice && ch.parent?.name !== 'Private') {
      const isCreator = ch.name.includes('Creator') || ch.name.includes('𝐂𝐫𝐞𝐚𝐭𝐨𝐫');
      await ch.permissionOverwrites.edit(
        guild.roles.everyone,
        {
          ViewChannel: true,
          Connect: true,
          Speak: !isCreator,
          Stream: !isCreator,
          UseEmbeddedActivities: !isCreator,
        },
        { reason: 'CIA Setup: bleed-style public/creator voice with Camera & Activities' }
      );
      if (mutedRole) {
        await ch.permissionOverwrites.edit(mutedRole, { Connect: false, Speak: false }, { reason: 'CIA Setup: Muted voice deny' });
      }
      if (voiceCtrlRole) {
        await ch.permissionOverwrites.edit(
          voiceCtrlRole,
          { MuteMembers: true, DeafenMembers: true, MoveMembers: true },
          { reason: 'CIA Setup: Voice Control in voice channel' }
        );
      }
      console.log(`~ Set bleed voice overwrites on: ${ch.name}`);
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

  await ensureAutoModRules(guild, existingChannels.get('automod') ?? existingChannels.get('mod-log'), { apply: true });

  // Configure Discord Onboarding (Games, Age, Notifications on join)
  try {
    const rulesCh = existingChannels.get('rules');
    const newsCh = existingChannels.get('news');
    if (!guild.features.includes('COMMUNITY') && rulesCh && newsCh) {
      await guild.edit({
        features: ['COMMUNITY'],
        rulesChannel: rulesCh.id,
        publicUpdatesChannel: newsCh.id,
        reason: 'CIA Setup: enable Community for Onboarding',
      });
      console.log('+ Enabled Community Server feature');
    }

    const defaultChannelNames = ['welcome', 'rules', 'news', 'roles', 'talking', 'commanding', 'randoms', 'support'];
    const defaultChannels = defaultChannelNames
      .map((name) => existingChannels.get(name)?.id)
      .filter(Boolean);

    const gameOptions = GAME_ROLES.map((g) => existingRoles.get(g.name))
      .filter(Boolean)
      .map((r) => ({ title: r.name, roles: [r.id] }));

    const ageOptions = AGE_ROLES.map((a) => ({ role: existingRoles.get(a.name), label: a.label }))
      .filter((x) => x.role)
      .map((x) => ({ title: x.label, roles: [x.role.id] }));

    const pingOptions = PING_ROLES.map((p) => ({ role: existingRoles.get(p.name), label: p.label }))
      .filter((x) => x.role)
      .map((x) => ({ title: x.label, roles: [x.role.id] }));

    const prompts = [];
    if (gameOptions.length > 0) {
      prompts.push({
        title: 'بتلعب إيه؟ (اختار ألعابك)',
        type: GuildOnboardingPromptType.MultipleChoice,
        singleSelect: false,
        required: false,
        inOnboarding: true,
        options: gameOptions,
      });
    }
    if (ageOptions.length > 0) {
      prompts.push({
        title: 'عمرك كام؟',
        type: GuildOnboardingPromptType.MultipleChoice,
        singleSelect: true,
        required: false,
        inOnboarding: true,
        options: ageOptions,
      });
    }
    if (pingOptions.length > 0) {
      prompts.push({
        title: 'تحب يوصلك إشعارات إيه؟',
        type: GuildOnboardingPromptType.MultipleChoice,
        singleSelect: false,
        required: false,
        inOnboarding: true,
        options: pingOptions,
      });
    }

    if (defaultChannels.length >= 7 && prompts.length > 0) {
      await guild.editOnboarding({
        enabled: true,
        mode: GuildOnboardingMode.OnboardingDefault,
        defaultChannels,
        prompts,
        reason: 'CIA Setup: bleed-style Onboarding questions (Games, Age, Pings)',
      });
      console.log('+ Configured Discord Onboarding (Games, Age, Pings + 7 default channels)');
    }
  } catch (err) {
    console.warn(`! Onboarding setup note: ${err.message}`);
  }

  // Post interactive panels (on fresh test server or when applying to CIA)
  const rulesCh = existingChannels.get('rules');
  const rolesCh = existingChannels.get('roles');
  const supportCh = existingChannels.get('support');
  const controlCh = existingChannels.get('control');

  if (isTestWipe) {
    if (rulesCh?.isTextBased()) await rulesCh.send(buildRulesPanelPayload());
    if (rolesCh?.isTextBased()) await rolesCh.send(buildColorsPanelPayload());
    if (supportCh?.isTextBased()) await supportCh.send(buildTicketPanelPayload());
    if (controlCh?.isTextBased()) await controlCh.send(buildVoicePanelPayload());
    console.log('[setup] Posted panels in #rules, #roles (colors only), #support, #control');
  } else {
    // On CIA: post panels only if the channel has no messages from CIA Architect yet
    const ensurePanel = async (ch, payload) => {
      if (!ch?.isTextBased()) return;
      const recent = await ch.messages.fetch({ limit: 10 }).catch(() => null);
      const alreadyPosted = recent?.some((m) => m.author.id === guild.client.user.id);
      if (!alreadyPosted) await ch.send(payload);
    };
    await ensurePanel(rolesCh, buildColorsPanelPayload());
    await ensurePanel(supportCh, buildTicketPanelPayload());
    await ensurePanel(controlCh, buildVoicePanelPayload());
    console.log('[setup] Ensured interactive panels in #roles, #support, #control (use /panel-rules for #rules)');
  }

  console.log('[setup] Done!');
}
