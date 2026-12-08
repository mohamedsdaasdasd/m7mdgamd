# CIA vs bleed — المعلومات الشاملة عن سيرفر bleed (جمعتها — قراءة بس)

> **مهمة الجمع:** معلومات شاملة عن سيرفر **bleed** (`711340665132417066`) — من حيث الرومات والرولز والتصميم والحاجات.
> **طريقة الجمع:** تحليلات سابقة + قراءة ميديا/واجهات (قراءة بس، من غير أي كتابة في روم ولا تعديل على حاجة).
> **المهم:** تجميع المعلومات في ملف واحد — المهمة الحالية هي الجمع والكتابة، مفيش أي تعديل في ديسكورد من جوه.

---

## 1) بيانات السيرفر الأساسية

| البند | القيمة |
|-------|--------|
| السيرفر | **bleed** |
| ID | `711340665132417066` |
| الأعضاء | 5,318 |
| أونلاين وقت القياس | 806 (15.16%) |
| نسبة الأونلاين | 15.16% |
| Boosts | 22 (Level 3) |
| مستوى البوست | Level 3 |
| الرولز | 142 + `@everyone` (143 إدخال) |
| البوتات | 36 |
| إجمالي الرومات | 60 |
| رومات كتابة | 46 |
| رومات صوت | 10 |
| Announcements | 4 |
| Forum | 0 |
| الكاتيجوري | 11 |
| AutoMod | 3/7 |
| Raid Protection | 3/3 |
| DM & Spam | 5/5 |
| Permissions | 3/3 |
| Onboarding | ON (16 default channel) |
| Welcome Screen | Server Guide مكتمل |
| Discovery | Discoverable |
| وصف السيرفر | مكتوب |

**ملخص المقارنة:** عند مقارنة CIA (سيرفرك، 8,850 عضو) مع bleed (5,318 عضو):
- bleed عنده **14 ضعف** الأونلاين ونسبة تفاعل أعلى **~23 مرة** — السيرفر بيقول إن "السيرفر بتاعك شكله مقفول مش مشهور".
- CIA فيه 31 رول، bleed فيه **142 رول** — bleed فيها فوضى أكبر.
- CIA فيه 21 بوت، bleed فيه **36 بوت**.
- CIA فيه Onboarding OFF، bleed ON.
- CIA فيه AutoMod 0/8، bleed 3/7.
- CIA فيه Discovery off، bleed Discoverable.

---

## 2) الأقسام والرومات (الأسلوب casual)

### الأقسام المقترحة في CIA (من blueprint v0.4) — مستوحاة من bleed:

1. **Welcome to the Agency. — البداية (5):** `rules`, `announcements`, `roll-call`, `roles`, `boosters`
2. **The Safehouse. — المجتمع (7):** `general`, `off-topic`, `media`, `memes`, `suggestions`, `bot-commands`, `night-shift`
3. **Operations. — الألعاب (6):** `lfg`, `valorant`, `roblox`, `league`, `clips`, `events`
4. **Evidence Locker. — الإبداع (3):** `art`, `edits`, `playlist`
5. **Need Extraction? — الدعم (4):** `help`, `tickets`, `reports`, `partners`
6. **Secure Frequencies. — الصوت (6):** `situation-room`, `war-room`, `quiet-room`, `ghost-frequency`, `quran`, `afk`
7. **Classified. — ستاف فقط (4):** `handler`, `mod-log`, `join-leave`, `ticket-log`

**الإجمالي:** 31 عام + 4 ستاف = **35**.

### خصائص التصميم من bleed:
- أقسام casual بصيغة سؤال/عبارة قصيرة: `The Safehouse.` / `Need Extraction?` / `Evidence Locker.`
- أسماء رومات lowercase قصيرة: `lfg`, `memes`, `clips`, `roles`.
- مفيش جدول إجباري — `lfg` للـLFG، وألعاب للتجمعات.

---

## 3) الرولز والتصميم (الرولز + التصميم)

### هيكل الرولز في CIA (blueprint v0.4):

- **القيادة (8، بدون ألوان):** Overseer (Admin), Director (Admin), Station Chief, Handler, Special, Sentinel, Comms Officer, Verifier.
- **Social (3):** Patron (بوستر — `#EC4899`، صلاحيات بوست بس), Liaison, Detained (بدون لون، منع send/connect بس).
- **Base (1):** Agent (بدون لون، مش مستوى).
- **Colors (12):** Crimson, Cobalt, Onyx, Ivory, Emerald, Amber, Violet, Rose, Teal, Sand, Magenta, Slate.
- **Games (8):** VALORANT, Roblox, League, Minecraft, GTA, FC, Fortnite, Other.
- **Custom/Fun (6):** Night Owl, Double Agent, Mole, Sleeper, Redacted, Wildcard.

**المجموع:** 8 + 3 + 1 + 12 + 8 + 6 = **38** + `@everyone`.

### مميزات تصميمية من bleed:
- الرولز الملونة = اختيار حر (Color-Chan) — 12 لون + 8 ألعاب + 6 كوستوم = 26 رول ملون.
- الرولز دي (الصلاحيات) بدون ألوان — القيادة والمودريشن.
- مفيش XP/Levels/ترقية تلقائية — الإجابة على طلب المستخدم.

### حقيقة صلاحيات bleed (اتقاست من واجهة الرتب — قراءة فقط):

- **27 رتبة عليها Administrator:** 10 رتب بشرية (منهم `_` و`Consigliere` و`Special`) + 17 رتبة بوت.
- **`Special` في bleed عنده Admin** — CIA هتعمله بدون Admin (مقصود).
- **رتب المستويات `Eternals/Primals/Mortals`** عندها Kick/Ban/Timeout/Mute/Deafen/Move + إدارة Threads/Events — مش كوسمتيك.
- **84 رتبة بدون أي صلاحيات** (كل الألوان والألعاب والكوستم والمنع).
- **رتب المنع `jailed/Muted/bypass`** = 0، والمنع بـ overwrites.
- التفاصيل الكاملة: [bleed-roles-permissions.md](./bleed-roles-permissions.md) · صلاحيات كل رتبة داخل كل روم: [bleed-channel-permissions.md](./bleed-channel-permissions.md)

---

## 4) البوتات

من `docs/bleed-bots-report.md`:
- **عدد البوتات:** 36.
- **التكاملات/الأقسام:** حماية/مودريشن/لوجز (10 بوتات — فيهم Wick, Security, Krypton, Sapphire, Quark, carl-bot, Dyno, ProBot, Nova, greed) — المطلوب فعليًا: **واحد** (Wick أو Security).
- موسيقى (4): Boogie, Jockie Music, Krypton, Nova — المطلوب: **واحد**.
- تذاكر (3): Ticket Tool, Quark, Nova — المطلوب: **واحد**.
- جيف أواي (4): GiveawayBot, Dyno, Nova, Invite Tracker — المطلوب: **واحد**.
- دعوات (2): InviteLogger, Invite Tracker — المطلوب: **واحد**.
- ستاتس (3): Statbot, ProBot, Nova — المطلوب: **واحد**.
- اقتصاد/ليفل/اجتماعي (5): Tatsu, OwO, Mimu, ProBot, StreakBot — المطلوب: **1–2**.
- أدوات (9): StickyBot, AutoReacter, Color-Chan, TempVoice, TagSpiderX, Keto, NotSoBot, Make it a Quote, DISBOARD — كلها مفيدة.
- بوتات مخصصة: Bleed System, bleed.

**الستاك المقترح في CIA (v0.4):** Wick · Quark · Boogie · Color-Chan · TempVoice · StickyBot · Fizbo — **7 بوتات** (بدون Tatsu).

---

## 5) الإعدادات والأمان

- **AutoMod:** bleed: 3/7 — CIA: 0/8.
- **Raid Protection:** bleed 3/3, CIA 2/3.
- **Permissions:** bleed 3/3, CIA 2/3.
- **Onboarding:** bleed ON (16 default channel)، CIA OFF.
- **Verification Level:** Medium.
- **Content Filter:** All Members.
- **DM Spam:** ON.
- **العقوبات:** Warn → Timeout → إزالة رول. مفيش Ban بدون موافقة صريحة.
- **Discovery:** bleed Discoverable، CIA off.

---

## 6) ملخص التصميم اللي هتستخدم من bleed في CIA

- **الفلسفة:** مجتمع أصدقاء + ألعاب + سهرات، ثيم وكالة خفيف، أقسام casual، وأسماء قصيرة.
- **الأقسام:** casual بصيغة سؤال/عبارة قصيرة.
- **الرومات:** lowercase قصيرة.
- **الرولز:** 38 في CIA (بدون Levels) — مقابل 142 + `@everyone` في bleed؛ منها 84 رتبة بدون صلاحيات و27 عليها Admin.
- **الأمان:** Special بدون Admin في CIA (عكس bleed).

---

## 7) ملاحظات

- المعلومات دي تجمعت عبر تحليل + قراءة — **مفيش أي كتابة في روم ولا تعديل على حاجة** من جوه.
- مصفوفة الصلاحيات الكاملة لكل الرتب: [bleed-roles-permissions.md](./bleed-roles-permissions.md).
- صلاحيات كل رتبة داخل كل روم (overwrites): [bleed-channel-permissions.md](./bleed-channel-permissions.md).
- إعدادات AutoMod الكاملة (7 قواعد + الاستثناءات + الكلمات): [bleed-automod.md](./bleed-automod.md).
- الأرقام بتتغير مع الوقت (الأونلاين خصوصًا).
- أي رقم جديد لازم نتحقق منه قبل الاستخدام في التنفيذ.

---

**الملف ده جامع لكل اللي جمعناه عن سيرفر bleed حتى الآن.**
