# خطة تطوير سيرفر CIA وبناء البوت المخصص

> **السيرفر المستهدف:** CIA (`725429161472032839`)
> **السيرفر التجريبي:** Evial Server (`1131912311758651462`) — شغال عليه البوت 24/7 عبر `bot-hosting.net`
> **المرجع:** ملفات `bleed` في `docs/` (`bleed-roles-permissions.md`, `bleed-channel-permissions.md`, `bleed-automod.md`, `bleed-bots-report.md`)
> **المبدأ:** الإبقاء على الرومات والرولز الحالية في CIA، إضافة الناقص فقط، وتطبيق صلاحيات وقواعد أمان مستوحاة من `bleed` بدون فوضى التكرار.

---

## 1) هيكل الرولز والصلاحيات (مستوحى من `bleed` مع إصلاح أخطاء الأمان)

- **القيادة والحماية:**
  - `Emperor` — `Administrator` (أعلى رتبة).
  - `KinGs` — صلاحيات إدارة يومية وحماية (`ManageServer`, `ManageChannels`, `ManageMessages`, `ManageThreads`, `Kick/Ban/Timeout`, `Mute/Deafen/Move`, `ViewAuditLog`) **بدون `Administrator`** (عكس `bleed` اللي وزع `Admin` على 10 رتب).
  - `Close Friends` — رتبة أصدقاء (بدون صلاحيات إدارية).
- **البوسترز:**
  - `Crimson` — صلاحيات البوستر في `bleed` (`CreateInstantInvite`, `ChangeNickname`, `EmbedLinks`, `AttachFiles`, `UseExternalEmojis/Stickers`, `AddReactions`, `SendVoiceMessages`, `UseSoundboard`).
- **الرومات المخفية:**
  - `Shadow Access` — **0 صلاحيات عامة**؛ يأخذ Overwrite على الرومات المخفية فقط (الكتابية: رؤية وقراءة وكتابة، الصوتية: رؤية ودخول وكلام، بدون أي تعديل/حذف).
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

- **البوت الأساسي:** **`CIA Architect`** (مبني في `src/` ومرفوع على `bot-hosting.net` 24/7).
- **الحماية:** بوت **`Security`** + **3 قواعد AutoMod** (منع السبام، منع روابط `discord.gg/`, منع منشن سبام 20+ مع تايم أوت 10 دقائق + تنبيه `#mod-log`).
- **الموسيقى:** الاعتماد على بوتات الموسيقى الموجودة في السيرفر.
- **التنظيف المقترح لاحقاً (بعد موافقتك):** إزالة `Groovy` (متوقف منذ 2021) و`InviteLogger` المكرر.

---

## 4) حالة التنفيذ
- [x] بناء `CIA Architect` (`bot.js`, `setup.js`, `moderation.js`, `admin.js`, `engagement.js`, `rules.js`, `autoRole.js`, `logs.js`, `selfRoles.js`, `tickets.js`, `tempVoice.js`).
- [x] فحص سيرفر CIA (`data/server-structure.json`) بدون تعديل.
- [x] اختبار كامل على `Evial Server` (`1131912311758651462`) ورفع البوت 24/7 على `bot-hosting.net`.
- [x] تحديث `src/setup.js` ليتطابق مع صلاحيات الرتب والـ Channel Overwrites و AutoMod من مرجع `bleed`.
- [ ] مراجعة `npm run setup` (dry-run) على CIA ثم الموافقة على التطبيق (`--apply`) ونقل `GUILD_ID` في الاستضافة إلى `725429161472032839`.
