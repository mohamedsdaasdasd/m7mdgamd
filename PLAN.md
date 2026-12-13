# خطة تطوير سيرفر CIA وبناء البوت المخصص

> **السيرفر المستهدف:** CIA (`725429161472032839`)
> **السيرفر التجريبي:** Evial Server (`1131912311758651462`) — استُخدم في الاختبار قبل النقل لسيرفر CIA.
> **المرجع:** ملفات `bleed` في `docs/` (`bleed-roles-permissions.md`, `bleed-channel-permissions.md`, `bleed-automod.md`, `bleed-bots-report.md`)
> **المبدأ:** الإبقاء على الرومات والرولز الحالية في CIA، إضافة الناقص فقط، وتطبيق صلاحيات وقواعد أمان مستوحاة من `bleed` بدون فوضى التكرار.

---

## 1) هيكل الرولز والصلاحيات (مستوحى من `bleed` مع إصلاح أخطاء الأمان)

- **القيادة والإدارة (8 رتب بدون ألوان — نفس تدرج وصلاحيات `bleed` بأمان أعلى):**
  - `Overseer` — `Administrator` (القيادة العليا).
  - `Director` — `Administrator` (نائب القيادة).
  - `Station Chief` — إدارة كاملة بدون Admin (`ManageGuild`, `ManageChannels`, `ManageRoles`, `ManageWebhooks`, `ManageMessages`, `ManageThreads`, `ManageEvents`, `ManageExpressions`, `ManageNicknames`, `Kick/Ban/Timeout`, `Mute/Deafen/Move`, `PinMessages`, `BypassSlowmode`, `ViewAuditLog`, `MentionEveryone`, `SendPolls`).
  - `Handler` — كبير المشرفين (نفس حزمة `Eternals` في `bleed`: `Kick/Ban/Timeout`, `ManageMessages/Threads/Nicknames/Events/Expressions`, `Mute/Deafen/Move`, `PinMessages`, `BypassSlowmode`, `ViewAuditLog`).
  - `Special` — ستاف موثوق (نفس حزمة `Primals` في `bleed` بدون Admin: `Kick/Timeout`, `ManageMessages/Threads/Nicknames`, `Mute/Deafen/Move`, `PinMessages`, `BypassSlowmode`).
  - `Moderator` — مشرف (نفس حزمة `Mortals` في `bleed`: `Timeout`, `ManageMessages/Threads/Nicknames`, `Mute/Deafen/Move`, `PinMessages`, `BypassSlowmode`).
  - `Voice Control` — إدارة الصوت فقط (نفس `voice control` في `bleed`: `Stream`, `Speak`, `Mute/Deafen/Move`, `Soundboard`).
  - `Verifier` — التحقق وإدارة الأسماء (`ManageNicknames`).
- **`@everyone`:** مضبوط على الـ **16 صلاحية الأساسية** بتاعة `bleed` (بدون `EmbedLinks` و`AttachFiles` — اللي بياخدهم `Pic` و`gif` و`Crimson` والستاف).
- **رتب محمية لا تُمس (مستبعدة تماماً من الإدارة والتعديل):**
  - `Emperor` و `KinGs` — رتب خاصة محمية، لا نلمس صلاحياتها ولا نضيفها للوجز أو التذاكر.
  - `Close Friends` — رتبة أصدقاء (لا تُمس).
- **الوصول والميديا والبوسترز:**
  - `Crimson` — صلاحيات البوستر الـ 20 في `bleed`.
  - `Pic` (`AttachFiles`) و `gif` (`EmbedLinks`) — صلاحيات الميديا والروابط زي `bleed`.
  - `Shadow Access` — **0 صلاحيات عامة**؛ يفتح الرومات المخفية فقط (كتابة ودخول بدون تعديل/حذف).
- **العضو الأساسي والعقاب:**
  - `Members` — الرتبة الأساسية للعضو الجديد (0 صلاحيات إضافية، يعتمد على `@everyone` و Overwrites القنوات).
  - `Muted` — **0 صلاحيات** (مثل `jailed/Muted` في `bleed`) + Overwrites منع في القنوات العامة.
- **الألوان والإشعارات والألعاب (0 صلاحيات):**
  - 12 لون (`Scarlet` بدل `Crimson` لعدم التداخل مع البوستر، `Cobalt`, `Emerald`, `Amber`, `Violet`, `Rose`, `Teal`, `Magenta`, `Ivory`, `Onyx`, `Sand`, `Slate`).
  - 3 Ping Roles تلقائية عند الدخول (`Giveaway Ping`, `Streak Ping`, `Revive Ping`).
  - 6 رولز ألعاب (`VALORANT`, `Roblox`, `League`, `Minecraft`, `GTA`, `Fortnite`).

---

## 2) الرومات والصلاحيات (على الرومات الحالية + الناقص فقط)

- **الإبقاء على جميع الرومات الحالية في CIA** بدون حذف أو إعادة تسمية عشوائية.
- **إضافة الناقص فقط:**
  - `#roles` (تحت كاتيجوري البداية بجوار `#rules` — يجمع اختيار الألوان + الإشعارات + الألعاب).
  - 6 رومات لوجز منظمة للرتب العليا (`#message-log`, `#voice-log`, `#member-log`, `#mod-log`, `#server-log`, `#ticket-log`).
- **ضبط Channel Overwrites (زي `bleed`):**
  - رومات المعلومات (`#rules`, `#news`, `#boost`, `#roles`, `#control`, `#level`) ← قراءة فقط لـ `@everyone`.
  - الرومات العامة (`#talking`, `#commanding`, `#fishing`, `#redacted`, `#support`, `#forum-discussion`) ← منع `Muted` من الإرسال/الرياكشن/الثريدز.
  - التذاكر تُفتح عبر زر في `#support` وتُغلق مع حفظ `.txt` في `#ticket-log`.
  - الفويس المؤقت يعمل على `𝐂𝐫𝐞𝐚𝐭𝐨𝐫 𝐂𝐡𝐚𝐧𝐧𝐞𝐥` + `#control` عبر `CIA Architect`.

---

## 3) البوتات و AutoMod

- **البوت الأساسي:** **`Rukia`** (الاسم القديم `CIA Architect`) — مبني في `src/` ومستضاف 24/7 على **SillyDev**.
- **الحماية:** بوت **`Security`** + **3 قواعد AutoMod** (منع السبام، منع روابط `discord.gg/`, منع منشن سبام 20+ مع تايم أوت 10 دقائق + تنبيه `#mod-log`).
- **الموسيقى:** الاعتماد على بوتات الموسيقى الموجودة في السيرفر.
- **التنظيف المقترح لاحقاً (بعد موافقتك):** إزالة `Groovy` (متوقف منذ 2021) و`InviteLogger` المكرر.

---

## 4) حالة التنفيذ
- [x] بناء `CIA Architect` (`bot.js`, `setup.js`, `moderation.js`, `admin.js`, `engagement.js`, `rules.js`, `autoRole.js`, `logs.js`, `selfRoles.js`, `tickets.js`, `tempVoice.js`).
- [x] فحص سيرفر CIA (`data/server-structure.json`) بدون تعديل.
- [x] اختبار كامل على `Evial Server` (`1131912311758651462`) ثم رفع البوت 24/7 على **SillyDev**.
- [x] تحديث `src/setup.js` ليتطابق مع صلاحيات الرتب والـ Channel Overwrites و AutoMod من مرجع `bleed`.
- [ ] مراجعة `npm run setup` (dry-run) على CIA ثم الموافقة على التطبيق (`--apply`). `GUILD_ID` على SillyDev مضبوط بالفعل على `725429161472032839`.
