import { EmbedBuilder, PermissionFlagsBits, SlashCommandBuilder } from 'discord.js';

export function buildRulesPanelPayload() {
  const rulesEmbed = new EmbedBuilder()
    .setTitle('قوانين سيرفر CIA')
    .setColor(0x1e293b)
    .setDescription(
      [
        'أهلاً بك في **CIA**. التزامك بالقوانين يضمن تجربة ممتعة ومحترمة للجميع:',
        '',
        '**1. الاحترام المتبادل:** ممنوع السب أو التنمر أو الاستفزاز أو أي إساءة دينية أو سياسية.',
        '**2. ممنوع السبام والإعلانات:** لا تكرر الرسائل أو المنشن، وممنوع نشر روابط سيرفرات أو إعلانات بدون إذن.',
        '**3. التزم بموضوع كل روم:** استخدم كل روم في الغرض المخصص له.',
        '**4. المحتوى المناسب:** ممنوع أي محتوى غير لائق (NSFW) أو دموي أو ضار في جميع الرومات.',
        '**5. الخصوصية والأمان:** ممنوع مشاركة معلومات شخصية لغيرك أو محاولة الاحتيال.',
        '**6. قرارات الإدارة:** احترام توجيهات الإدارة (`Overseer` / `Director` / `Station Chief` / `Handler` / `Special` / `Moderator`)، ولو عندك شكوى افتح تذكرة في `#support`.',
      ].join('\n')
    );

  const guideEmbed = new EmbedBuilder()
    .setTitle('دليل رومات السيرفر — كل روم ووظيفته')
    .setColor(0x2563eb)
    .setDescription(
      [
        '**البداية والمعلومات**',
        '• `#welcome` — الترحيب بالأعضاء الجدد.',
        '• `#rules` — القوانين ودليل السيرفر.',
        '• `#news` — أخبار السيرفر والإعلانات المهمة.',
        '• `#boost` — شكر ومميزات البوسترز (`Crimson`).',
        '• `#roles` — اختيار لون اسمك (أما رولز الألعاب والعمر والإشعارات بتختارها من أسئلة الدخول).',
        '',
        '**المجتمع والتفاعل**',
        '• `#talking` — الدردشة العامة، التعارف، والألعاب التفاعلية (مثل الصيد وغيرها).',
        '• `#commanding` — استخدام أوامر البوتات.',
        '• `#randoms` — ميمز ومقاطع ومحتوى عشوائي مضحك (Funny).',
        '• `#art` · `#streaks` · `#suggest` — الإبداع، الستريك، والاقتراحات.',
        '',
        '**الصوت والدعم**',
        '• `Creator Channel` + `#control` — ادخل لإنشاء روم صوتي مؤقت باسمك والتحكم فيه.',
        '• `#support` — المساعدة وفتح تذكرة خاصة مع الإدارة.',
      ].join('\n')
    )
    .setFooter({ text: 'نتمنى لك وقتاً ممتعاً في CIA' });

  return { embeds: [rulesEmbed, guideEmbed] };
}

export const rulesCommand = {
  data: new SlashCommandBuilder()
    .setName('panel-rules')
    .setDescription('مسح الرسائل القديمة وإرسال القوانين الجديدة ودليل الرومات في الروم الحالي')
    .setDefaultMemberPermissions(PermissionFlagsBits.ManageGuild)
    .addBooleanOption((o) =>
      o.setName('clear_old').setDescription('مسح الرسائل السابقة في الروم قبل الإرسال (افتراضي: نعم)').setRequired(false)
    ),
  async execute(interaction) {
    const clearOld = interaction.options.getBoolean('clear_old') ?? true;
    await interaction.deferReply({ ephemeral: true });

    if (clearOld) {
      const fetched = await interaction.channel.messages.fetch({ limit: 50 }).catch(() => null);
      if (fetched && fetched.size > 0) {
        await interaction.channel.bulkDelete(fetched, true).catch(async () => {
          for (const msg of fetched.values()) {
            await msg.delete().catch(() => {});
          }
        });
      }
    }

    await interaction.channel.send(buildRulesPanelPayload());
    return interaction.editReply({ content: 'تم مسح الرسائل السابقة وإرسال القوانين ودليل الرومات بنجاح.' });
  },
};
