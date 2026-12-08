import { EmbedBuilder, SlashCommandBuilder, PermissionFlagsBits } from 'discord.js';
import { sendLog } from '../modules/logs.js';

function checkHierarchy(interaction, targetMember) {
  if (!targetMember) return 'لم يتم العثور على هذا العضو في السيرفر.';
  if (targetMember.id === interaction.user.id) return 'لا يمكنك تنفيذ هذا الإجراء على نفسك.';
  if (targetMember.id === interaction.guild.ownerId) return 'لا يمكن تنفيذ هذا الإجراء على مالك السيرفر.';
  if (
    interaction.user.id !== interaction.guild.ownerId &&
    targetMember.roles.highest.position >= interaction.member.roles.highest.position
  ) {
    return 'لا يمكنك تنفيذ هذا الإجراء على عضو رتبته أعلى منك أو مساوية لك.';
  }
  if (!targetMember.manageable && !targetMember.bannable && !targetMember.kickable) {
    return 'رتبة البوت أقل من رتبة هذا العضو، ارفع رتبة البوت في إعدادات السيرفر.';
  }
  return null;
}

export const modCommands = [
  {
    data: new SlashCommandBuilder()
      .setName('ban')
      .setDescription('حظر عضو من السيرفر')
      .setDefaultMemberPermissions(PermissionFlagsBits.BanMembers)
      .addUserOption((o) => o.setName('member').setDescription('العضو').setRequired(true))
      .addStringOption((o) => o.setName('reason').setDescription('السبب').setRequired(false)),
    async execute(interaction) {
      const user = interaction.options.getUser('member', true);
      const reason = interaction.options.getString('reason') ?? 'بدون سبب محدد';
      const target = await interaction.guild.members.fetch(user.id).catch(() => null);
      if (target) {
        const err = checkHierarchy(interaction, target);
        if (err) return interaction.reply({ content: err, ephemeral: true });
      }
      await interaction.guild.members.ban(user.id, { reason: `${interaction.user.tag}: ${reason}` });
      return interaction.reply({ content: `تم حظر **${user.tag}**.\nالسبب: ${reason}`, ephemeral: true });
    },
  },
  {
    data: new SlashCommandBuilder()
      .setName('unban')
      .setDescription('فك حظر عضو من السيرفر')
      .setDefaultMemberPermissions(PermissionFlagsBits.BanMembers)
      .addStringOption((o) => o.setName('user_id').setDescription('آي دي العضو (User ID)').setRequired(true)),
    async execute(interaction) {
      const userId = interaction.options.getString('user_id', true).trim();
      await interaction.guild.members.unban(userId, `Unbanned by ${interaction.user.tag}`);
      return interaction.reply({ content: `تم فك الحظر عن \`${userId}\`.`, ephemeral: true });
    },
  },
  {
    data: new SlashCommandBuilder()
      .setName('kick')
      .setDescription('طرد عضو من السيرفر')
      .setDefaultMemberPermissions(PermissionFlagsBits.KickMembers)
      .addUserOption((o) => o.setName('member').setDescription('العضو').setRequired(true))
      .addStringOption((o) => o.setName('reason').setDescription('السبب').setRequired(false)),
    async execute(interaction) {
      const target = interaction.options.getMember('member');
      const reason = interaction.options.getString('reason') ?? 'بدون سبب محدد';
      const err = checkHierarchy(interaction, target);
      if (err) return interaction.reply({ content: err, ephemeral: true });
      await target.kick(`${interaction.user.tag}: ${reason}`);
      await sendLog(
        interaction.guild,
        'mod',
        new EmbedBuilder()
          .setTitle('طرد عضو (Kick)')
          .setColor(0xe67e22)
          .addFields(
            { name: 'العضو', value: `${target.user.tag} (\`${target.id}\`)`, inline: true },
            { name: 'بواسطة', value: `${interaction.user}`, inline: true },
            { name: 'السبب', value: reason }
          )
          .setTimestamp()
      );
      return interaction.reply({ content: `تم طرد **${target.user.tag}**.\nالسبب: ${reason}`, ephemeral: true });
    },
  },
  {
    data: new SlashCommandBuilder()
      .setName('mute')
      .setDescription('إعطاء ميوت كتابي وصوتي لعضو (رول Muted)')
      .setDefaultMemberPermissions(PermissionFlagsBits.ModerateMembers)
      .addUserOption((o) => o.setName('member').setDescription('العضو').setRequired(true))
      .addStringOption((o) => o.setName('reason').setDescription('السبب').setRequired(false)),
    async execute(interaction) {
      const target = interaction.options.getMember('member');
      const reason = interaction.options.getString('reason') ?? 'بدون سبب محدد';
      const err = checkHierarchy(interaction, target);
      if (err) return interaction.reply({ content: err, ephemeral: true });

      const mutedRole = interaction.guild.roles.cache.find((r) => r.name === 'Muted');
      if (!mutedRole) return interaction.reply({ content: 'رول `Muted` غير موجود في السيرفر.', ephemeral: true });

      await target.roles.add(mutedRole, `${interaction.user.tag}: ${reason}`);
      if (target.voice?.channel) await target.voice.disconnect('Muted').catch(() => {});

      await sendLog(
        interaction.guild,
        'mod',
        new EmbedBuilder()
          .setTitle('ميوت عضو (Mute)')
          .setColor(0xe74c3c)
          .addFields(
            { name: 'العضو', value: `${target} (\`${target.id}\`)`, inline: true },
            { name: 'بواسطة', value: `${interaction.user}`, inline: true },
            { name: 'السبب', value: reason }
          )
          .setTimestamp()
      );
      return interaction.reply({ content: `تم عمل ميوت لـ **${target.user.tag}**.\nالسبب: ${reason}`, ephemeral: true });
    },
  },
  {
    data: new SlashCommandBuilder()
      .setName('unmute')
      .setDescription('فك الميوت عن عضو (إزالة رول Muted + Timeout)')
      .setDefaultMemberPermissions(PermissionFlagsBits.ModerateMembers)
      .addUserOption((o) => o.setName('member').setDescription('العضو').setRequired(true)),
    async execute(interaction) {
      const target = interaction.options.getMember('member');
      if (!target) return interaction.reply({ content: 'العضو غير موجود في السيرفر.', ephemeral: true });

      const mutedRole = interaction.guild.roles.cache.find((r) => r.name === 'Muted');
      if (mutedRole && target.roles.cache.has(mutedRole.id)) {
        await target.roles.remove(mutedRole, `Unmuted by ${interaction.user.tag}`);
      }
      if (target.isCommunicationDisabled()) {
        await target.timeout(null, `Unmuted by ${interaction.user.tag}`).catch(() => {});
      }

      await sendLog(
        interaction.guild,
        'mod',
        new EmbedBuilder()
          .setTitle('فك ميوت عضو (Unmute)')
          .setColor(0x2ecc71)
          .addFields(
            { name: 'العضو', value: `${target} (\`${target.id}\`)`, inline: true },
            { name: 'بواسطة', value: `${interaction.user}`, inline: true }
          )
          .setTimestamp()
      );
      return interaction.reply({ content: `تم فك الميوت عن **${target.user.tag}**.`, ephemeral: true });
    },
  },
  {
    data: new SlashCommandBuilder()
      .setName('timeout')
      .setDescription('إسكات عضو مؤقتاً (Timeout)')
      .setDefaultMemberPermissions(PermissionFlagsBits.ModerateMembers)
      .addUserOption((o) => o.setName('member').setDescription('العضو').setRequired(true))
      .addIntegerOption((o) =>
        o
          .setName('minutes')
          .setDescription('المدة بالدقائق (0 لإلغاء التايم أوت)')
          .setMinValue(0)
          .setMaxValue(40320)
          .setRequired(true)
      )
      .addStringOption((o) => o.setName('reason').setDescription('السبب').setRequired(false)),
    async execute(interaction) {
      const target = interaction.options.getMember('member');
      const minutes = interaction.options.getInteger('minutes', true);
      const reason = interaction.options.getString('reason') ?? 'بدون سبب محدد';
      const err = checkHierarchy(interaction, target);
      if (err) return interaction.reply({ content: err, ephemeral: true });

      const ms = minutes === 0 ? null : minutes * 60 * 1000;
      await target.timeout(ms, `${interaction.user.tag}: ${reason}`);
      if (minutes === 0) {
        return interaction.reply({ content: `تم فك التايم أوت عن **${target.user.tag}**.`, ephemeral: true });
      }
      return interaction.reply({
        content: `تم إسكات **${target.user.tag}** لمدة **${minutes} دقيقة**.\nالسبب: ${reason}`,
        ephemeral: true,
      });
    },
  },
  {
    data: new SlashCommandBuilder()
      .setName('clear')
      .setDescription('مسح عدد من الرسائل في الروم الحالي')
      .setDefaultMemberPermissions(PermissionFlagsBits.ManageMessages)
      .addIntegerOption((o) =>
        o.setName('count').setDescription('عدد الرسائل (1 إلى 100)').setMinValue(1).setMaxValue(100).setRequired(true)
      ),
    async execute(interaction) {
      const count = interaction.options.getInteger('count', true);
      const deleted = await interaction.channel.bulkDelete(count, true);
      return interaction.reply({
        content: `تم مسح **${deleted.size}** رسالة.`,
        ephemeral: true,
      });
    },
  },
];
