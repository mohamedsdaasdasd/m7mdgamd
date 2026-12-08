import { PermissionFlagsBits } from 'discord.js';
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
      console.log(`~ Renamed channel: ${item.from} -> ${item.to}`);
    }
  }

  // 2. Fix Role Hierarchy: place Staff (Overseer..Verifier), Shadow Access, Crimson, and 12 Colors ABOVE Members
  const membersRole = rolesByName.get('Members');
  const meHighest = guild.members.me.roles.highest.position;
  if (membersRole) {
    const orderedAboveMembers = [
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
    ]
      .map((name) => rolesByName.get(name))
      .filter((r) => r && r.position < meHighest);

    let pos = Math.max(membersRole.position + orderedAboveMembers.length, meHighest - 1);
    const updates = [];
    for (const r of orderedAboveMembers) {
      if (pos <= membersRole.position) pos = membersRole.position + 1;
      updates.push({ role: r.id, position: pos });
      pos -= 1;
    }

    // Use setPositions safely
    if (updates.length > 0) {
      try {
        await guild.roles.setPositions(updates);
        console.log(`~ Repositioned ${updates.length} roles above Members`);
      } catch (err) {
        console.warn(`! Role reposition note: ${err.message}`);
      }
    }
  }

  // 3. Update #rules with the new Arabic Rules + Channel Guide
  const rulesCh = guild.channels.cache.find((c) => c.isTextBased() && c.name === 'rules');
  if (rulesCh) {
    const fetched = await rulesCh.messages.fetch({ limit: 50 }).catch(() => null);
    if (fetched && fetched.size > 0) {
      await rulesCh.bulkDelete(fetched, true).catch(async () => {
        for (const msg of fetched.values()) {
          await msg.delete().catch(() => {});
        }
      });
    }
    await rulesCh.send(buildRulesPanelPayload());
    console.log('~ Updated #rules with new Arabic Rules & Channel Guide');
  }

  // 4. Set clean Server Description if empty
  if (!guild.description) {
    await guild
      .edit({
        description: 'مجتمع CIA — أصدقاء، ألعاب، سهرات، وفعاليات يومية بأجواء منظمة وممتعة.',
        reason: 'CIA Polish: set server description',
      })
      .then(() => console.log('~ Set server description'))
      .catch((err) => console.warn(`! Description note: ${err.message}`));
  }

  console.log('[polish] Done!');
}
