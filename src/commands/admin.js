import { SlashCommandBuilder, PermissionFlagsBits } from 'discord.js';

export const adminCommands = [
  {
    data: new SlashCommandBuilder()
      .setName('role')
      .setDescription('إعطاء أو سحب رول من عضو بسهولة')
      .setDefaultMemberPermissions(PermissionFlagsBits.ManageRoles)
      .addSubcommand((sub) =>
        sub
          .setName('add')
          .setDescription('إعطاء رول لعضو')
          .addUserOption((o) => o.setName('member').setDescription('العضو').setRequired(true))
          .addRoleOption((o) => o.setName('role').setDescription('الرول').setRequired(true))
      )
      .addSubcommand((sub) =>
        sub
          .setName('remove')
          .setDescription('سحب رول من عضو')
          .addUserOption((o) => o.setName('member').setDescription('العضو').setRequired(true))
          .addRoleOption((o) => o.setName('role').setDescription('الرول').setRequired(true))
      ),
    async execute(interaction) {
      const sub = interaction.options.getSubcommand();
      const target = interaction.options.getMember('member');
      const role = interaction.options.getRole('role', true);

      if (!target) return interaction.reply({ content: 'العضو غير موجود في السيرفر.', ephemeral: true });
      if (role.managed) return interaction.reply({ content: 'لا يمكن تعديل رول خاص ببوت أو تكامل.', ephemeral: true });
      if (role.position >= interaction.guild.members.me.roles.highest.position) {
        return interaction.reply({ content: 'رتبة البوت أقل من هذا الرول، ارفع رتبة البوت أولاً.', ephemeral: true });
      }
      if (
        interaction.user.id !== interaction.guild.ownerId &&
        role.position >= interaction.member.roles.highest.position
      ) {
        return interaction.reply({ content: 'لا يمكنك إعطاء أو سحب رول أعلى منك أو مساوي لك.', ephemeral: true });
      }

      if (sub === 'add') {
        await target.roles.add(role, `بواسطة ${interaction.user.tag}`);
        return interaction.reply({ content: `تم إعطاء رول **${role.name}** إلى **${target.user.tag}**.`, ephemeral: true });
      }
      await target.roles.remove(role, `بواسطة ${interaction.user.tag}`);
      return interaction.reply({ content: `تم سحب رول **${role.name}** من **${target.user.tag}**.`, ephemeral: true });
    },
  },
  {
    data: new SlashCommandBuilder()
      .setName('channel')
      .setDescription('أدوات سريعة لإخفاء أو حذف الرومات الزائدة')
      .setDefaultMemberPermissions(PermissionFlagsBits.ManageChannels)
      .addSubcommand((sub) =>
        sub
          .setName('hide')
          .setDescription('إخفاء روم عن @everyone')
          .addChannelOption((o) => o.setName('target').setDescription('الروم').setRequired(true))
      )
      .addSubcommand((sub) =>
        sub
          .setName('show')
          .setDescription('إظهار روم لـ @everyone')
          .addChannelOption((o) => o.setName('target').setDescription('الروم').setRequired(true))
      )
      .addSubcommand((sub) =>
        sub
          .setName('delete')
          .setDescription('حذف روم نهائياً')
          .addChannelOption((o) => o.setName('target').setDescription('الروم').setRequired(true))
      ),
    async execute(interaction) {
      const sub = interaction.options.getSubcommand();
      const channel = interaction.options.getChannel('target', true);

      if (sub === 'hide') {
        await channel.permissionOverwrites.edit(interaction.guild.roles.everyone, { ViewChannel: false });
        return interaction.reply({ content: `تم إخفاء الروم **#${channel.name}** عن الأعضاء.`, ephemeral: true });
      }
      if (sub === 'show') {
        await channel.permissionOverwrites.edit(interaction.guild.roles.everyone, { ViewChannel: null });
        return interaction.reply({ content: `تم إظهار الروم **#${channel.name}** للجميع.`, ephemeral: true });
      }
      const name = channel.name;
      await channel.delete(`بواسطة ${interaction.user.tag}`);
      return interaction.reply({ content: `تم حذف الروم **#${name}**.`, ephemeral: true });
    },
  },
];
