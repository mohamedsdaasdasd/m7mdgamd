import { EmbedBuilder, Events, AuditLogEvent } from 'discord.js';
import { config } from '../config.js';

const LOG_CHANNEL_NAMES = {
  message: 'message-log',
  voice: 'voice-log',
  member: 'member-log',
  mod: 'mod-log',
  server: 'server-log',
  ticket: 'ticket-log',
};

function findLogChannel(guild, key) {
  const envId = config.logChannels?.[key];
  if (envId) {
    const byId = guild.channels.cache.get(envId);
    if (byId?.isTextBased()) return byId;
  }
  const targetName = LOG_CHANNEL_NAMES[key];
  return guild.channels.cache.find((ch) => ch.isTextBased() && ch.name === targetName) ?? null;
}

export async function sendLog(guild, key, embed) {
  const channel = findLogChannel(guild, key);
  if (!channel) return;
  await channel.send({ embeds: [embed] }).catch((err) => {
    console.error(`[logs:${key}] failed to send:`, err.message);
  });
}

function baseEmbed(title, color) {
  return new EmbedBuilder().setTitle(title).setColor(color).setTimestamp();
}

export function setupLogs(client) {
  // 1. Message Delete & Update -> message-log
  client.on(Events.MessageDelete, async (message) => {
    if (!message.guild || message.author?.bot) return;
    const content = message.content ? message.content.slice(0, 1000) : '*(بدون نص أو مرفق فقط)*';
    const embed = baseEmbed('حذف رسالة', 0xe74c3c)
      .addFields(
        { name: 'العضو', value: message.author ? `${message.author} (\`${message.author.id}\`)` : 'غير معروف', inline: true },
        { name: 'الروم', value: `${message.channel}`, inline: true },
        { name: 'المحتوى', value: content }
      );
    await sendLog(message.guild, 'message', embed);
  });

  client.on(Events.MessageUpdate, async (oldMsg, newMsg) => {
    if (!newMsg.guild || newMsg.author?.bot) return;
    if (oldMsg.content === newMsg.content) return;
    const embed = baseEmbed('تعديل رسالة', 0xf39c12)
      .addFields(
        { name: 'العضو', value: `${newMsg.author} (\`${newMsg.author.id}\`)`, inline: true },
        { name: 'الروم', value: `${newMsg.channel}`, inline: true },
        { name: 'قبل التعديل', value: (oldMsg.content || '*(فارغ)*').slice(0, 1000) },
        { name: 'بعد التعديل', value: (newMsg.content || '*(فارغ)*').slice(0, 1000) }
      );
    await sendLog(newMsg.guild, 'message', embed);
  });

  // 2. Voice State -> voice-log
  client.on(Events.VoiceStateUpdate, async (oldState, newState) => {
    const member = newState.member ?? oldState.member;
    if (!member || member.user.bot) return;

    if (!oldState.channelId && newState.channelId) {
      const embed = baseEmbed('دخول روم صوتي', 0x2ecc71).addFields(
        { name: 'العضو', value: `${member} (\`${member.id}\`)`, inline: true },
        { name: 'الروم', value: `${newState.channel}`, inline: true }
      );
      return sendLog(member.guild, 'voice', embed);
    }

    if (oldState.channelId && !newState.channelId) {
      const embed = baseEmbed('خروج من روم صوتي', 0xe74c3c).addFields(
        { name: 'العضو', value: `${member} (\`${member.id}\`)`, inline: true },
        { name: 'الروم', value: `${oldState.channel}`, inline: true }
      );
      return sendLog(member.guild, 'voice', embed);
    }

    if (oldState.channelId && newState.channelId && oldState.channelId !== newState.channelId) {
      const embed = baseEmbed('انتقال بين رومات صوتية', 0x3498db).addFields(
        { name: 'العضو', value: `${member} (\`${member.id}\`)` },
        { name: 'من', value: `${oldState.channel}`, inline: true },
        { name: 'إلى', value: `${newState.channel}`, inline: true }
      );
      return sendLog(member.guild, 'voice', embed);
    }
  });

  // 3. Member Join / Leave / Role & Nickname Updates -> member-log
  client.on(Events.GuildMemberAdd, async (member) => {
    const embed = baseEmbed('دخول عضو جديد', 0x2ecc71)
      .setThumbnail(member.user.displayAvatarURL())
      .addFields(
        { name: 'العضو', value: `${member} (\`${member.id}\`)`, inline: true },
        { name: 'تاريخ إنشاء الحساب', value: `<t:${Math.floor(member.user.createdTimestamp / 1000)}:R>`, inline: true }
      );
    await sendLog(member.guild, 'member', embed);
  });

  client.on(Events.GuildMemberRemove, async (member) => {
    const embed = baseEmbed('خروج عضو', 0x95a5a6)
      .setThumbnail(member.user.displayAvatarURL())
      .addFields({ name: 'العضو', value: `${member.user.tag} (\`${member.id}\`)` });
    await sendLog(member.guild, 'member', embed);
  });

  client.on(Events.GuildMemberUpdate, async (oldMember, newMember) => {
    if (oldMember.nickname !== newMember.nickname) {
      const embed = baseEmbed('تغيير الاسم المستعار (Nickname)', 0x3498db).addFields(
        { name: 'العضو', value: `${newMember} (\`${newMember.id}\`)` },
        { name: 'قبل', value: oldMember.nickname ?? oldMember.user.username, inline: true },
        { name: 'بعد', value: newMember.nickname ?? newMember.user.username, inline: true }
      );
      await sendLog(newMember.guild, 'member', embed);
    }

    const added = newMember.roles.cache.filter((r) => !oldMember.roles.cache.has(r.id));
    const removed = oldMember.roles.cache.filter((r) => !newMember.roles.cache.has(r.id));
    if (added.size > 0 || removed.size > 0) {
      const embed = baseEmbed('تحديث رولات عضو', 0x9b59b6).addFields({
        name: 'العضو',
        value: `${newMember} (\`${newMember.id}\`)`,
      });
      if (added.size > 0) embed.addFields({ name: 'رولات مضافة', value: added.map((r) => `${r}`).join(', ') });
      if (removed.size > 0) embed.addFields({ name: 'رولات مسحوبة', value: removed.map((r) => `${r}`).join(', ') });
      await sendLog(newMember.guild, 'member', embed);
    }
  });

  // 4. Bans / Unbans -> mod-log
  client.on(Events.GuildBanAdd, async (ban) => {
    const logs = await ban.guild.fetchAuditLogs({ type: AuditLogEvent.MemberBanAdd, limit: 1 }).catch(() => null);
    const entry = logs?.entries.first();
    const executor = entry?.target?.id === ban.user.id ? entry.executor : null;
    const embed = baseEmbed('حظر عضو (Ban)', 0xc0392b).addFields(
      { name: 'العضو', value: `${ban.user.tag} (\`${ban.user.id}\`)`, inline: true },
      { name: 'بواسطة', value: executor ? `${executor}` : 'غير معروف', inline: true },
      { name: 'السبب', value: ban.reason ?? entry?.reason ?? 'بدون سبب' }
    );
    await sendLog(ban.guild, 'mod', embed);
  });

  client.on(Events.GuildBanRemove, async (ban) => {
    const embed = baseEmbed('فك حظر عضو (Unban)', 0x2ecc71).addFields({
      name: 'العضو',
      value: `${ban.user.tag} (\`${ban.user.id}\`)`,
    });
    await sendLog(ban.guild, 'mod', embed);
  });

  // 5. Channels & Roles Changes -> server-log
  client.on(Events.ChannelCreate, async (channel) => {
    if (!channel.guild) return;
    const embed = baseEmbed('إنشاء روم جديد', 0x2ecc71).addFields({
      name: 'الروم',
      value: `${channel} (\`${channel.name}\`)`,
    });
    await sendLog(channel.guild, 'server', embed);
  });

  client.on(Events.ChannelDelete, async (channel) => {
    if (!channel.guild) return;
    const embed = baseEmbed('حذف روم', 0xe74c3c).addFields({
      name: 'الروم',
      value: `#${channel.name} (\`${channel.id}\`)`,
    });
    await sendLog(channel.guild, 'server', embed);
  });

  client.on(Events.RoleCreate, async (role) => {
    const embed = baseEmbed('إنشاء رول جديد', 0x2ecc71).addFields({
      name: 'الرول',
      value: `${role.name} (\`${role.id}\`)`,
    });
    await sendLog(role.guild, 'server', embed);
  });

  client.on(Events.RoleDelete, async (role) => {
    const embed = baseEmbed('حذف رول', 0xe74c3c).addFields({
      name: 'الرول',
      value: `${role.name} (\`${role.id}\`)`,
    });
    await sendLog(role.guild, 'server', embed);
  });
}
