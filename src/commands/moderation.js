import { SlashCommandBuilder, PermissionFlagsBits } from 'discord.js';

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
      return interaction.reply({ content: `تم حظر **${user.tag}**.\nالسبب: ${reason}` });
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
      return interaction.reply({ content: `تم طرد **${target.user.tag}**.\nالسبب: ${reason}` });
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
        return interaction.reply({ content: `تم فك الإسكات عن **${target.user.tag}**.` });
      }
      return interaction.reply({
        content: `تم إسكات **${target.user.tag}** لمدة **${minutes} دقيقة**.\nالسبب: ${reason}`,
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
