import {
  ActionRowBuilder,
  ButtonBuilder,
  ButtonStyle,
  EmbedBuilder,
  Events,
  PermissionFlagsBits,
  SlashCommandBuilder,
  StringSelectMenuBuilder,
} from 'discord.js';

export const COLOR_ROLES = [
  { name: 'Scarlet', label: 'أحمر قرمزي', hex: '#DC2626' },
  { name: 'Cobalt', label: 'أزرق كوبالت', hex: '#2563EB' },
  { name: 'Emerald', label: 'أخضر زمردي', hex: '#10B981' },
  { name: 'Amber', label: 'ذهبي عنبري', hex: '#F59E0B' },
  { name: 'Violet', label: 'بنفسجي', hex: '#8B5CF6' },
  { name: 'Rose', label: 'وردي', hex: '#F43F5E' },
  { name: 'Teal', label: 'تركواز', hex: '#14B8A6' },
  { name: 'Magenta', label: 'ماجنتا', hex: '#D946EF' },
  { name: 'Ivory', label: 'عاجي', hex: '#F5F0E1' },
  { name: 'Onyx', label: 'أسود أونيكس', hex: '#111318' },
  { name: 'Sand', label: 'رملي', hex: '#D6B26B' },
  { name: 'Slate', label: 'رمادي سيلفر', hex: '#64748B' },
];

export const PING_ROLES = [
  { name: 'Giveaway Ping', label: 'إشعارات السحوبات' },
  { name: 'Streak Ping', label: 'تذكير الستريك اليومي' },
  { name: 'Revive Ping', label: 'إحياء الشات' },
];

export const AGE_ROLES = [
  { name: '13-15', label: '13 - 15 سنة' },
  { name: '16-17', label: '16 - 17 سنة' },
  { name: '18+', label: '18+ سنة' },
];

export const GAME_ROLES = [
  { name: 'VALORANT', label: 'VALORANT' },
  { name: 'Roblox', label: 'Roblox' },
  { name: 'League of Legends', label: 'League of Legends' },
  { name: 'Minecraft', label: 'Minecraft' },
  { name: 'GTA V', label: 'GTA V' },
  { name: 'Fortnite', label: 'Fortnite' },
  { name: 'Brawlhalla', label: 'Brawlhalla' },
  { name: 'Genshin Impact', label: 'Genshin Impact' },
  { name: 'Osu', label: 'Osu' },
  { name: 'Other Games', label: 'Other Games' },
];

export function buildColorsPanelPayload() {
  const embed = new EmbedBuilder()
    .setTitle('اختيار لون الاسم')
    .setDescription('اختر اللون الذي تفضله من القائمة بالأسفل. اختيار لون جديد يستبدل اللون السابق تلقائياً.')
    .setColor(0x2563eb);

  const menu = new StringSelectMenuBuilder()
    .setCustomId('cia:color_select')
    .setPlaceholder('اختر لونك المفضل...')
    .addOptions([
      { label: 'إزالة اللون الحالي', value: 'clear_color', description: 'إزالة أي لون مضاف لاسمك' },
      ...COLOR_ROLES.map((c) => ({
        label: `${c.name} — ${c.label}`,
        value: c.name,
      })),
    ]);

  return { embeds: [embed], components: [new ActionRowBuilder().addComponents(menu)] };
}

export function buildRolesPanelPayload() {
  const embed = new EmbedBuilder()
    .setTitle('اختيار الرولز والعمر والألعاب')
    .setDescription('اختر فئتك العمرية، ألعابك المفضلة، وإشعارات السيرفر من القوائم والأزرار بالأسفل:')
    .setColor(0x10b981);

  const pingRow = new ActionRowBuilder().addComponents(
    PING_ROLES.map((r) =>
      new ButtonBuilder()
        .setCustomId(`cia:toggle_role:${r.name}`)
        .setLabel(r.label)
        .setStyle(ButtonStyle.Secondary)
    )
  );

  const ageMenu = new StringSelectMenuBuilder()
    .setCustomId('cia:age_select')
    .setPlaceholder('اختر عمرك...')
    .addOptions(AGE_ROLES.map((a) => ({ label: a.label, value: a.name })));

  const gameMenu = new StringSelectMenuBuilder()
    .setCustomId('cia:game_select')
    .setPlaceholder('اختر ألعابك المفضلة...')
    .setMinValues(0)
    .setMaxValues(GAME_ROLES.length)
    .addOptions(GAME_ROLES.map((g) => ({ label: g.label, value: g.name })));

  return {
    embeds: [embed],
    components: [
      pingRow,
      new ActionRowBuilder().addComponents(ageMenu),
      new ActionRowBuilder().addComponents(gameMenu),
    ],
  };
}

export const selfRoleCommand = {
  data: new SlashCommandBuilder()
    .setName('panel-roles')
    .setDescription('إرسال لوحة اختيار الألوان أو الرولز في الروم الحالي')
    .setDefaultMemberPermissions(PermissionFlagsBits.ManageRoles)
    .addStringOption((o) =>
      o
        .setName('type')
        .setDescription('نوع اللوحة')
        .setRequired(true)
        .addChoices(
          { name: 'الألوان (Colors)', value: 'colors' },
          { name: 'الإشعارات والألعاب (Self-Roles)', value: 'roles' }
        )
    ),
  async execute(interaction) {
    const type = interaction.options.getString('type', true);
    if (type === 'colors') {
      await interaction.channel.send(buildColorsPanelPayload());
      return interaction.reply({ content: 'تم إرسال لوحة الألوان.', ephemeral: true });
    }
    await interaction.channel.send(buildRolesPanelPayload());
    return interaction.reply({ content: 'تم إرسال لوحة الرولز.', ephemeral: true });
  },
};

export function setupSelfRoles(client) {
  client.on(Events.InteractionCreate, async (interaction) => {
    if (!interaction.guild) return;

    try {
      if (interaction.isStringSelectMenu() && interaction.customId === 'cia:color_select') {
        const choice = interaction.values[0];
        const colorNames = new Set(COLOR_ROLES.map((c) => c.name));
        const toRemove = interaction.member.roles.cache.filter((r) => colorNames.has(r.name));
        if (toRemove.size > 0) await interaction.member.roles.remove(toRemove);

        if (choice === 'clear_color') {
          return interaction.reply({ content: 'تمت إزالة لونك الحالي.', ephemeral: true });
        }

        const role = interaction.guild.roles.cache.find((r) => r.name === choice);
        if (!role) {
          return interaction.reply({ content: `الرول \`${choice}\` غير موجود بعد في السيرفر.`, ephemeral: true });
        }
        await interaction.member.roles.add(role);
        return interaction.reply({ content: `تم تفعيل اللون **${role.name}** بنجاح.`, ephemeral: true });
      }

      if (interaction.isButton() && interaction.customId.startsWith('cia:toggle_role:')) {
        const roleName = interaction.customId.replace('cia:toggle_role:', '');
        const role = interaction.guild.roles.cache.find((r) => r.name === roleName);
        if (!role) {
          return interaction.reply({ content: `الرول \`${roleName}\` غير موجود بعد في السيرفر.`, ephemeral: true });
        }

        if (interaction.member.roles.cache.has(role.id)) {
          await interaction.member.roles.remove(role);
          return interaction.reply({ content: `تم إزالة رول **${role.name}**.`, ephemeral: true });
        }
        await interaction.member.roles.add(role);
        return interaction.reply({ content: `تم تفعيل رول **${role.name}**.`, ephemeral: true });
      }

      if (interaction.isStringSelectMenu() && interaction.customId === 'cia:age_select') {
        const choice = interaction.values[0];
        const ageNames = new Set(AGE_ROLES.map((a) => a.name));
        const toRemove = interaction.member.roles.cache.filter((r) => ageNames.has(r.name));
        if (toRemove.size > 0) await interaction.member.roles.remove(toRemove);

        const role = interaction.guild.roles.cache.find((r) => r.name === choice);
        if (!role) {
          return interaction.reply({ content: `الرول \`${choice}\` غير موجود بعد في السيرفر.`, ephemeral: true });
        }
        await interaction.member.roles.add(role);
        return interaction.reply({ content: `تم تحديد فئتك العمرية: **${role.name}**.`, ephemeral: true });
      }

      if (interaction.isStringSelectMenu() && interaction.customId === 'cia:game_select') {
        const gameNames = new Set(GAME_ROLES.map((g) => g.name));
        const selected = new Set(interaction.values);
        const toRemove = interaction.member.roles.cache.filter((r) => gameNames.has(r.name) && !selected.has(r.name));
        const toAdd = [...selected]
          .map((name) => interaction.guild.roles.cache.find((r) => r.name === name))
          .filter((r) => r && !interaction.member.roles.cache.has(r.id));

        if (toRemove.size > 0) await interaction.member.roles.remove(toRemove);
        if (toAdd.length > 0) await interaction.member.roles.add(toAdd);

        return interaction.reply({ content: 'تم تحديث رولات الألعاب الخاصة بك.', ephemeral: true });
      }
    } catch (error) {
      console.error('[selfRoles]', error.message);
      if (!interaction.replied && !interaction.deferred) {
        await interaction.reply({ content: `تعذر تعديل الرول: ${error.message}`, ephemeral: true }).catch(() => {});
      }
    }
  });
}
