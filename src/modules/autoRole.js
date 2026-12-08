import { EmbedBuilder, Events } from 'discord.js';
import { config } from '../config.js';

const DEFAULT_AUTO_ROLE_NAMES = ['Members', 'Giveaway Ping', 'Streak Ping', 'Revive Ping'];
const WELCOME_CHANNEL_ID = '1053060601603174470'; // #talking

/**
 * Assigns base role (Members) + Ping roles automatically when a human member joins,
 * and sends a clean Arabic welcome embed in #talking.
 */
export function setupAutoRole(client) {
  client.on(Events.GuildMemberAdd, async (member) => {
    if (member.user.bot) return;

    try {
      let targetRoles = [];
      if (config.autoRoleIds && config.autoRoleIds.length > 0) {
        targetRoles = config.autoRoleIds
          .map((id) => member.guild.roles.cache.get(id))
          .filter(Boolean);
      } else {
        const nameSet = new Set(DEFAULT_AUTO_ROLE_NAMES);
        targetRoles = [...member.guild.roles.cache.values()].filter((r) => nameSet.has(r.name));
      }

      const validRoles = targetRoles.filter((role) => !role.managed && role.editable);
      if (validRoles.length > 0) {
        await member.roles.add(validRoles, 'CIA Architect Auto-Role on Join');
      }
    } catch (error) {
      console.error(`[autoRole] failed for ${member.user.tag}:`, error.message);
    }

    try {
      const welcomeChannel =
        member.guild.channels.cache.find((ch) => ch.isTextBased() && ch.name === 'welcome') ??
        member.guild.channels.cache.get(WELCOME_CHANNEL_ID) ??
        member.guild.channels.cache.find((ch) => ch.isTextBased() && ch.name === 'talking');
      if (!welcomeChannel?.isTextBased()) return;

      const rulesChannel = member.guild.channels.cache.find((ch) => ch.isTextBased() && ch.name === 'rules');
      const rolesChannel = member.guild.channels.cache.find((ch) => ch.isTextBased() && ch.name === 'roles');
      const rulesRef = rulesChannel ? `<#${rulesChannel.id}>` : '`#rules`';
      const rolesRef = rolesChannel ? `<#${rolesChannel.id}>` : '`#roles`';

      const embed = new EmbedBuilder()
        .setTitle('أهلاً بك في CIA')
        .setDescription(
          `منوّر السيرفر ${member}!\n• اقرأ القوانين ودليل الرومات في ${rulesRef}\n• اختار لونك ورولزك من ${rolesRef}\n• أنت العضو رقم **${member.guild.memberCount}** في السيرفر.`
        )
        .setThumbnail(member.user.displayAvatarURL())
        .setColor(0x2563eb)
        .setTimestamp();

      await welcomeChannel.send({ content: `${member}`, embeds: [embed] });
    } catch (error) {
      console.error(`[welcome] failed for ${member.user.tag}:`, error.message);
    }
  });
}
