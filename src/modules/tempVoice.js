import {
  ActionRowBuilder,
  ButtonBuilder,
  ButtonStyle,
  ChannelType,
  EmbedBuilder,
  Events,
  ModalBuilder,
  PermissionFlagsBits,
  SlashCommandBuilder,
  TextInputBuilder,
  TextInputStyle,
  UserSelectMenuBuilder,
} from 'discord.js';

const CREATOR_CHANNEL_ID = '1243990858236170310';
const VOICE_CATEGORY_ID = '1243990856755843092';
const CREATOR_CHANNEL_NAMES = new Set(['𝐂𝐫𝐞𝐚𝐭𝐨𝐫 𝐂𝐡𝐚𝐧𝐧𝐞𝐥', 'Creator Channel', 'creator-channel']);
const VOICE_CATEGORY_NAMES = new Set(['# - Voice', 'Voice', 'Temp Voice']);

// Map<voiceChannelId, ownerUserId>
const tempRooms = new Map();

export function buildVoicePanelPayload() {
  const embed = new EmbedBuilder()
    .setTitle('التحكم في الروم الصوتي المؤقت')
    .setDescription(
      'ادخل روم **Creator Channel** لإنشاء روم صوتي خاص بك بصلاحيات كاملة داخل روماتك فقط، واستخدم الأزرار بالأسفل للتحكم فيه:'
    )
    .setColor(0x5865f2);

  const row1 = new ActionRowBuilder().addComponents(
    new ButtonBuilder().setCustomId('cia:tv_lock').setLabel('قفل الروم').setStyle(ButtonStyle.Danger),
    new ButtonBuilder().setCustomId('cia:tv_unlock').setLabel('فتح الروم').setStyle(ButtonStyle.Success),
    new ButtonBuilder().setCustomId('cia:tv_rename').setLabel('تغيير الاسم').setStyle(ButtonStyle.Primary),
    new ButtonBuilder().setCustomId('cia:tv_limit').setLabel('تحديد العدد').setStyle(ButtonStyle.Secondary)
  );

  const row2 = new ActionRowBuilder().addComponents(
    new ButtonBuilder().setCustomId('cia:tv_kick').setLabel('طرد عضو من الروم').setStyle(ButtonStyle.Secondary),
    new ButtonBuilder().setCustomId('cia:tv_delete').setLabel('حذف الروم').setStyle(ButtonStyle.Danger)
  );

  return { embeds: [embed], components: [row1, row2] };
}

export const tempVoiceCommand = {
  data: new SlashCommandBuilder()
    .setName('panel-voice')
    .setDescription('إرسال لوحة التحكم في الرومات الصوتية المؤقتة (#control)')
    .setDefaultMemberPermissions(PermissionFlagsBits.ManageChannels),
  async execute(interaction) {
    await interaction.channel.send(buildVoicePanelPayload());
    return interaction.reply({ content: 'تم إرسال لوحة التحكم في الروم الصوتي.', ephemeral: true });
  },
};

export function setupTempVoice(client) {
  client.on(Events.VoiceStateUpdate, async (oldState, newState) => {
    const joinedCreator =
      newState.channel &&
      (newState.channelId === CREATOR_CHANNEL_ID || CREATOR_CHANNEL_NAMES.has(newState.channel.name));

    // 1. User joined Creator Channel -> create personal voice channel with FULL room-only perms
    if (joinedCreator && newState.member && !newState.member.user.bot) {
      try {
        const guild = newState.guild;
        const parent =
          guild.channels.cache.get(VOICE_CATEGORY_ID) ??
          newState.channel?.parent ??
          guild.channels.cache.find((c) => c.type === ChannelType.GuildCategory && VOICE_CATEGORY_NAMES.has(c.name));
        const room = await guild.channels.create({
          name: `${newState.member.displayName}'s Room`.slice(0, 90),
          type: ChannelType.GuildVoice,
          parent: parent?.id ?? null,
          permissionOverwrites: [
            {
              id: newState.member.id,
              allow: [
                PermissionFlagsBits.ViewChannel,
                PermissionFlagsBits.Connect,
                PermissionFlagsBits.Speak,
                PermissionFlagsBits.Stream,
                PermissionFlagsBits.UseEmbeddedActivities,
                PermissionFlagsBits.UseVAD,
                PermissionFlagsBits.UseSoundboard,
                PermissionFlagsBits.PrioritySpeaker,
                PermissionFlagsBits.MuteMembers,
                PermissionFlagsBits.DeafenMembers,
                PermissionFlagsBits.MoveMembers,
                PermissionFlagsBits.ManageChannels,
              ],
            },
          ],
          reason: 'CIA Architect TempVoice',
        });

        tempRooms.set(room.id, newState.member.id);
        await newState.member.voice.setChannel(room).catch(() => {});
      } catch (error) {
        console.error('[tempVoice:create]', error.message);
      }
    }

    // 2. Clean up empty temp room
    if (oldState.channelId && tempRooms.has(oldState.channelId)) {
      const oldChannel = oldState.channel;
      if (oldChannel && oldChannel.members.size === 0) {
        tempRooms.delete(oldState.channelId);
        await oldChannel.delete('TempVoice empty').catch(() => {});
      }
    }
  });

  client.on(Events.InteractionCreate, async (interaction) => {
    if (!interaction.guild) return;

    if (interaction.isButton() && interaction.customId.startsWith('cia:tv_')) {
      const voiceChannel = interaction.member?.voice?.channel;
      if (!voiceChannel || tempRooms.get(voiceChannel.id) !== interaction.user.id) {
        return interaction.reply({
          content: 'يجب أن تكون داخل الروم الصوتي المؤقت الخاص بك لاستخدام هذه الأزرار.',
          ephemeral: true,
        });
      }

      if (interaction.customId === 'cia:tv_lock') {
        await voiceChannel.permissionOverwrites.edit(interaction.guild.roles.everyone, { Connect: false });
        return interaction.reply({ content: 'تم قفل الروم الصوتي.', ephemeral: true });
      }

      if (interaction.customId === 'cia:tv_unlock') {
        await voiceChannel.permissionOverwrites.edit(interaction.guild.roles.everyone, { Connect: null });
        return interaction.reply({ content: 'تم فتح الروم الصوتي للجميع.', ephemeral: true });
      }

      if (interaction.customId === 'cia:tv_rename') {
        const modal = new ModalBuilder()
          .setCustomId(`cia:tv_modal_rename:${voiceChannel.id}`)
          .setTitle('تغيير اسم الروم');
        const input = new TextInputBuilder()
          .setCustomId('name')
          .setLabel('الاسم الجديد للروم')
          .setStyle(TextInputStyle.Short)
          .setMaxLength(80)
          .setRequired(true);
        modal.addComponents(new ActionRowBuilder().addComponents(input));
        return interaction.showModal(modal);
      }

      if (interaction.customId === 'cia:tv_limit') {
        const modal = new ModalBuilder()
          .setCustomId(`cia:tv_modal_limit:${voiceChannel.id}`)
          .setTitle('تحديد عدد الأعضاء');
        const input = new TextInputBuilder()
          .setCustomId('limit')
          .setLabel('الحد الأقصى (0 = بدون حد، بحد أقصى 99)')
          .setStyle(TextInputStyle.Short)
          .setMaxLength(2)
          .setRequired(true);
        modal.addComponents(new ActionRowBuilder().addComponents(input));
        return interaction.showModal(modal);
      }

      if (interaction.customId === 'cia:tv_kick') {
        const userMenu = new UserSelectMenuBuilder()
          .setCustomId(`cia:tv_kick_select:${voiceChannel.id}`)
          .setPlaceholder('اختر العضو لطرده من الروم...')
          .setMaxValues(1);
        return interaction.reply({
          content: 'اختر العضو الذي تريد فصله (Disconnect) من رومك:',
          components: [new ActionRowBuilder().addComponents(userMenu)],
          ephemeral: true,
        });
      }

      if (interaction.customId === 'cia:tv_delete') {
        tempRooms.delete(voiceChannel.id);
        await interaction.reply({ content: 'تم حذف رومك الصوتي المؤقت.', ephemeral: true });
        await voiceChannel.delete('Deleted by temp room owner').catch(() => {});
        return;
      }
    }

    if (interaction.isUserSelectMenu() && interaction.customId.startsWith('cia:tv_kick_select:')) {
      const channelId = interaction.customId.split(':')[2];
      const voiceChannel = interaction.guild.channels.cache.get(channelId);
      if (!voiceChannel || tempRooms.get(channelId) !== interaction.user.id) {
        return interaction.reply({ content: 'الروم غير متاح أو لست مالكه.', ephemeral: true });
      }
      const targetId = interaction.values[0];
      if (targetId === interaction.user.id) {
        return interaction.reply({ content: 'لا يمكنك طرد نفسك.', ephemeral: true });
      }
      const target = await interaction.guild.members.fetch(targetId).catch(() => null);
      if (!target || target.voice?.channelId !== channelId) {
        return interaction.reply({ content: 'هذا العضو غير موجود داخل رومك حالياً.', ephemeral: true });
      }
      await target.voice.disconnect(`Kicked from temp voice by ${interaction.user.tag}`);
      return interaction.reply({ content: `تم فصل **${target.user.tag}** من الروم.`, ephemeral: true });
    }

    if (interaction.isModalSubmit() && interaction.customId.startsWith('cia:tv_modal_')) {
      const [, action, channelId] = interaction.customId.split(':');
      const voiceChannel = interaction.guild.channels.cache.get(channelId);
      if (!voiceChannel || tempRooms.get(channelId) !== interaction.user.id) {
        return interaction.reply({ content: 'الروم غير متاح أو لست مالكه.', ephemeral: true });
      }

      if (action === 'tv_modal_rename') {
        const name = interaction.fields.getTextInputValue('name').trim();
        await voiceChannel.setName(name);
        return interaction.reply({ content: `تم تغيير اسم الروم إلى **${name}**.`, ephemeral: true });
      }

      if (action === 'tv_modal_limit') {
        const raw = Number.parseInt(interaction.fields.getTextInputValue('limit'), 10);
        if (!Number.isFinite(raw) || raw < 0 || raw > 99) {
          return interaction.reply({ content: 'اكتب رقماً صحيحاً بين 0 و 99.', ephemeral: true });
        }
        await voiceChannel.setUserLimit(raw);
        return interaction.reply({
          content: raw === 0 ? 'تم إلغاء الحد الأقصى للروم.' : `تم تحديد الحد الأقصى لـ **${raw}** أعضاء.`,
          ephemeral: true,
        });
      }
    }
  });
}
