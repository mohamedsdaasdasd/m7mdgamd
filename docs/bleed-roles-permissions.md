# bleed — مصفوفة صلاحيات كل الرتب (قراءة فقط)

> **الهدف:** توثيق صلاحيات كل رتب سيرفر **bleed** عشان نبني هيكل صلاحيات CIA بشكل واعٍ، من غير تقليد أعمى.
> **طريقة الجمع:** قراءة بيانات الرتب من صفحة Roles settings ومن كائنات الرتب المحمّلة في صفحة السيرفر (Discord client) — **قراءة فقط، صفر تعديل**.
> **تاريخ القياس:** 8 ديسمبر 2026.
> **السيرفر:** bleed — `711340665132417066`.
> **الملفات المرتبطة:** [bleed-full-inventory.md](./bleed-full-inventory.md) · [bleed-channel-permissions.md](./bleed-channel-permissions.md)

---

## 1) الأرقام النهائية

| البند | العدد |
|-------|--------|
| الرتب (بدون `@everyone`) | **142** |
| إجمالي الإدخالات (مع `@everyone`) | **143** |
| رتب عليها **Administrator** | **27** |
| إدخالات عندها أي صلاحيات (منهم `@everyone`) | **59** |
| رتب **بدون أي صلاحيات** | **84** |
| بوتات | **36** |
| بوتات عندها **Administrator** | **17** |

### أهم 6 استنتاجات

1. **سلسلة القيادة العليا كلها Admin:** 10 رتب بشرية من `_` (أعلى رول) لحد `Special` كلها `Administrator` — مفيش تدرج حقيقي في الصلاحيات، كله Admin.
2. **`Special` في bleed عنده Administrator** — وده بالظبط اللي CIA قررت تعكسه: `Special` في CIA **بدون** Admin.
3. **رتب المستويات مش كوسمتيك:** `Eternals` / `Primals` / `Mortals` عندها Kick/Ban/Timeout/Mute/Deafen/Move + إدارة Threads/Events — **بدون** Administrator.
4. **كل رتب الألوان والألعاب والكوستم = 0 صلاحيات.** اللون في bleed مش صلاحية، وده نفس اتجاه CIA.
5. **رتب المنع = 0 صلاحيات:** `jailed` / `Muted` / `bypass` / `mod` / `Girls Verifier` كلها صفر، والمنع الفعلي بيحصل بـ **channel overwrites**.
6. **17 بوت عندهم Administrator** — دي نقطة خطر مش هنقلدها في CIA؛ كل بوت هياخد الحد الأدنى اللي محتاجه.

---

## 2) خريطة البتات (Permission Bits) المستخدمة

الصلاحيات في Discord بتتخزن كـ bitfield. دي البتات اللي ظهرت في رتب bleed:

```text
0  Create Invite              27 Manage Nicknames
1  Kick Members               28 Manage Roles
2  Ban Members                29 Manage Webhooks
3  Administrator              30 Manage Expressions
4  Manage Channels            31 Use Application Commands
5  Manage Server              32 Request to Speak
6  Add Reactions              33 Manage Events
7  View Audit Log             34 Manage Threads
8  Priority Speaker           35 Create Public Threads
9  Video                      36 Create Private Threads
10 View Channels              37 Use External Stickers
11 Send Messages              38 Send Messages in Threads
12 Send TTS Messages          39 Use Embedded Activities
13 Manage Messages            40 Timeout Members
14 Embed Links                41 View Monetization Analytics
15 Attach Files               42 Use Soundboard
16 Read Message History       43 Create Expressions
17 Mention Everyone           44 Create Events
18 Use External Emojis        45 Use External Sounds
19 View Server Insights       46 Send Voice Messages
20 Connect                    47 (غير مستخدم)
21 Speak                      48 Set Voice Channel Status
22 Mute Members               49 Send Polls
23 Deafen Members             50 Use External Apps
24 Move Members               51 Pin Messages
25 Use Voice Activity         52 Bypass Slowmode
26 Change Nickname
```

> **ملاحظة:** الـ bitfield الموجود في الجدول هو صلاحيات الرول **نفسه**. الصلاحيات الفعلية للعضو = `@everyone` + كل رولاته + overwrites الروم. يعني رول بـ 0 صلاحيات لسه بياخد صلاحيات `@everyone` الأساسية.

---

## 3) رتب الـ Administrator (27)

### 3.1 الرتب البشرية / الستاف (10)

| Pos | الرول | ملاحظات |
|-----|-------|---------|
| 142 | `_` | أعلى رول في السيرفر |
| 140 | `Consigliere` | 3 أعضاء |
| 139 | `خط بارليف` | 6 أعضاء — رول أيقونة |
| 138 | `Sentinel system` | 14 عضو — مش بوت (بدون bot tag) |
| 137 | `System` | 20 عضو |
| 136 | `Overlord` | 4 أعضاء |
| 135 | `Higher up` | 13 عضو |
| 134 | `Cartel` | 16 عضو |
| 133 | `Rogue` | 13 عضو |
| 132 | `Special` | 19 عضو — **Admin في bleed، وده اللي CIA بتغيّره** |

> `Security` (pos 141) هو البوت الوحيد اللي داخل في سلسلة القيادة العليا — متسجل في جدول البوتات تحت.

### 3.2 رتب البوتات (17)

كل الرتب دي عليها `Administrator` (وبعضها عنده صلاحيات إضافية لكنها غير مؤثرة عمليًا بعد Admin):

| الرول | Bot ID |
|-------|--------|
| `Security` | `651095740390834176` |
| `Wick` | `536991182035746816` |
| `greed` | `1149535834756874250` |
| `OwO` | `408785106942164992` |
| `Invite Tracker` | `720351927581278219` |
| `TagSpiderX` | `1449829657087316038` |
| `Sapphire` | `678344927997853742` |
| `Statbot` | `491769129318088714` |
| `bleed` | `1489314567669415986` |
| `Jockie Music` | `411916947773587456` |
| `Boogie` | `916775039263715349` |
| `Quark Logger` | `704802632660943089` |
| `ProBot ✨` | `282859044593598464` |
| `TempVoice` | `762217899355013120` |
| `Krypton` | `906085578909548554` |
| `Dyno` | `155149108183695360` |
| `Nova` | `1245727635536085032` |

**27 = 10 رتب بشرية + 17 رتبة بوت.**

---

## 4) رتب بصلاحيات بدون Administrator

### 4.1 رتب المستويات: `Eternals` / `Primals` / `Mortals`

دي رتب المستويات (Tatsu/Levels على الأرجح) — **مش كوسمتيك**. الفروق بينهم بسيطة، والقاسم المشترك إنهم عندهم حزمة مودريشن كاملة تقريبًا بدون Administrator.

| الصلاحية | Eternals (38) | Primals (14) | Mortals (4) |
|-----------|:---:|:---:|:---:|
| Create Invite | ✅ | — | ✅ |
| Kick Members | ✅ | ✅ | — |
| Ban Members | ✅ | — | — |
| Add Reactions | ✅ | ✅ | ✅ |
| View Audit Log | ✅ | ✅ | ✅ |
| Priority Speaker | ✅ | ✅ | ✅ |
| Video | ✅ | ✅ | ✅ |
| View Channels | ✅ | ✅ | ✅ |
| Send Messages | ✅ | ✅ | ✅ |
| Send TTS Messages | ✅ | ✅ | ✅ |
| Embed Links | ✅ | ✅ | ✅ |
| Attach Files | ✅ | ✅ | ✅ |
| Read Message History | ✅ | ✅ | ✅ |
| Use External Emojis | ✅ | ✅ | ✅ |
| View Server Insights | ✅ | ✅ | ✅ |
| Connect | ✅ | ✅ | ✅ |
| Speak | ✅ | ✅ | ✅ |
| Mute Members | ✅ | ✅ | ✅ |
| Deafen Members | ✅ | ✅ | ✅ |
| Move Members | ✅ | ✅ | ✅ |
| Use Voice Activity | ✅ | ✅ | ✅ |
| Change Nickname | ✅ | ✅ | ✅ |
| Manage Nicknames | ✅ | ✅ | ✅ |
| Manage Expressions | ✅ | ✅ | — |
| Use Application Commands | ✅ | ✅ | ✅ |
| Request to Speak | ✅ | ✅ | ✅ |
| Manage Events | ✅ | — | — |
| Manage Threads | ✅ | ✅ | ✅ |
| Create Public Threads | ✅ | ✅ | ✅ |
| Create Private Threads | ✅ | ✅ | ✅ |
| Use External Stickers | ✅ | ✅ | ✅ |
| Send Messages in Threads | ✅ | ✅ | ✅ |
| Use Embedded Activities | ✅ | ✅ | ✅ |
| Timeout Members | ✅ | ✅ | ✅ |
| Use Soundboard | ✅ | ✅ | ✅ |
| Create Expressions | ✅ | — | — |
| Create Events | ✅ | — | — |
| Use External Sounds | ✅ | ✅ | ✅ |
| Send Voice Messages | ✅ | ✅ | ✅ |
| Set Voice Channel Status | ✅ | ✅ | ✅ |
| Send Polls | ✅ | ✅ | ✅ |
| Pin Messages | ✅ | ✅ | ✅ |
| Bypass Slowmode | ✅ | ✅ | ✅ |

> **الخلاصة:** `Eternals` و`Primals` و`Mortals` عندهم صلاحيات كيك/بان/تايم أوت/ميوت/ديافن/موف + إدارة ثريدز وإيفنتس. لو حد منهم اتسرق حسابه، الخسارة كبيرة. CIA بدون Levels أصلًا، فالمشكلة دي مش موجودة.

### 4.2 `Booster` (رول البوستر — managed)

رول البريميوم (Booster) في bleed مش كوسمتيك بحت؛ عليه 20 صلاحية (بعضها فوق أساس `@everyone`):

```text
Create Invite · Add Reactions · Video · Embed Links · Attach Files · Read Message History
Use External Emojis · Speak · Use Voice Activity · Change Nickname · Use Application Commands
Request to Speak · Create Public Threads · Create Private Threads · Use External Stickers
Send Messages in Threads · Use Embedded Activities · Use Soundboard · Use External Sounds
Send Voice Messages
```

**مفيش Admin ومفيش مودريشن.** في CIA، `Patron` هيفضل كوسمتيك/لون فقط بدون الصلاحيات الزيادة دي.

### 4.3 `voice control` (8 صلاحيات — صوت فقط)

```text
Video · Speak · Mute Members · Deafen Members · Move Members
Use Voice Activity · Use Soundboard · Use External Sounds
```

> رول إدارة الصوت: بيمنع/يحرك الناس في الفويس من غير أي صلاحيات كتابة أو Admin.

### 4.4 `saint` (7 صلاحيات — رول ثقة)

```text
View Channels · Send Messages · Connect · Use Voice Activity
Send Messages in Threads · Use Embedded Activities · Use Soundboard
```

### 4.5 رتب صلاحية واحدة (كوستم/ميديا)

| الرول | الصلاحية |
|-------|-----------|
| `Died.` | Attach Files |
| `Pic` | Attach Files |
| `gif` | Embed Links |

### 4.6 رتب بتكرر صلاحيات `@everyone` بالظبط

الرتب دي صلاحياتها **مطابقة لـ @everyone** (يعني مفيش صلاحية زيادة فعلية — غالبًا رتب لون/كوستم):

- `نيرف`
- `خليجي`
- `Karma's dolls`

### 4.7 `@everyone` (الخط الأساسي — 16 صلاحية)

```text
Create Invite · Add Reactions · Video · View Channels · Send Messages
Read Message History · Use External Emojis · Connect · Speak · Use Voice Activity
Change Nickname · Use Application Commands · Request to Speak
Use External Stickers · Use External Sounds · Send Voice Messages
```

**مفيش:** Administrator، Manage Server/Roles/Channels/Webhooks، Kick/Ban/Timeout،
Manage Messages/Threads، Mention Everyone، Embed Links، Attach Files،
Create/Manage Expressions، Manage Events، Priority Speaker، Mute/Deafen/Move.

---

## 5) بوتات بدون Administrator (19)

| الرول | الصلاحيات |
|-------|-----------|
| `DISBOARD.org` | Create Invite · Manage Channels · Embed Links |
| `GiveawayBot` | Add Reactions · Embed Links · Read Message History · Use External Emojis |
| `Make it a Quote` | Embed Links · Attach Files · Read Message History · Send Messages in Threads |
| `InviteLogger` | Create Invite · Manage Channels · Manage Server · Add Reactions · View Audit Log · Manage Messages · Embed Links · Attach Files · Manage Roles |
| `Color-Chan` | Manage Channels · Add Reactions · Manage Messages · Embed Links · Attach Files · Read Message History · Manage Roles · Send Messages in Threads |
| `Mimu` | Create Invite · Manage Channels · Manage Server · Add Reactions · View Channels · Send Messages · Manage Messages · Embed Links · Attach Files · Read Message History · Use External Emojis · Change Nickname · Manage Nicknames · Manage Roles · Manage Webhooks |
| `Fizbo` | Add Reactions · Embed Links · Attach Files · Read Message History · Use External Emojis · Manage Webhooks |
| `Keto` | Add Reactions · Manage Messages · Embed Links · Attach Files · Read Message History · Use External Emojis · Manage Expressions · Send Messages in Threads |
| `AutoReacter` | Add Reactions · View Audit Log · Manage Messages · Embed Links · Attach Files · Read Message History · Use External Emojis · Manage Expressions · Use External Stickers · Send Messages in Threads · Create Expressions |
| `StreakBot` | Add Reactions · View Audit Log · View Channels · Send Messages · Manage Messages · Embed Links · Attach Files · Read Message History · Mention Everyone · Use External Emojis · Manage Nicknames · Use Application Commands · Send Messages in Threads |
| `Ticket Tool` | Manage Channels · View Channels · Send Messages · Manage Messages · Embed Links · Attach Files · Read Message History · Manage Roles · Use Application Commands |
| `carl-bot` | Kick · Ban · Manage Channels · Manage Server · Add Reactions · View Audit Log · View Channels · Send Messages · Manage Messages · Embed Links · Attach Files · Read Message History · Mention Everyone · External Emojis · Connect · Speak · Mute · Change Nickname · Manage Nicknames · Manage Roles · Manage Webhooks · Manage Expressions |
| `bleed system` | Send Messages · Embed Links · Move Members |
| `Clover` | Add Reactions · View Channels · Send Messages · Manage Messages · Embed Links · Attach Files · Read Message History · Mention Everyone · External Emojis · Manage Webhooks · Use App Commands · Manage Threads · Create Public/Private Threads · Send Messages in Threads |
| `.fmbot` | Add Reactions · View Channels · Send Messages · Embed Links · Attach Files · Use External Emojis · Manage Webhooks · Send Messages in Threads |
| `StickyBot` | Add Reactions · View Channels · Send Messages · Embed Links · Attach Files · Read Message History · Use External Emojis · Manage Webhooks · Use External Stickers |
| `Tatsu` | Send Messages · Send TTS · Manage Messages · Embed Links · Attach Files · Use App Commands · Manage Threads · Create Public/Private Threads · Send Messages in Threads |
| `MarriageBot` | Send Messages · Embed Links · Attach Files |
| `NotSoBot` | Create Invite · Kick · Ban · Manage Channels · Manage Server · Add Reactions · View Audit Log · View Channels · Send Messages · Manage Messages · Embed Links · Attach Files · Read Message History · External Emojis · Connect · Speak · Mute · Deafen · Move · VAD · Change Nickname · Manage Nicknames · Manage Roles · Manage Webhooks · Manage Expressions · External Stickers · Send in Threads · Timeout · Send Voice Messages · **Bypass Slowmode** |

> **ملاحظة:** `Color-Chan` عنده `Manage Roles` (طبيعي لتوزيع الألوان)، و`TempVoice`/`Quark`/`Boogie`/`Fizbo`/`StickyBot` عندهم صلاحيات أعلى من اللازم في bleed — في CIA هنمنح كل بوت الحد الأدنى.

---

## 6) الرتب الـ 84 اللي بدون أي صلاحيات

دول كلهم `permissions = 0` (بياخدوا صلاحيات `@everyone` الأساسية بس):

### 6.1 رتب المنع/الوصول (6)

`jailed` · `Muted` · `muted` · `bypass` · `mod` · `Girls Verifier`

> **مهم:** `bypass` و`jailed` و`Muted` كلهم 0. المنع بيتم من خلال **overwrites الروم** (deny Send Messages/Connect/Speak)، مش من صلاحيات الرول. وده نفس اللي CIA هتعمله مع `Detained`.

### 6.2 رتب الألوان (17 = 15 رول + 2 فاصل)

`Light blue gradient` · `pink gradient` · `white gradient` · `red gradient` · `blue gradient` · `Violet gradient` · `green gradient` · `black gradient` (×2) · `yellow gradient` · `light pink gradient` · `light red gradient` · `white gradient` (×2) · `baby pink gradient` · `light Yellow gradient`

+ فاصلين `==colors==`.

### 6.3 رتب الألعاب (13)

`Brawlhalla` · `League of Legends` · `Roblox` · `Osu` · `GTA V` · `Other games` · `Valorant` · `Minecraft` · `Fortnite` · `Terraria` · `Hollow Knight` · `Silksong` · `Genshin Impact`

### 6.4 رتب Merch (10 = 9 رول + فاصل)

`Royal blood.` · `Bloody.` · `Scarlet.` · `Vampire.` · `Serial Killer.` · `Crimson.` · `Rotten.` · `Angels` · `حشاش`

+ فاصل `==Merch roles==`.

### 6.5 رتب البوسترز/الكوستم (16 = 15 رول + فاصل)

`Mory` · `mo's feet lovers` · `لو معاك الرول بلوتو بيحبك` · `Maro's homies` · `انا عايز اتجوز` · `الكوكي` · `south` · `عتبة السلم` · `zzzzzzzzz` · `نظام التعويضات` · `اخواتي` · `دادي` · `وزير العدل الأمريكي` · `حونشايه` · `exo`

+ فاصل `== boosters roles ==`.

### 6.6 رتب Utility/Pings (4)

`gw pings` · `chat revive` · `Streak reminder` · `bad boy`

### 6.7 رتب كوستم/ستاتوس (13)

`Kitty Kat` · `ءءءءءءءءءءءءء` · `دكتاتور+` · `Shit post` · `DR DOOM` · `هنى loves you` · `tel aviv` · `goat` · `.//` · `Shirou` · `HeartBeat.` · `𝕽𝖊𝖙𝖞` · `عنتيل المحلة`

### 6.8 رتب ستاتوس بـ 0 صلاحيات (2)

`Dracu` · `Up Heavens.`

### 6.9 فواصل متفرقة (3)

`==================` · `==bots==` · `==custom==`

**الإجمالي: 6 + 17 + 13 + 10 + 16 + 4 + 13 + 2 + 3 = 84 رول.**

---

## 7) إيه اللي هيُستخدم في CIA v0.4

| bleed | CIA v0.4 | القرار |
|-------|----------|--------|
| 10 رتب بشرية Admin فوق بعض | 8 رتب بدون ألوان، Admin لـ Overseer/Director بس | تبسيط + تقليل خطر |
| `Special` Admin | `Special` بدون Admin | **عكس bleed** (مقصود) |
| `Eternals/Primals/Mortals` بحزمة مودريشن | مفيش Levels | إلغاء الليفلز بالكامل |
| 15 لون + 13 لعبة + كوستم = 0 | 26 رول ملون = 0 | نفس المبدأ |
| `jailed/Muted/bypass` = 0 + overwrites | `Detained` = 0 + overwrites | نفس المبدأ |
| 17 بوت Admin | 7 بوتات بالحد الأدنى | تقليل الصلاحيات |
| `Booster` بـ 20 صلاحية | `Patron` كوسمتيك/لون | تبسيط |
| `@everyone` 16 صلاحية | نفس الأساسيات | متوافق |

### توزيع البوتات المقترح لـ CIA (الحد الأدنى)

| البوت | أقل صلاحيات محتاجة (مقترح) | ملاحظة من bleed |
|-------|------------------------------|------------------|
| **Wick** | Kick/Ban/Timeout · Manage Messages · View Audit Log | bleed: Admin |
| **Quark** | View Audit Log · Manage Webhooks | bleed: Admin + Kick/Ban/Manage Server/Timeout |
| **Boogie** | Connect · Speak · Embed Links · Attach Files | bleed: Admin |
| **Color-Chan** | Manage Roles · Manage Messages | bleed: Manage Channels/Roles/Messages |
| **TempVoice** | Manage Channels · Move Members | bleed: Admin |
| **StickyBot** | Manage Webhooks · Send Messages · Embed Links | bleed: Manage Webhooks + basics |
| **Fizbo** | Manage Webhooks · Send Messages · Embed Links | bleed: Manage Webhooks + basics |

> بعض البوتات بتحتاج Admin وقت الإعداد فقط. لو البوت بيشتغل بدون Admin، نمنحه الحد الأدنى من الأول؛ ولو محتاج Admin للإعداد، نمنحه مؤقتًا ونشيله بعدين — بموافقة صريحة.

---

## 8) منهجية التحقق

- البيانات اتقرأت من كائنات الرتب في صفحة Roles settings (role objects: `id`, `name`, `permissions`, `position`, `managed`, `tags.bot_id`).
- اتأكدنا من عينة يدويًا من واجهة الصلاحيات: `Muted` = كل حاجة false، `mod` = كل حاجة false، `bypass` = كل حاجة false.
- 84 رول اتأكد إن الـ bitfield بتاعهم = `0` بالظبط.
- الأرقام دي بتتغير لو حد عدّل الرتب؛ الأعضاء/الأونلاين بيتغيروا مع الوقت.
- **مفيش أي كتابة أو تعديل أو إرسال في Discord أثناء الجمع.**

---

**آخر تحديث:** 8 ديسمبر 2026 — جمع الصلاحيات مكتمل.
