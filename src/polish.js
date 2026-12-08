import { ChannelType, PermissionFlagsBits } from 'discord.js';
import { COLOR_ROLES } from './modules/selfRoles.js';
import { buildRulesPanelPayload } from './commands/rules.js';

const RENAME_CHANNELS = [
  { from: 'redacted', to: 'randoms' },
  { from: 'The White House', to: 'War Room' },
  { from: 'SOS', to: 'Command Lounge' },
  { from: 'ᴠɪᴘ・𝜗ৎ', to: 'Safe House' },
  { from: 'Ministry of War', to: 'Black Vault' },
  { from: '𝗣𝗿𝗼𝗠𝘂𝘁𝗲𝗗𝗲𝗮𝗳𝗲𝗻', to: 'admin-log' },
];

const DOD_NEW_VOICE_CHANNELS = ['Briefing Room', 'Operations', 'Eclipse', 'Sinister'];

export async function runPolish(guild) {
  await guild.channels.fetch();
  await guild.roles.fetch();

  const rolesByName = new Map(guild.roles.cache.map((r) => [r.name, r]));
  const channelsByName = new Map(guild.channels.cache.map((c) => [c.name, c]));

  // 1. Rename channels cleanly (zero deletions)
  for (const item of RENAME_CHANNELS) {
    const ch = channelsByName.get(item.from);
    if (ch && !channelsByName.has(item.to)) {
      await ch.setName(item.to, 'CIA Polish: clean channel names');
      channelsByName.delete(item.from);
      channelsByName.set(item.to, ch);
      console.log(`~ Renamed channel: ${item.from} -> ${item.to}`);
    }
  }

  // 2. Add voice rooms to "department of defense" if missing
  const dodCat = [...guild.channels.cache.values()].find(
    (c) => c.type === ChannelType.GuildCategory && c.name.toLowerCase() === 'department of defense'
  );
  const mutedRole = rolesByName.get('Muted');
  const voiceCtrlRole = rolesByName.get('Voice Control');
  if (dodCat) {
    for (const vName of DOD_NEW_VOICE_CHANNELS) {
      if (channelsByName.has(vName)) continue;
      const overwrites = [
        {
          id: guild.roles.everyone.id,
          allow: [PermissionFlagsBits.ViewChannel, PermissionFlagsBits.Connect, PermissionFlagsBits.Speak],
        },
        ...(mutedRole
          ? [{ id: mutedRole.id, deny: [PermissionFlagsBits.Connect, PermissionFlagsBits.Speak] }]
          : []),
        ...(voiceCtrlRole
          ? [
              {
                id: voiceCtrlRole.id,
                allow: [
                  PermissionFlagsBits.MuteMembers,
                  PermissionFlagsBits.DeafenMembers,
                  PermissionFlagsBits.MoveMembers,
                ],
              },
            ]
          : []),
      ];
      const created = await guild.channels.create({
        name: vName,
        type: ChannelType.GuildVoice,
        parent: dodCat.id,
        permissionOverwrites: overwrites,
        reason: 'CIA Polish: add voice channels to department of defense',
      });
      channelsByName.set(created.name, created);
      console.log(`+ Created voice channel in [department of defense]: ${created.name}`);
    }
  }

  // 3. Position Staff (Overseer..Verifier), Shadow Access, Crimson, and 12 Colors BELOW Emperor & ABOVE Members
  const emperorRole = rolesByName.get('Emperor');
  const orderedBelowEmperor = [
    'Overseer',
    'Director',
    'Station Chief',
    'Handler',
    'Special',
    'Moderator',
    'Voice Control',
    'Verifier',
    'Shadow Access',
    'Crimson',
    ...COLOR_ROLES.map((c) => c.name),
    'Pic',
    'gif',
  ];

  // Move from bottom up right below Emperor (or above Members)
  if (emperorRole) {
    let moved = 0;
    for (const name of [...orderedBelowEmperor].reverse()) {
      const role = rolesByName.get(name);
      if (!role || !role.editable) continue;
      await guild.roles.fetch();
      const freshEmperor = guild.roles.cache.get(emperorRole.id);
      const targetPos = Math.max(1, freshEmperor.position - 1);
      if (role.position !== targetPos) {
        await role.setPosition(targetPos, { reason: 'CIA Polish: place staff & colors below Emperor' }).catch((err) => {
          console.warn(`! Could not move ${name}: ${err.message}`);
        });
        moved += 1;
      }
    }
    console.log(`~ Repositioned ${moved} roles cleanly below Emperor`);
  }

  // 4. Deny ProBot ✨ on all categories & channels (takes full effect once Administrator is unchecked on ProBot role)
  const probotRole = [...rolesByName.values()].find((r) => r.name.includes('ProBot'));
  if (probotRole) {
    let blocked = 0;
    for (const ch of guild.channels.cache.values()) {
      await ch.permissionOverwrites
        .edit(probotRole, { ViewChannel: false, SendMessages: false }, { reason: 'CIA Polish: disable ProBot in channels' })
        .then(() => {
          blocked += 1;
        })
        .catch(() => {});
    }
    console.log(`~ Denied ProBot ✨ across ${blocked} channels/categories`);
  }

  // 5. Refresh #rules if not already posted by us
  const rulesCh = guild.channels.cache.find((c) => c.isTextBased() && c.name === 'rules');
  if (rulesCh) {
    const recent = await rulesCh.messages.fetch({ limit: 5 }).catch(() => null);
    const hasOurRules = recent?.some((m) => m.author.id === guild.client.user.id);
    if (!hasOurRules) {
      await rulesCh.send(buildRulesPanelPayload());
      console.log('~ Posted #rules');
    }
  }

  console.log('[polish] Done!');
}
