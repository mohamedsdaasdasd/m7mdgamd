import {
  ActionRowBuilder,
  ButtonBuilder,
  ButtonStyle,
  ChannelType,
  EmbedBuilder,
  Events,
  PermissionFlagsBits,
  SlashCommandBuilder,
} from 'discord.js';
import { sendLog } from './logs.js';

export function buildTicketPanelPayload() {
  const embed = new EmbedBuilder()
    .setTitle('الدعم الفني والتذاكر — CIA')
    .setDescription('لو عندك استفسار، مشكلة، أو بلاغ، اضغط على الزر بالأسفل لفتح تذكرة خاصة مع الإدارة.')
    .setColor(0x5865f2);

  const row = new ActionRowBuilder().addComponents(
    new ButtonBuilder().setCustomId('cia:ticket_open').setLabel('فتح تذكرة').setStyle(ButtonStyle.Primary)
  );

  return { embeds: [embed], components: [row] };
}

export const ticketCommand = {
  data: new SlashCommandBuilder()
    .setName('panel-tickets')
    .setDescription('إرسال لوحة فتح التذاكر بالعربي في الروم الحالي')
    .setDefaultMemberPermissions(PermissionFlagsBits.ManageChannels),
  async execute(interaction) {
    await interaction.channel.send(buildTicketPanelPayload());
    return interaction.reply({ content: 'تم إرسال لوحة التذاكر.', ephemeral: true });
  },
};

export function setupTickets(client) {
  client.on(Events.InteractionCreate, async (interaction) => {
    if (!interaction.isButton() || !interaction.guild) return;

    if (interaction.customId === 'cia:ticket_open') {
      const existing = interaction.guild.channels.cache.find(
        (ch) => ch.type === ChannelType.GuildText && ch.topic === `ticket:${interaction.user.id}`
      );
      if (existing) {
        return interaction.reply({ content: `لديك تذكرة مفتوحة بالفعل: ${existing}`, ephemeral: true });
      }

      const category = interaction.guild.channels.cache.find(
        (ch) => ch.type === ChannelType.GuildCategory && ['help', 'support', 'SUPPORT'].includes(ch.name)
      );

      const staffRoles = interaction.guild.roles.cache.filter((r) =>
        ['Overseer', 'Director', 'Station Chief', 'Handler', 'Special', 'Moderator'].includes(r.name)
      );

      const overwrites = [
        { id: interaction.guild.roles.everyone.id, deny: [PermissionFlagsBits.ViewChannel] },
        {
          id: interaction.user.id,
          allow: [
            PermissionFlagsBits.ViewChannel,
            PermissionFlagsBits.SendMessages,
            PermissionFlagsBits.ReadMessageHistory,
            PermissionFlagsBits.AttachFiles,
          ],
        },
        {
          id: interaction.guild.members.me.id,
          allow: [
            PermissionFlagsBits.ViewChannel,
            PermissionFlagsBits.SendMessages,
            PermissionFlagsBits.ManageChannels,
            PermissionFlagsBits.ReadMessageHistory,
          ],
        },
        ...staffRoles.map((r) => ({
          id: r.id,
          allow: [
            PermissionFlagsBits.ViewChannel,
            PermissionFlagsBits.SendMessages,
            PermissionFlagsBits.ReadMessageHistory,
          ],
        })),
      ];

      const safeName = interaction.user.username.toLowerCase().replace(/[^a-z0-9-_]/g, '') || interaction.user.id;
      const ticketChannel = await interaction.guild.channels.create({
        name: `ticket-${safeName}`.slice(0, 90),
        type: ChannelType.GuildText,
        parent: category?.id ?? null,
        topic: `ticket:${interaction.user.id}`,
        permissionOverwrites: overwrites,
      });

      const welcomeEmbed = new EmbedBuilder()
        .setTitle('تذكرة دعم جديدة')
        .setDescription(`أهلاً ${interaction.user}، اكتب تفاصيل مشكلتك أو طلبك هنا وسيرد عليك أحد المسؤولين قريباً.`)
        .setColor(0x2ecc71)
        .setTimestamp();

      const closeRow = new ActionRowBuilder().addComponents(
        new ButtonBuilder().setCustomId('cia:ticket_close').setLabel('إغلاق التذكرة').setStyle(ButtonStyle.Danger)
      );

      await ticketChannel.send({ content: `${interaction.user}`, embeds: [welcomeEmbed], components: [closeRow] });

      await sendLog(
        interaction.guild,
        'ticket',
        new EmbedBuilder()
          .setTitle('فتح تذكرة')
          .setColor(0x2ecc71)
          .addFields(
            { name: 'العضو', value: `${interaction.user} (\`${interaction.user.id}\`)`, inline: true },
            { name: 'التذكرة', value: `${ticketChannel}`, inline: true }
          )
          .setTimestamp()
      );

      return interaction.reply({ content: `تم فتح تذكرتك: ${ticketChannel}`, ephemeral: true });
    }

    if (interaction.customId === 'cia:ticket_close') {
      const channel = interaction.channel;
      await interaction.reply({ content: 'سيتم حفظ سجل المحادثة وإغلاق التذكرة خلال 5 ثوانٍ...' });

      const messages = await channel.messages.fetch({ limit: 100 }).catch(() => null);
      const lines = messages
        ? [...messages.values()]
            .reverse()
            .map((m) => `[${m.createdAt.toISOString()}] ${m.author.tag}: ${m.content || '(مرفق/Embed)'}`)
        : [];
      const files =
        lines.length > 0
          ? [{ attachment: Buffer.from(lines.join('\n'), 'utf8'), name: `${channel.name}-transcript.txt` }]
          : [];

      const logChannel = interaction.guild.channels.cache.find(
        (ch) => ch.isTextBased() && ch.name === 'ticket-log'
      );
      if (logChannel) {
        await logChannel
          .send({
            embeds: [
              new EmbedBuilder()
                .setTitle('إغلاق تذكرة')
                .setColor(0xe74c3c)
                .addFields(
                  { name: 'التذكرة', value: `#${channel.name}`, inline: true },
                  { name: 'أغلقها', value: `${interaction.user}`, inline: true }
                )
                .setTimestamp(),
            ],
            files,
          })
          .catch(() => {});
      }

      setTimeout(() => {
        channel.delete(`Closed by ${interaction.user.tag}`).catch(() => {});
      }, 5000);
    }
  });
}
