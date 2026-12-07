import {
  ActionRowBuilder,
  ButtonBuilder,
  ButtonStyle,
  EmbedBuilder,
  Events,
  PermissionFlagsBits,
  SlashCommandBuilder,
} from 'discord.js';

const activeGiveaways = new Map();

export const engagementCommands = [
  {
    data: new SlashCommandBuilder()
      .setName('giveaway')
      .setDescription('بدء سحب (Giveaway) بسيط بأزرار')
      .setDefaultMemberPermissions(PermissionFlagsBits.ManageEvents)
      .addStringOption((o) => o.setName('prize').setDescription('الجائزة').setRequired(true))
      .addIntegerOption((o) =>
        o.setName('minutes').setDescription('المدة بالدقائق').setMinValue(1).setMaxValue(10080).setRequired(true)
      )
      .addIntegerOption((o) =>
        o.setName('winners').setDescription('عدد الفائزين (افتراضي 1)').setMinValue(1).setMaxValue(10).setRequired(false)
      ),
    async execute(interaction) {
      const prize = interaction.options.getString('prize', true);
      const minutes = interaction.options.getInteger('minutes', true);
      const winnersCount = interaction.options.getInteger('winners') ?? 1;
      const endsAt = Math.floor(Date.now() / 1000) + minutes * 60;

      const pingRole = interaction.guild.roles.cache.find((r) => r.name === 'Giveaway Ping');
      const embed = new EmbedBuilder()
        .setTitle(`سحب جديد: ${prize}`)
        .setDescription(
          `اضغط على الزر بالأسفل للمشاركة!\n\n**عدد الفائزين:** ${winnersCount}\n**ينتهي:** <t:${endsAt}:R>\n**المشاركون:** 0`
        )
        .setColor(0xf59e0b)
        .setTimestamp(endsAt * 1000);

      const row = new ActionRowBuilder().addComponents(
        new ButtonBuilder().setCustomId('cia:gw_join').setLabel('مشاركة في السحب').setStyle(ButtonStyle.Success)
      );

      const msg = await interaction.channel.send({
        content: pingRole ? `${pingRole}` : undefined,
        embeds: [embed],
        components: [row],
      });

      const entries = new Set();
      activeGiveaways.set(msg.id, { prize, winnersCount, endsAt, entries, channelId: interaction.channel.id });

      setTimeout(async () => {
        const gw = activeGiveaways.get(msg.id);
        if (!gw) return;
        activeGiveaways.delete(msg.id);

        const pool = [...gw.entries];
        if (pool.length === 0) {
          await msg.edit({
            embeds: [
              new EmbedBuilder()
                .setTitle(`انتهى السحب: ${gw.prize}`)
                .setDescription('لم يشارك أحد في السحب.')
                .setColor(0x95a5a6),
            ],
            components: [],
          }).catch(() => {});
          return;
        }

        const picked = [];
        while (picked.length < gw.winnersCount && pool.length > 0) {
          const idx = Math.floor(Math.random() * pool.length);
          picked.push(pool.splice(idx, 1)[0]);
        }
        const mentions = picked.map((id) => `<@${id}>`).join(' ، ');
        await msg.edit({
          embeds: [
            new EmbedBuilder()
              .setTitle(`انتهى السحب: ${gw.prize}`)
              .setDescription(`الفائز/ون: ${mentions}\n**إجمالي المشاركين:** ${gw.entries.size}`)
              .setColor(0x2ecc71),
          ],
          components: [],
        }).catch(() => {});
        await interaction.channel.send(`مبروك ${mentions}! فزتم بـ **${gw.prize}**.`).catch(() => {});
      }, minutes * 60 * 1000);

      return interaction.reply({ content: 'تم بدء السحب بنجاح.', ephemeral: true });
    },
  },
  {
    data: new SlashCommandBuilder()
      .setName('ping-community')
      .setDescription('إرسال رسالة إحياء شات أو تذكير ستريك')
      .setDefaultMemberPermissions(PermissionFlagsBits.ManageMessages)
      .addStringOption((o) =>
        o
          .setName('type')
          .setDescription('النوع')
          .setRequired(true)
          .addChoices(
            { name: 'إحياء الشات (Revive Ping)', value: 'revive' },
            { name: 'تذكير الستريك (Streak Ping)', value: 'streak' }
          )
      )
      .addStringOption((o) => o.setName('message').setDescription('نص إضافي اختياري').setRequired(false)),
    async execute(interaction) {
      const type = interaction.options.getString('type', true);
      const custom = interaction.options.getString('message');
      const roleName = type === 'revive' ? 'Revive Ping' : 'Streak Ping';
      const role = interaction.guild.roles.cache.find((r) => r.name === roleName);

      const defaultText =
        type === 'revive'
          ? 'مين صاحي دلوقتي؟ شاركونا بتعملوا إيه أو بتلعبوا إيه النهاردة!'
          : 'تذكير سريع: متنساش تحافظ على الستريك اليومي بتاعك!';

      await interaction.channel.send({
        content: `${role ? `${role} ` : ''}${custom ?? defaultText}`,
      });
      return interaction.reply({ content: 'تم الإرسال.', ephemeral: true });
    },
  },
];

export function setupEngagement(client) {
  client.on(Events.InteractionCreate, async (interaction) => {
    if (!interaction.isButton() || interaction.customId !== 'cia:gw_join') return;
    const gw = activeGiveaways.get(interaction.message.id);
    if (!gw) {
      return interaction.reply({ content: 'هذا السحب انتهى بالفعل.', ephemeral: true });
    }
    if (gw.entries.has(interaction.user.id)) {
      return interaction.reply({ content: 'أنت مسجل بالفعل في هذا السحب!', ephemeral: true });
    }

    gw.entries.add(interaction.user.id);
    const updatedEmbed = new EmbedBuilder()
      .setTitle(`سحب جديد: ${gw.prize}`)
      .setDescription(
        `اضغط على الزر بالأسفل للمشاركة!\n\n**عدد الفائزين:** ${gw.winnersCount}\n**ينتهي:** <t:${gw.endsAt}:R>\n**المشاركون:** ${gw.entries.size}`
      )
      .setColor(0xf59e0b)
      .setTimestamp(gw.endsAt * 1000);

    await interaction.message.edit({ embeds: [updatedEmbed] }).catch(() => {});
    return interaction.reply({ content: 'تم تسجيل مشاركتك في السحب بنجاح!', ephemeral: true });
  });
}
