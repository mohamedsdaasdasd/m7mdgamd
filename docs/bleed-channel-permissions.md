# bleed — صلاحيات كل رتبة داخل كل روم (Channel Overwrites)

> **الهدف:** توثيق مين بيشوف/يكتب/يتكلم في كل روم في سيرفر **bleed** — اسم الروم + اسم الرتبة + الصلاحيات + فايدتها العملية.
> **+ صلاحيات كل رتبة نفسها** (الـ role permissions الأساسية) عشان الصورة تبقى كاملة في ملف واحد.
> **طريقة الجمع:** قراءة كائنات الرتب والقنوات من Discord client (Browse Channels + Roles settings) — **قراءة فقط، صفر تعديل**.
> **نطاق الرؤية:** الجمع من حسابك الحالي — أي قناة مخفية عن الحساب بالكامل مش هتظهر في القايمة. الرتب كلها ظاهرة من صفحة Roles.
> **تاريخ القياس:** 8 ديسمبر 2026.
> **السيرفر:** bleed — `711340665132417066`.
> **الملفات المرتبطة:** [bleed-roles-permissions.md](./bleed-roles-permissions.md) · [bleed-full-inventory.md](./bleed-full-inventory.md)

---

## 1) الأرقام النهائية

| البند | العدد |
|-------|--------|
| الرتب (مع `@everyone`) | **143** |
| الرومات/الكاتيجوريهات المقروءة | **72** |
| رومات نصية | **47** |
| رومات إعلانات | **4** |
| رومات صوتية | **10** |
| كاتيجوريهات | **11** |
| إجمالي الـoverwrites | **325** |
| رومات عليها overwrites | **70** |
| رومات بدون overwrites | **2** |
| رتب عندها صلاحيات أساسية | **59** (منهم `@everyone`) |
| رتب بدون أي صلاحيات أساسية | **84** |
| رتب عليها Administrator | **27** (10 بشرية + 17 بوت) |
| أنواع الـoverwrites | **Role فقط (type 0)** — مفيش overwrite لعضو بعينه |

> **مهم:** كل الأرقام دي من قراءة الواجهة الحالية. لو حد عدّل رتبة أو روم بعد القياس، الأرقام تتغير.

---

## 2) خريطة البتات (Permission Bits)

الصلاحيات بتتخزن كـ bitfield. دي البتات اللي ظهرت في bleed:

```text
 0  Create Invite
 1  Kick Members
 2  Ban Members
 3  Administrator
 4  Manage Channels
 5  Manage Server
 6  Add Reactions
 7  View Audit Log
 8  Priority Speaker
 9  Video
10  View Channels
11  Send Messages
12  Send TTS Messages
13  Manage Messages
14  Embed Links
15  Attach Files
16  Read Message History
17  Mention Everyone
18  Use External Emojis
19  View Server Insights
20  Connect
21  Speak
22  Mute Members
23  Deafen Members
24  Move Members
25  Use Voice Activity
26  Change Nickname
27  Manage Nicknames
28  Manage Roles
29  Manage Webhooks
30  Manage Expressions
31  Use Application Commands
32  Request to Speak
33  Manage Events
34  Manage Threads
35  Create Public Threads
36  Create Private Threads
37  Use External Stickers
38  Send Messages in Threads
39  Use Embedded Activities
40  Timeout Members
41  View Monetization Analytics
42  Use Soundboard
43  Create Expressions
44  Create Events
45  Use External Sounds
46  Send Voice Messages
48  Set Voice Channel Status
49  Send Polls
50  Use External Apps
51  Pin Messages
52  Bypass Slowmode

48 = Set Voice Channel Status   49 = Send Polls   50 = Use External Apps
51 = Pin Messages              52 = Bypass Slowmode
```

> **ملاحظة:** الـbitfield بتاع الرتبة هو صلاحياتها الأساسية فقط. الصلاحيات الفعلية للعضو = `@everyone` + كل رولاته + overwrites الروم.

---

## 3) صلاحيات كل رتبة (Role Permissions الأساسية)

دي صلاحيات الرتبة **نفسها** (قبل أي overwrites). الرتب اللي مش مذكورة هنا = **0 صلاحيات**.

| الرتبة | ID | Pos | النوع | Administrator؟ | الصلاحيات (59 رتبة) |
|-------|----|-----|-------|----------------|------------------------------------------|
| `_` | `1523472022154510407` | 142 | إنسان | ✅ | Administrator |
| `Security` | `1399814307696480347` | 141 | بوت | ✅ | Administrator |
| `Consigliere` | `1513812671064051752` | 140 | إنسان | ✅ | Administrator |
| `خط بارليف` | `1512169525238436042` | 139 | إنسان | ✅ | Administrator |
| `Sentinel system` | `1401292039253135411` | 138 | إنسان | ✅ | Administrator |
| `System` | `1520468426735222854` | 137 | إنسان | ✅ | Administrator |
| `Overlord` | `1575207433901441116` | 136 | إنسان | ✅ | Administrator |
| `Higher up` | `1525435179924062238` | 135 | إنسان | ✅ | Administrator |
| `Cartel` | `1511284999351959574` | 134 | إنسان | ✅ | Administrator |
| `Rogue` | `1526302993647931566` | 133 | إنسان | ✅ | Administrator |
| `Special` | `1513634896143450163` | 132 | إنسان | ✅ | Administrator |
| `Eternals` | `1489235364270047453` | 131 | إنسان | — | Create Invite · Kick Members · Ban Members · Add Reactions · View Audit Log · Priority Speaker · Video · View Channels · Send Messages · Send TTS Messages · Embed Links · Attach Files · Read Message History · Use External Emojis · View Server Insights · Connect · Speak · Mute Members · Deafen Members · Move Members · Use Voice Activity · Change Nickname · Manage Nicknames · Manage Expressions · Use Application Commands · Request to Speak · Manage Events · Manage Threads · Create Public Threads · Create Private Threads · Use External Stickers · Send Messages in Threads · Use Embedded Activities · Timeout Members · Use Soundboard · Create Expressions · Create Events · Use External Sounds · Send Voice Messages · Set Voice Channel Status · Send Polls · Pin Messages · Bypass Slowmode |
| `Primals` | `1489180272489660557` | 130 | إنسان | — | Kick Members · Add Reactions · View Audit Log · Priority Speaker · Video · View Channels · Send Messages · Send TTS Messages · Embed Links · Attach Files · Read Message History · Use External Emojis · View Server Insights · Connect · Speak · Mute Members · Deafen Members · Move Members · Use Voice Activity · Change Nickname · Manage Nicknames · Manage Expressions · Use Application Commands · Request to Speak · Manage Threads · Create Public Threads · Create Private Threads · Use External Stickers · Send Messages in Threads · Use Embedded Activities · Timeout Members · Use Soundboard · Use External Sounds · Send Voice Messages · Set Voice Channel Status · Send Polls · Pin Messages · Bypass Slowmode |
| `Mortals` | `1542238951899791522` | 129 | إنسان | — | Create Invite · Add Reactions · View Audit Log · Priority Speaker · Video · View Channels · Send Messages · Send TTS Messages · Embed Links · Attach Files · Read Message History · Use External Emojis · View Server Insights · Connect · Speak · Mute Members · Deafen Members · Move Members · Use Voice Activity · Change Nickname · Manage Nicknames · Manage Threads · Create Public Threads · Create Private Threads · Use External Stickers · Send Messages in Threads · Use Embedded Activities · Timeout Members · Use Soundboard · Use External Sounds · Send Voice Messages · Set Voice Channel Status · Send Polls · Pin Messages · Bypass Slowmode |
| `voice control` | `1489278463805231287` | 126 | إنسان | — | Video · Speak · Mute Members · Deafen Members · Move Members · Use Voice Activity · Use Soundboard · Use External Sounds |
| `Booster` | `1388599746624753814` | 124 | بوستر | — | Create Invite · Add Reactions · Video · Embed Links · Attach Files · Read Message History · Use External Emojis · Speak · Use Voice Activity · Change Nickname · Use Application Commands · Request to Speak · Create Public Threads · Create Private Threads · Use External Stickers · Send Messages in Threads · Use Embedded Activities · Use Soundboard · Use External Sounds · Send Voice Messages |
| `نيرف` | `1576294762657357834` | 122 | إنسان | — | Create Invite · Add Reactions · Video · View Channels · Send Messages · Read Message History · Use External Emojis · Connect · Speak · Use Voice Activity · Change Nickname · Use Application Commands · Request to Speak · Use External Stickers · Use External Sounds · Send Voice Messages |
| `Karma's dolls` | `1570403654580830229` | 114 | إنسان | — | Create Invite · Add Reactions · Video · View Channels · Send Messages · Read Message History · Use External Emojis · Connect · Speak · Use Voice Activity · Change Nickname · Use Application Commands · Request to Speak · Use External Stickers · Use External Sounds · Send Voice Messages |
| `Died.` | `1405316130171654256` | 97 | إنسان | — | Attach Files |
| `Pic` | `1388686059369533482` | 73 | إنسان | — | Attach Files |
| `gif` | `1388935226646073587` | 72 | إنسان | — | Embed Links |
| `saint` | `1388632355647914034` | 67 | إنسان | — | View Channels · Send Messages · Connect · Use Voice Activity · Send Messages in Threads · Use Embedded Activities · Use Soundboard |
| `Wick` | `1510260166715642048` | 64 | بوت | ✅ | Administrator |
| `greed` | `1504060940340166729` | 63 | بوت | ✅ | Administrator |
| `DISBOARD.org` | `1388597024919654461` | 62 | بوت | — | Create Invite · Manage Channels · Embed Links |
| `GiveawayBot` | `1396919312362504297` | 61 | بوت | — | Add Reactions · Embed Links · Read Message History · Use External Emojis |
| `OwO` | `1404081450206105682` | 60 | بوت | ✅ | Administrator · Add Reactions · Attach Files · Read Message History · Use External Emojis · Use Application Commands · Send Messages in Threads |
| `Make it a Quote` | `1410529356027269216` | 59 | بوت | — | Embed Links · Attach Files · Read Message History · Send Messages in Threads |
| `InviteLogger` | `1418759391280234528` | 58 | بوت | — | Create Invite · Manage Channels · Manage Server · Add Reactions · View Audit Log · Manage Messages · Embed Links · Attach Files · Manage Roles |
| `Invite Tracker` | `1429818734004146249` | 57 | بوت | ✅ | Kick Members · Ban Members · Administrator · Manage Channels · Manage Server · Add Reactions · Embed Links · Attach Files · Read Message History · Use External Emojis · Manage Roles |
| `Color-Chan` | `1430753690855149790` | 56 | بوت | — | Manage Channels · Add Reactions · Manage Messages · Embed Links · Attach Files · Read Message History · Manage Roles · Send Messages in Threads |
| `Mimu` | `1443267072208535614` | 55 | بوت | — | Create Invite · Manage Channels · Manage Server · Add Reactions · View Channels · Send Messages · Manage Messages · Embed Links · Attach Files · Read Message History · Use External Emojis · Change Nickname · Manage Nicknames · Manage Roles · Manage Webhooks |
| `Fizbo` | `1449965332344344748` | 54 | بوت | — | Add Reactions · Embed Links · Attach Files · Read Message History · Use External Emojis · Manage Webhooks |
| `Keto` | `1467556958839116099` | 53 | بوت | — | Add Reactions · Manage Messages · Embed Links · Attach Files · Read Message History · Use External Emojis · Manage Expressions · Send Messages in Threads |
| `TagSpiderX` | `1486266634355343412` | 52 | بوت | ✅ | Administrator |
| `Sapphire` | `1487079562826223757` | 51 | بوت | ✅ | Kick Members · Ban Members · Administrator · Manage Channels · Manage Server · Add Reactions · View Audit Log · Manage Messages · Embed Links · Attach Files · Read Message History · Mention Everyone · Use External Emojis · Mute Members · Change Nickname · Manage Nicknames · Manage Roles · Manage Webhooks · Manage Expressions · Timeout Members |
| `Statbot` | `1489238966677798994` | 36 | بوت | ✅ | Administrator · Manage Channels · Embed Links · Attach Files · Read Message History · Manage Roles · Send Messages in Threads |
| `bleed` | `1497671625661874290` | 35 | بوت | ✅ | Administrator |
| `Jockie Music` | `1497936826055266356` | 34 | بوت | ✅ | Administrator |
| `AutoReacter` | `1504102577921458219` | 33 | بوت | — | Add Reactions · View Audit Log · Manage Messages · Embed Links · Attach Files · Read Message History · Use External Emojis · Manage Expressions · Use External Stickers · Send Messages in Threads · Create Expressions |
| `StreakBot` | `1510653552949858454` | 32 | بوت | — | Add Reactions · View Audit Log · View Channels · Send Messages · Manage Messages · Embed Links · Attach Files · Read Message History · Mention Everyone · Use External Emojis · Manage Nicknames · Use Application Commands · Send Messages in Threads |
| `Boogie` | `1517268811630379289` | 31 | بوت | ✅ | Administrator · Add Reactions · Send Messages · Embed Links · Attach Files · Read Message History · Use External Emojis · Connect · Speak · Move Members · Change Nickname |
| `Quark Logger` | `1518536491318382715` | 30 | بوت | ✅ | Kick Members · Ban Members · Administrator · Manage Server · View Audit Log · View Channels · Send Messages · Embed Links · Attach Files · Read Message History · Use External Emojis · Manage Webhooks · Send Messages in Threads · Timeout Members |
| `ProBot ✨` | `1520365651686981697` | 29 | بوت | ✅ | Create Invite · Kick Members · Ban Members · Administrator · Manage Channels · Manage Server · View Audit Log · Change Nickname · Manage Nicknames · Manage Roles · Manage Webhooks · Manage Expressions |
| `TempVoice` | `1520485208388927589` | 28 | بوت | ✅ | Create Invite · Administrator · Manage Channels · View Channels · Send Messages · Embed Links · Attach Files · Use External Emojis · Connect · Speak · Move Members · Manage Roles · Manage Webhooks · Manage Threads · Create Public Threads · Create Private Threads · Send Messages in Threads |
| `Ticket Tool` | `1520485247219662948` | 27 | بوت | — | Manage Channels · View Channels · Send Messages · Manage Messages · Embed Links · Attach Files · Read Message History · Manage Roles · Use Application Commands |
| `carl-bot` | `1520831133762322537` | 26 | بوت | — | Kick Members · Ban Members · Manage Channels · Manage Server · Add Reactions · View Audit Log · View Channels · Send Messages · Manage Messages · Embed Links · Attach Files · Read Message History · Mention Everyone · Use External Emojis · Connect · Speak · Mute Members · Change Nickname · Manage Nicknames · Manage Roles · Manage Webhooks · Manage Expressions |
| `bleed system` | `1521791687737999393` | 25 | بوت | — | Send Messages · Embed Links · Move Members |
| `Clover` | `1541810841303781416` | 24 | بوت | — | Add Reactions · View Channels · Send Messages · Manage Messages · Embed Links · Attach Files · Read Message History · Mention Everyone · Use External Emojis · Manage Webhooks · Use Application Commands · Manage Threads · Create Public Threads · Create Private Threads · Send Messages in Threads |
| `.fmbot` | `1531434360874733741` | 23 | بوت | — | Add Reactions · View Channels · Send Messages · Embed Links · Attach Files · Use External Emojis · Manage Webhooks · Send Messages in Threads |
| `Krypton` | `1534313050985861272` | 22 | بوت | ✅ | Administrator |
| `StickyBot` | `1524744956986523650` | 21 | بوت | — | Add Reactions · View Channels · Send Messages · Embed Links · Attach Files · Read Message History · Use External Emojis · Manage Webhooks · Use External Stickers |
| `Dyno` | `1536877969899917365` | 20 | بوت | ✅ | Create Invite · Kick Members · Ban Members · Administrator · Manage Channels · Manage Server · View Audit Log · View Channels · Send Messages · Manage Messages · Embed Links · Read Message History · Use External Emojis · Connect · Speak · Move Members · Use Voice Activity · Change Nickname · Manage Nicknames · Manage Roles · Manage Webhooks · Manage Expressions · Use External Stickers · Send Messages in Threads · Timeout Members |
| `Tatsu` | `1549955517886242980` | 16 | بوت | — | Send Messages · Send TTS Messages · Manage Messages · Embed Links · Attach Files · Use Application Commands · Manage Threads · Create Public Threads · Create Private Threads · Send Messages in Threads |
| `Nova` | `1552819058846474323` | 14 | بوت | ✅ | Create Invite · Kick Members · Ban Members · Administrator · Manage Channels · Manage Server · View Audit Log · Change Nickname · Manage Nicknames · Manage Roles · Manage Webhooks · Manage Expressions |
| `MarriageBot` | `1555905360273871000` | 13 | بوت | — | Send Messages · Embed Links · Attach Files |
| `NotSoBot` | `1564746220449308733` | 12 | بوت | — | Create Invite · Kick Members · Ban Members · Manage Channels · Manage Server · Add Reactions · View Audit Log · View Channels · Send Messages · Manage Messages · Embed Links · Attach Files · Read Message History · Use External Emojis · Connect · Speak · Mute Members · Deafen Members · Move Members · Use Voice Activity · Change Nickname · Manage Nicknames · Manage Roles · Manage Webhooks · Manage Expressions · Use External Stickers · Send Messages in Threads · Timeout Members · Send Voice Messages · Bypass Slowmode |
| `خليجي` | `1575157110889648310` | 2 | إنسان | — | Create Invite · Add Reactions · Video · View Channels · Send Messages · Read Message History · Use External Emojis · Connect · Speak · Use Voice Activity · Change Nickname · Use Application Commands · Request to Speak · Use External Stickers · Use External Sounds · Send Voice Messages |
| `@everyone` | `711340665132417066` | 0 | @everyone | — | Create Invite · Add Reactions · Video · View Channels · Send Messages · Read Message History · Use External Emojis · Connect · Speak · Use Voice Activity · Change Nickname · Use Application Commands · Request to Speak · Use External Stickers · Use External Sounds · Send Voice Messages |

### الرتب الـ84 اللي بدون أي صلاحيات أساسية

كل دول `permissions = 0` — بياخدوا صلاحيات `@everyone` الأساسية بس، وأي منع/سماح ليهم بييجي من overwrites الروم:

`Dracu` · `Up Heavens.` · `Girls Verifier` · `mod` · `== boosters roles ==` · `Mory` · `mo's feet lovers` · `لو معاك الرول بلوتو بيحبك` · `Maro's homies` · `انا عايز اتجوز` · `الكوكي` · `south` · `عتبة السلم` · `zzzzzzzzz` · `نظام التعويضات` · `اخواتي` · `دادي` · `وزير العدل الأمريكي` · `حونشايه` · `exo` · `==Merch roles==` · `Royal blood.` · `Bloody.` · `Scarlet.` · `Vampire.` · `Serial Killer.` · `Crimson.` · `Rotten.` · `Angels` · `حشاش` · `==colors==` · `Light blue gradient` · `pink gradient` · `white gradient` · `red gradient` · `blue gradient` · `Violet gradient` · `green gradient` · `black gradient` · `black gradient` · `yellow gradient` · `light pink gradient` · `light red gradient` · `white gradient` · `baby pink gradient` · `light Yellow gradient` · `==colors==` · `jailed` · `Muted` · `bypass` · `==================` · `gw pings` · `chat revive` · `Streak reminder` · `bad boy` · `==bots==` · `==custom==` · `Brawlhalla` · `League of Legends` · `Roblox` · `Osu` · `GTA V` · `Other games` · `Valorant` · `Minecraft` · `Fortnite` · `Terraria` · `Hollow Knight` · `Silksong` · `Genshin Impact` · `Kitty Kat` · `ءءءءءءءءءءءءء` · `دكتاتور+` · `Shit post` · `DR DOOM` · `هنى loves you` · `tel aviv` · `goat` · `.//` · `Shirou` · `HeartBeat.` · `𝕽𝖊𝖙𝖞` · `عنتيل المحلة` · `muted`

> ده يفسر ليه `jailed` و`Muted` و`bypass` عندهم 0 صلاحيات — المنع الفعلي بيتم من **overwrites الروم**، مش من الرتبة.

---

## 4) إزاي بنقرأ الجدول اللي جاي

- **Allow** = صلاحيات بتتفتح للرتبة **جوه الروم ده**.
- **Deny** = صلاحيات بتتقفل للرتبة **جوه الروم ده** — و**الـDeny بيكسب** لو نفس الصلاحية موجودة في Allow.
- **الفايدة داخل الروم** = ترجمة عملية مختصرة للـAllow/Deny (مش نص رسمي من ديسكورد).
- **الوراثة:** الروم المتزامن مع الكاتيجوري بياخد نفس overwrites الكاتيجوري. لو الجدولين متطابقين، مكتوب "متزامن".
- **@everyone** هو الأساس — أي صلاحية مش ممنوعة عليه بتكون متاحة لأي عضو، إلا لو رتبة تانية ليها Deny.
- **Administrator** بيتخطى كل الـoverwrites — أي رتبة فيها Admin شايفة وعاملة كل حاجة في كل روم.

---

## 5) خريطة الرومات

| الروم/الكاتيجوري | النوع | الأب | Overwrites | الوصول العام |
|------------------|-------|------|-----------|----------------|
| # rules | نصي | — | 3 | قراءة فقط للعامة |
| # automod | نصي | — | 5 | مخفي عن العامة |
| # wsg | نصي | — | 6 | مخفي عن العامة |
| # dirty-talk | نصي | — | 2 | مخفي عن العامة |
| # dsc | نصي | — | 3 | مخفي عن العامة |
| 📁 Like, Moderate? | كاتيجوري | — | 6 | مخفي عن العامة |
| 🔊 @;Bleed/127.0.0.1 | صوتي | Like, Moderate? | 6 | مخفي عن العامة |
| 🔊 Lutanics. | صوتي | Like, Moderate? | 6 | مخفي عن العامة |
| # news | نصي | Like, Moderate? | 6 | مخفي عن العامة |
| # bleeding | نصي | Like, Moderate? | 6 | مخفي عن العامة |
| # bump | نصي | Like, Moderate? | 6 | مخفي عن العامة |
| # proof | نصي | Like, Moderate? | 6 | مخفي عن العامة |
| 📁 handling | كاتيجوري | — | 3 | مخفي عن العامة |
| 📁 Check This. | كاتيجوري | — | 1 | افتراضي زي @everyone |
| 📢 announcements | إعلانات | Check This. | 3 | قراءة فقط للعامة |
| 📢 shitposts | إعلانات | Check This. | 6 | الوصول الافتراضي |
| 📢 gws | إعلانات | Check This. | 2 | قراءة فقط للعامة |
| # boosters | نصي | Check This. | 4 | قراءة فقط للعامة |
| # colors | نصي | Check This. | 3 | قراءة فقط للعامة |
| # roles | نصي | Check This. | 3 | قراءة فقط للعامة |
| # server | نصي | Check This. | 7 | مخفي عن العامة |
| 📁 Like, do u have a Keyboard? | كاتيجوري | — | 3 | الوصول الافتراضي |
| # chatting | نصي | Like, do u have a Keyboard? | 7 | الوصول الافتراضي |
| # systemization | نصي | Like, do u have a Keyboard? | 5 | الوصول الافتراضي |
| # face-reveals | نصي | Like, do u have a Keyboard? | 3 | الوصول الافتراضي |
| # art | نصي | Like, do u have a Keyboard? | 3 | الوصول الافتراضي |
| # streaks | نصي | Like, do u have a Keyboard? | 3 | الوصول الافتراضي |
| # games | نصي | Like, do u have a Keyboard? | 4 | الوصول الافتراضي |
| 📁 Share your tastes. | كاتيجوري | — | 0 | افتراضي زي @everyone |
| # 𝗉𝗅𝖺𝗒𝗅𝗂𝗌𝗍 | نصي | Share your tastes. | 3 | الوصول الافتراضي |
| # 𝗌𝗎𝗀𝗀𝖾𝗌𝗍 | نصي | Share your tastes. | 3 | الوصول الافتراضي |
| 📁 Got a Problem? | كاتيجوري | — | 1 | افتراضي زي @everyone |
| # ticket | نصي | Got a Problem? | 3 | قراءة فقط للعامة |
| 📁 create your own | كاتيجوري | — | 0 | افتراضي زي @everyone |
| 🔊 click me | صوتي | create your own | 2 | قراءة فقط للعامة |
| # control | نصي | create your own | 2 | قراءة فقط للعامة |
| 📁 Got a Mic? | كاتيجوري | — | 4 | قراءة فقط للعامة |
| 🔊 Angels | صوتي | Got a Mic? | 3 | مخفي عن العامة |
| 🔊 Eclipse ; | صوتي | Got a Mic? | 4 | الوصول الافتراضي |
| 🔊 Sinister ; | صوتي | Got a Mic? | 4 | الوصول الافتراضي |
| 🔊 Creative ; | صوتي | Got a Mic? | 4 | الوصول الافتراضي |
| 📁 Server Logs | كاتيجوري | — | 7 | مخفي عن العامة |
| # log-vjoin-vleave | نصي | Server Logs | 7 | مخفي عن العامة |
| # log-join-leave | نصي | Server Logs | 8 | مخفي عن العامة |
| # log-ban-unban | نصي | Server Logs | 6 | مخفي عن العامة |
| # log-kick | نصي | Server Logs | 7 | مخفي عن العامة |
| # log-tmute-tunmute | نصي | Server Logs | 8 | مخفي عن العامة |
| # log-messages | نصي | Server Logs | 8 | مخفي عن العامة |
| # logs-roles-perms | نصي | Server Logs | 7 | مخفي عن العامة |
| # log-images | نصي | Server Logs | 8 | مخفي عن العامة |
| # log-nicknames | نصي | Server Logs | 8 | مخفي عن العامة |
| # logs-roles-members | نصي | Server Logs | 8 | مخفي عن العامة |
| # log-invites | نصي | Server Logs | 6 | مخفي عن العامة |
| # 𝗅𝗈𝗀-𝖺𝖽𝖽-𝗋𝖾𝗆𝗈𝗏𝖾-𝖾𝗆𝗈𝗃𝗂 | نصي | Server Logs | 7 | مخفي عن العامة |
| # شايفك-يبتاع-الفينكورد-يبن-الفاجره | نصي | Server Logs | 7 | مخفي عن العامة |
| # ticket-transcripts | نصي | Server Logs | 7 | مخفي عن العامة |
| # log-tickets | نصي | Server Logs | 7 | مخفي عن العامة |
| # log-channels | نصي | Server Logs | 8 | مخفي عن العامة |
| # security | نصي | Server Logs | 7 | مخفي عن العامة |
| # moderation-log | نصي | Server Logs | 8 | مخفي عن العامة |
| # nova-logs | نصي | Server Logs | 6 | مخفي عن العامة |
| 📁 archive | كاتيجوري | — | 1 | مخفي عن العامة |
| # voiceless | نصي | archive | 4 | مخفي عن العامة |
| 📢 game-role | إعلانات | archive | 3 | مخفي عن العامة |
| # ideas | نصي | archive | 3 | مخفي عن العامة |
| 📁 underground | كاتيجوري | — | 2 | مخفي عن العامة |
| 🔊 2 lesbians;1 | صوتي | underground | 2 | مخفي عن العامة |
| 🔊 عمر بيسب over ليج | صوتي | underground | 2 | مخفي عن العامة |
| 🔊 2 lesbians;3 | صوتي | underground | 2 | مخفي عن العامة |
| # news | نصي | underground | 2 | مخفي عن العامة |
| # السجن | نصي | underground | 3 | مخفي عن العامة |
| # cmd | نصي | underground | 2 | مخفي عن العامة |

---

## 6) التفاصيل — كل روم وكل رتبة

**الرومات اللي برّه أي كاتيجوري**

### # rules

**النوع:** نصي · **ID:** `1387962153851420672` · **الأب:** بدون كاتيجوري · **عدد الـoverwrites:** 3
**الوصول العام:** قراءة فقط للعامة

| الرتبة | الصلاحيات المسموحة (Allow) | الصلاحيات الممنوعة (Deny) | الفايدة داخل الروم |
|-------|------------------------------|------------------------------|--------------------|
| `jailed` | — | View Channels · Send Messages | مش شايف الروم |
| `Muted` | — | Add Reactions · Send Messages · Speak · Create Public Threads · Create Private Threads · Send Messages in Threads | ممنوع يكتب، ممنوع رياكشن، ممنوع ثريدز |
| `@everyone` | — | Send Messages · Create Public Threads · Create Private Threads · Send Messages in Threads · Send Polls | قراءة فقط للعامة، ممنوع ثريدز، ممنوع استفتاءات |

### # automod

**النوع:** نصي · **ID:** `1504315479324495872` · **الأب:** بدون كاتيجوري · **عدد الـoverwrites:** 5
**الوصول العام:** مخفي عن العامة

| الرتبة | الصلاحيات المسموحة (Allow) | الصلاحيات الممنوعة (Deny) | الفايدة داخل الروم |
|-------|------------------------------|------------------------------|--------------------|
| `Eternals` | View Channels · Send Messages · Connect | — | يشوف الروم، يكتب |
| `Primals` | View Channels · Send Messages | — | يشوف الروم، يكتب |
| `jailed` | — | View Channels · Send Messages | مش شايف الروم |
| `Muted` | — | Add Reactions · Send Messages · Speak · Create Public Threads · Create Private Threads · Send Messages in Threads | ممنوع يكتب، ممنوع رياكشن، ممنوع ثريدز |
| `@everyone` | — | View Channels · Connect | مخفي عن العامة |

### # wsg

**النوع:** نصي · **ID:** `1388566206058991766` · **الأب:** بدون كاتيجوري · **عدد الـoverwrites:** 6
**الوصول العام:** مخفي عن العامة

| الرتبة | الصلاحيات المسموحة (Allow) | الصلاحيات الممنوعة (Deny) | الفايدة داخل الروم |
|-------|------------------------------|------------------------------|--------------------|
| `Eternals` | View Channels · Send Messages | — | يشوف الروم، يكتب |
| `Primals` | View Channels · Send Messages | — | يشوف الروم، يكتب |
| `jailed` | — | View Channels | مش شايف الروم |
| `Muted` | — | Add Reactions · Send Messages · Speak · Create Public Threads · Create Private Threads · Send Messages in Threads | ممنوع يكتب، ممنوع رياكشن، ممنوع ثريدز |
| `muted` | — | Add Reactions · Send Messages · Create Public Threads · Create Private Threads | ممنوع يكتب، ممنوع رياكشن، ممنوع ثريدز |
| `@everyone` | — | View Channels · Send Messages · Connect · Create Public Threads · Create Private Threads · Send Messages in Threads | مخفي عن العامة، ممنوع ثريدز |

### # dirty-talk

**النوع:** نصي · **ID:** `1569706917431869450` · **الأب:** بدون كاتيجوري · **عدد الـoverwrites:** 2
**الوصول العام:** مخفي عن العامة

| الرتبة | الصلاحيات المسموحة (Allow) | الصلاحيات الممنوعة (Deny) | الفايدة داخل الروم |
|-------|------------------------------|------------------------------|--------------------|
| `jailed` | — | View Channels · Send Messages | مش شايف الروم |
| `@everyone` | — | View Channels | مخفي عن العامة |

### # dsc

**النوع:** نصي · **ID:** `1422576512577573020` · **الأب:** بدون كاتيجوري · **عدد الـoverwrites:** 3
**الوصول العام:** مخفي عن العامة

| الرتبة | الصلاحيات المسموحة (Allow) | الصلاحيات الممنوعة (Deny) | الفايدة داخل الروم |
|-------|------------------------------|------------------------------|--------------------|
| `jailed` | — | View Channels | مش شايف الروم |
| `Muted` | — | Add Reactions · Send Messages · Speak · Create Public Threads · Create Private Threads · Send Messages in Threads | ممنوع يكتب، ممنوع رياكشن، ممنوع ثريدز |
| `@everyone` | — | View Channels · Connect | مخفي عن العامة |


---

## 📁 Like, Moderate?

**كاتيجوري · ID:** `1442866596371763251` · **عدد الأبناء:** 6 · **Overwrites:** 6
**الوصول العام:** مخفي عن العامة

| الرتبة | الصلاحيات المسموحة (Allow) | الصلاحيات الممنوعة (Deny) | الفايدة داخل الروم |
|-------|------------------------------|------------------------------|--------------------|
| `Eternals` | View Channels · Connect | — | يشوف الروم، يدخل الفويس |
| `Primals` | View Channels | — | يشوف الروم |
| `Mortals` | View Channels | — | يشوف الروم |
| `mod` | View Channels | — | يشوف الروم |
| `jailed` | — | View Channels | مش شايف الروم |
| `@everyone` | — | View Channels · Connect | مخفي عن العامة |

> الكاتيجوري بيورّث الـoverwrites دي لأي روم متزامن معاه. لو الروم عنده overwrites خاصة، هتلاقيها في جدوله.

### 🔊 @;Bleed/127.0.0.1

**النوع:** صوتي · **ID:** `1388566862408716368` · **الأب:** Like, Moderate? · **عدد الـoverwrites:** 6
**الوصول العام:** مخفي عن العامة
**وراثة الكاتيجوري:** مختلف — الروم عنده overwrites خاصة

| الرتبة | الصلاحيات المسموحة (Allow) | الصلاحيات الممنوعة (Deny) | الفايدة داخل الروم |
|-------|------------------------------|------------------------------|--------------------|
| `Eternals` | View Channels · Connect | — | يشوف الروم، يدخل الفويس |
| `Primals` | — | View Channels | مش شايف الروم |
| `Mortals` | — | View Channels | مش شايف الروم |
| `mod` | View Channels | — | يشوف الروم |
| `jailed` | — | View Channels | مش شايف الروم |
| `@everyone` | — | View Channels · Connect | مخفي عن العامة |

### 🔊 Lutanics.

**النوع:** صوتي · **ID:** `1479592366443860081` · **الأب:** Like, Moderate? · **عدد الـoverwrites:** 6
**الوصول العام:** مخفي عن العامة
**وراثة الكاتيجوري:** مختلف — الروم عنده overwrites خاصة

| الرتبة | الصلاحيات المسموحة (Allow) | الصلاحيات الممنوعة (Deny) | الفايدة داخل الروم |
|-------|------------------------------|------------------------------|--------------------|
| `Eternals` | View Channels · Connect | — | يشوف الروم، يدخل الفويس |
| `Primals` | — | View Channels | مش شايف الروم |
| `Mortals` | — | View Channels | مش شايف الروم |
| `mod` | View Channels | — | يشوف الروم |
| `jailed` | — | View Channels | مش شايف الروم |
| `@everyone` | — | View Channels · Connect | مخفي عن العامة |

### # news

**النوع:** نصي · **ID:** `1529221633900806164` · **الأب:** Like, Moderate? · **عدد الـoverwrites:** 6
**الوصول العام:** مخفي عن العامة
**وراثة الكاتيجوري:** متزامن — نفس الـoverwrites بالظبط

| الرتبة | الصلاحيات المسموحة (Allow) | الصلاحيات الممنوعة (Deny) | الفايدة داخل الروم |
|-------|------------------------------|------------------------------|--------------------|
| `Eternals` | View Channels · Connect | — | يشوف الروم |
| `Primals` | View Channels | — | يشوف الروم |
| `Mortals` | View Channels | — | يشوف الروم |
| `mod` | View Channels | — | يشوف الروم |
| `jailed` | — | View Channels | مش شايف الروم |
| `@everyone` | — | View Channels · Connect | مخفي عن العامة |

### # bleeding

**النوع:** نصي · **ID:** `1465867129159946405` · **الأب:** Like, Moderate? · **عدد الـoverwrites:** 6
**الوصول العام:** مخفي عن العامة
**وراثة الكاتيجوري:** مختلف — الروم عنده overwrites خاصة

| الرتبة | الصلاحيات المسموحة (Allow) | الصلاحيات الممنوعة (Deny) | الفايدة داخل الروم |
|-------|------------------------------|------------------------------|--------------------|
| `Eternals` | View Channels · Send Messages · Connect | — | يشوف الروم، يكتب |
| `Primals` | View Channels · Send Messages | — | يشوف الروم، يكتب |
| `Mortals` | View Channels · Send Messages | — | يشوف الروم، يكتب |
| `mod` | View Channels | — | يشوف الروم |
| `jailed` | — | View Channels | مش شايف الروم |
| `@everyone` | — | View Channels · Connect | مخفي عن العامة |

### # bump

**النوع:** نصي · **ID:** `1514319197306355932` · **الأب:** Like, Moderate? · **عدد الـoverwrites:** 6
**الوصول العام:** مخفي عن العامة
**وراثة الكاتيجوري:** مختلف — الروم عنده overwrites خاصة

| الرتبة | الصلاحيات المسموحة (Allow) | الصلاحيات الممنوعة (Deny) | الفايدة داخل الروم |
|-------|------------------------------|------------------------------|--------------------|
| `Eternals` | View Channels · Send Messages · Connect | — | يشوف الروم، يكتب |
| `Primals` | View Channels · Send Messages | — | يشوف الروم، يكتب |
| `Mortals` | View Channels · Send Messages | — | يشوف الروم، يكتب |
| `mod` | View Channels | — | يشوف الروم |
| `jailed` | — | View Channels | مش شايف الروم |
| `@everyone` | — | View Channels · Connect | مخفي عن العامة |

### # proof

**النوع:** نصي · **ID:** `1476509875793170443` · **الأب:** Like, Moderate? · **عدد الـoverwrites:** 6
**الوصول العام:** مخفي عن العامة
**وراثة الكاتيجوري:** مختلف — الروم عنده overwrites خاصة

| الرتبة | الصلاحيات المسموحة (Allow) | الصلاحيات الممنوعة (Deny) | الفايدة داخل الروم |
|-------|------------------------------|------------------------------|--------------------|
| `Eternals` | Create Invite · View Channels · Connect | — | يشوف الروم، يعمل إنفايت |
| `Primals` | View Channels · Send Messages | — | يشوف الروم، يكتب |
| `mod` | View Channels | — | يشوف الروم |
| `jailed` | — | View Channels | مش شايف الروم |
| `Muted` | — | Add Reactions · Send Messages · Speak · Create Public Threads · Create Private Threads · Send Messages in Threads | ممنوع يكتب، ممنوع رياكشن، ممنوع ثريدز |
| `@everyone` | — | View Channels · Connect | مخفي عن العامة |


---

## 📁 handling

**كاتيجوري · ID:** `1419250388045135913` · **عدد الأبناء:** 0 · **Overwrites:** 3
**الوصول العام:** مخفي عن العامة

| الرتبة | الصلاحيات المسموحة (Allow) | الصلاحيات الممنوعة (Deny) | الفايدة داخل الروم |
|-------|------------------------------|------------------------------|--------------------|
| `Primals` | View Channels | — | يشوف الروم |
| `jailed` | — | View Channels | مش شايف الروم |
| `@everyone` | — | View Channels · Connect | مخفي عن العامة |

> الكاتيجوري بيورّث الـoverwrites دي لأي روم متزامن معاه. لو الروم عنده overwrites خاصة، هتلاقيها في جدوله.


---

## 📁 Check This.

**كاتيجوري · ID:** `1421946522689474611` · **عدد الأبناء:** 7 · **Overwrites:** 1
**الوصول العام:** افتراضي زي @everyone

| الرتبة | الصلاحيات المسموحة (Allow) | الصلاحيات الممنوعة (Deny) | الفايدة داخل الروم |
|-------|------------------------------|------------------------------|--------------------|
| `jailed` | — | View Channels | مش شايف الروم |

> الكاتيجوري بيورّث الـoverwrites دي لأي روم متزامن معاه. لو الروم عنده overwrites خاصة، هتلاقيها في جدوله.

### 📢 announcements

**النوع:** إعلانات · **ID:** `1404436180061388821` · **الأب:** Check This. · **عدد الـoverwrites:** 3
**الوصول العام:** قراءة فقط للعامة
**وراثة الكاتيجوري:** مختلف — الروم عنده overwrites خاصة

| الرتبة | الصلاحيات المسموحة (Allow) | الصلاحيات الممنوعة (Deny) | الفايدة داخل الروم |
|-------|------------------------------|------------------------------|--------------------|
| `jailed` | View Channels | Send Messages | يشوف الروم، ممنوع يكتب |
| `Muted` | — | Send Messages | ممنوع يكتب |
| `@everyone` | Add Reactions · View Channels | Send Messages · Create Public Threads · Create Private Threads · Send Messages in Threads · Send Polls | قراءة فقط للعامة، يعمل رياكشن، ممنوع ثريدز، ممنوع استفتاءات |

### 📢 shitposts

**النوع:** إعلانات · **ID:** `1387962123153575987` · **الأب:** Check This. · **عدد الـoverwrites:** 6
**الوصول العام:** الوصول الافتراضي
**وراثة الكاتيجوري:** مختلف — الروم عنده overwrites خاصة

| الرتبة | الصلاحيات المسموحة (Allow) | الصلاحيات الممنوعة (Deny) | الفايدة داخل الروم |
|-------|------------------------------|------------------------------|--------------------|
| `Eternals` | View Channels · Send Messages | — | يشوف الروم، يكتب |
| `Primals` | — | Send Messages | ممنوع يكتب |
| `jailed` | View Channels | Send Messages | يشوف الروم، ممنوع يكتب |
| `Muted` | — | Send Messages | ممنوع يكتب |
| `muted` | — | Add Reactions · Send Messages · Create Public Threads · Create Private Threads | ممنوع يكتب، ممنوع رياكشن، ممنوع ثريدز |
| `@everyone` | Add Reactions · View Channels | Create Public Threads · Create Private Threads · Send Messages in Threads · Send Polls | الوصول الافتراضي، يعمل رياكشن، ممنوع ثريدز، ممنوع استفتاءات |

### 📢 gws

**النوع:** إعلانات · **ID:** `1409934769709383680` · **الأب:** Check This. · **عدد الـoverwrites:** 2
**الوصول العام:** قراءة فقط للعامة
**وراثة الكاتيجوري:** مختلف — الروم عنده overwrites خاصة

| الرتبة | الصلاحيات المسموحة (Allow) | الصلاحيات الممنوعة (Deny) | الفايدة داخل الروم |
|-------|------------------------------|------------------------------|--------------------|
| `jailed` | View Channels | Send Messages | يشوف الروم، ممنوع يكتب |
| `@everyone` | — | Send Messages · Create Public Threads · Create Private Threads · Send Messages in Threads | قراءة فقط للعامة، ممنوع ثريدز |

### # boosters

**النوع:** نصي · **ID:** `1496984163788525598` · **الأب:** Check This. · **عدد الـoverwrites:** 4
**الوصول العام:** قراءة فقط للعامة
**وراثة الكاتيجوري:** مختلف — الروم عنده overwrites خاصة

| الرتبة | الصلاحيات المسموحة (Allow) | الصلاحيات الممنوعة (Deny) | الفايدة داخل الروم |
|-------|------------------------------|------------------------------|--------------------|
| `jailed` | — | View Channels | مش شايف الروم |
| `Muted` | — | Add Reactions · Send Messages · Speak · Create Public Threads · Create Private Threads · Send Messages in Threads | ممنوع يكتب، ممنوع رياكشن، ممنوع ثريدز |
| `muted` | — | Add Reactions · Send Messages · Create Public Threads · Create Private Threads | ممنوع يكتب، ممنوع رياكشن، ممنوع ثريدز |
| `@everyone` | — | Send Messages · Create Public Threads · Create Private Threads · Send Messages in Threads | قراءة فقط للعامة، ممنوع ثريدز |

### # colors

**النوع:** نصي · **ID:** `1511173402717585539` · **الأب:** Check This. · **عدد الـoverwrites:** 3
**الوصول العام:** قراءة فقط للعامة
**وراثة الكاتيجوري:** مختلف — الروم عنده overwrites خاصة

| الرتبة | الصلاحيات المسموحة (Allow) | الصلاحيات الممنوعة (Deny) | الفايدة داخل الروم |
|-------|------------------------------|------------------------------|--------------------|
| `jailed` | View Channels | — | يشوف الروم |
| `Muted` | — | Add Reactions · Send Messages · Speak · Create Public Threads · Create Private Threads · Send Messages in Threads | ممنوع يكتب، ممنوع رياكشن، ممنوع ثريدز |
| `@everyone` | — | Send Messages · Manage Messages · Create Public Threads · Create Private Threads · Send Messages in Threads | قراءة فقط للعامة، ممنوع ثريدز |

### # roles

**النوع:** نصي · **ID:** `1521082485063286916` · **الأب:** Check This. · **عدد الـoverwrites:** 3
**الوصول العام:** قراءة فقط للعامة
**وراثة الكاتيجوري:** مختلف — الروم عنده overwrites خاصة

| الرتبة | الصلاحيات المسموحة (Allow) | الصلاحيات الممنوعة (Deny) | الفايدة داخل الروم |
|-------|------------------------------|------------------------------|--------------------|
| `jailed` | View Channels | Send Messages | يشوف الروم، ممنوع يكتب |
| `Muted` | — | Add Reactions · Send Messages · Speak · Create Public Threads · Create Private Threads · Send Messages in Threads | ممنوع يكتب، ممنوع رياكشن، ممنوع ثريدز |
| `@everyone` | View Channels | Send Messages · Create Public Threads · Create Private Threads · Send Messages in Threads | قراءة فقط للعامة، ممنوع ثريدز |

### # server

**النوع:** نصي · **ID:** `1487088416159039661` · **الأب:** Check This. · **عدد الـoverwrites:** 7
**الوصول العام:** مخفي عن العامة
**وراثة الكاتيجوري:** مختلف — الروم عنده overwrites خاصة

| الرتبة | الصلاحيات المسموحة (Allow) | الصلاحيات الممنوعة (Deny) | الفايدة داخل الروم |
|-------|------------------------------|------------------------------|--------------------|
| `Eternals` | View Channels · Send Messages | — | يشوف الروم، يكتب |
| `Primals` | View Channels | — | يشوف الروم |
| `Mortals` | View Channels | — | يشوف الروم |
| `mod` | View Channels | — | يشوف الروم |
| `jailed` | — | View Channels | مش شايف الروم |
| `Muted` | — | Add Reactions · Send Messages · Speak · Create Public Threads · Create Private Threads · Send Messages in Threads | ممنوع يكتب، ممنوع رياكشن، ممنوع ثريدز |
| `@everyone` | — | View Channels | مخفي عن العامة |


---

## 📁 Like, do u have a Keyboard?

**كاتيجوري · ID:** `1387964883957579868` · **عدد الأبناء:** 6 · **Overwrites:** 3
**الوصول العام:** الوصول الافتراضي

| الرتبة | الصلاحيات المسموحة (Allow) | الصلاحيات الممنوعة (Deny) | الفايدة داخل الروم |
|-------|------------------------------|------------------------------|--------------------|
| `jailed` | — | View Channels | مش شايف الروم |
| `Muted` | — | Send Messages | ممنوع يكتب |
| `@everyone` | — | Mention Everyone | الوصول الافتراضي، ممنوع منشن الكل |

> الكاتيجوري بيورّث الـoverwrites دي لأي روم متزامن معاه. لو الروم عنده overwrites خاصة، هتلاقيها في جدوله.

### # chatting

**النوع:** نصي · **ID:** `1388578504819478559` · **الأب:** Like, do u have a Keyboard? · **عدد الـoverwrites:** 7
**الوصول العام:** الوصول الافتراضي
**وراثة الكاتيجوري:** مختلف — الروم عنده overwrites خاصة

| الرتبة | الصلاحيات المسموحة (Allow) | الصلاحيات الممنوعة (Deny) | الفايدة داخل الروم |
|-------|------------------------------|------------------------------|--------------------|
| `Eternals` | Send Messages | — | يكتب |
| `jailed` | — | View Channels | مش شايف الروم |
| `Muted` | — | Add Reactions · Send Messages · Speak · Create Public Threads · Create Private Threads · Send Messages in Threads | ممنوع يكتب، ممنوع رياكشن، ممنوع ثريدز |
| `Pic` | Attach Files | — | يبعت ملفات |
| `gif` | Embed Links | — | يبعت لينك/إيمبد |
| `muted` | — | Add Reactions · Send Messages · Create Public Threads · Create Private Threads | ممنوع يكتب، ممنوع رياكشن، ممنوع ثريدز |
| `@everyone` | View Channels | Mention Everyone · Use Application Commands · Use Embedded Activities · Use External Apps | الوصول الافتراضي، ممنوع منشن الكل |

### # systemization

**النوع:** نصي · **ID:** `1396500896992592094` · **الأب:** Like, do u have a Keyboard? · **عدد الـoverwrites:** 5
**الوصول العام:** الوصول الافتراضي
**وراثة الكاتيجوري:** مختلف — الروم عنده overwrites خاصة

| الرتبة | الصلاحيات المسموحة (Allow) | الصلاحيات الممنوعة (Deny) | الفايدة داخل الروم |
|-------|------------------------------|------------------------------|--------------------|
| `Eternals` | Send Messages | — | يكتب |
| `jailed` | — | View Channels · Send Messages | مش شايف الروم |
| `Muted` | — | Add Reactions · Send Messages · Speak · Create Public Threads · Create Private Threads · Send Messages in Threads | ممنوع يكتب، ممنوع رياكشن، ممنوع ثريدز |
| `muted` | — | Add Reactions · Send Messages · Create Public Threads · Create Private Threads | ممنوع يكتب، ممنوع رياكشن، ممنوع ثريدز |
| `@everyone` | Use Application Commands | Mention Everyone · Use Embedded Activities · Use External Apps | الوصول الافتراضي، ممنوع منشن الكل |

### # face-reveals

**النوع:** نصي · **ID:** `1496726810342330479` · **الأب:** Like, do u have a Keyboard? · **عدد الـoverwrites:** 3
**الوصول العام:** الوصول الافتراضي
**وراثة الكاتيجوري:** مختلف — الروم عنده overwrites خاصة

| الرتبة | الصلاحيات المسموحة (Allow) | الصلاحيات الممنوعة (Deny) | الفايدة داخل الروم |
|-------|------------------------------|------------------------------|--------------------|
| `jailed` | — | View Channels | مش شايف الروم |
| `Muted` | — | Add Reactions · Send Messages · Speak · Create Public Threads · Create Private Threads · Send Messages in Threads | ممنوع يكتب، ممنوع رياكشن، ممنوع ثريدز |
| `@everyone` | — | Mention Everyone | الوصول الافتراضي، ممنوع منشن الكل |

### # art

**النوع:** نصي · **ID:** `1500941283013951578` · **الأب:** Like, do u have a Keyboard? · **عدد الـoverwrites:** 3
**الوصول العام:** الوصول الافتراضي
**وراثة الكاتيجوري:** مختلف — الروم عنده overwrites خاصة

| الرتبة | الصلاحيات المسموحة (Allow) | الصلاحيات الممنوعة (Deny) | الفايدة داخل الروم |
|-------|------------------------------|------------------------------|--------------------|
| `jailed` | — | View Channels · Send Messages | مش شايف الروم |
| `Muted` | — | Add Reactions · Send Messages · Speak · Create Public Threads · Create Private Threads · Send Messages in Threads | ممنوع يكتب، ممنوع رياكشن، ممنوع ثريدز |
| `@everyone` | — | Mention Everyone | الوصول الافتراضي، ممنوع منشن الكل |

### # streaks

**النوع:** نصي · **ID:** `1496504706971734247` · **الأب:** Like, do u have a Keyboard? · **عدد الـoverwrites:** 3
**الوصول العام:** الوصول الافتراضي
**وراثة الكاتيجوري:** مختلف — الروم عنده overwrites خاصة

| الرتبة | الصلاحيات المسموحة (Allow) | الصلاحيات الممنوعة (Deny) | الفايدة داخل الروم |
|-------|------------------------------|------------------------------|--------------------|
| `jailed` | — | View Channels | مش شايف الروم |
| `Muted` | — | Add Reactions · Send Messages · Speak · Create Public Threads · Create Private Threads · Send Messages in Threads | ممنوع يكتب، ممنوع رياكشن، ممنوع ثريدز |
| `@everyone` | — | Mention Everyone | الوصول الافتراضي، ممنوع منشن الكل |

### # games

**النوع:** نصي · **ID:** `1521519884629184662` · **الأب:** Like, do u have a Keyboard? · **عدد الـoverwrites:** 4
**الوصول العام:** الوصول الافتراضي
**وراثة الكاتيجوري:** مختلف — الروم عنده overwrites خاصة

| الرتبة | الصلاحيات المسموحة (Allow) | الصلاحيات الممنوعة (Deny) | الفايدة داخل الروم |
|-------|------------------------------|------------------------------|--------------------|
| `jailed` | — | View Channels · Send Messages | مش شايف الروم |
| `Muted` | — | Add Reactions · Send Messages · Speak · Create Public Threads · Create Private Threads · Send Messages in Threads | ممنوع يكتب، ممنوع رياكشن، ممنوع ثريدز |
| `muted` | — | Add Reactions · Send Messages · Create Public Threads · Create Private Threads | ممنوع يكتب، ممنوع رياكشن، ممنوع ثريدز |
| `@everyone` | — | Mention Everyone | الوصول الافتراضي، ممنوع منشن الكل |


---

## 📁 Share your tastes.

**كاتيجوري · ID:** `1569704192866516992` · **عدد الأبناء:** 2 · **Overwrites:** 0
**الوصول العام:** افتراضي زي @everyone

_مفيش overwrites على الروم نفسه._

> الكاتيجوري بيورّث الـoverwrites دي لأي روم متزامن معاه. لو الروم عنده overwrites خاصة، هتلاقيها في جدوله.

### # 𝗉𝗅𝖺𝗒𝗅𝗂𝗌𝗍

**النوع:** نصي · **ID:** `1424756877719507156` · **الأب:** Share your tastes. · **عدد الـoverwrites:** 3
**الوصول العام:** الوصول الافتراضي
**وراثة الكاتيجوري:** مختلف — الروم عنده overwrites خاصة

| الرتبة | الصلاحيات المسموحة (Allow) | الصلاحيات الممنوعة (Deny) | الفايدة داخل الروم |
|-------|------------------------------|------------------------------|--------------------|
| `jailed` | — | View Channels · Send Messages | مش شايف الروم |
| `Muted` | — | Add Reactions · Send Messages · Speak · Create Public Threads · Create Private Threads · Send Messages in Threads | ممنوع يكتب، ممنوع رياكشن، ممنوع ثريدز |
| `@everyone` | Embed Links · Attach Files | Mention Everyone | الوصول الافتراضي، يبعت ملفات، يبعت لينك/إيمبد، ممنوع منشن الكل |

### # 𝗌𝗎𝗀𝗀𝖾𝗌𝗍

**النوع:** نصي · **ID:** `1424756802553381018` · **الأب:** Share your tastes. · **عدد الـoverwrites:** 3
**الوصول العام:** الوصول الافتراضي
**وراثة الكاتيجوري:** مختلف — الروم عنده overwrites خاصة

| الرتبة | الصلاحيات المسموحة (Allow) | الصلاحيات الممنوعة (Deny) | الفايدة داخل الروم |
|-------|------------------------------|------------------------------|--------------------|
| `jailed` | — | View Channels · Send Messages | مش شايف الروم |
| `Muted` | — | Add Reactions · Send Messages · Speak · Create Public Threads · Create Private Threads · Send Messages in Threads | ممنوع يكتب، ممنوع رياكشن، ممنوع ثريدز |
| `@everyone` | Embed Links · Attach Files | Mention Everyone | الوصول الافتراضي، يبعت ملفات، يبعت لينك/إيمبد، ممنوع منشن الكل |


---

## 📁 Got a Problem?

**كاتيجوري · ID:** `1419250176018878535` · **عدد الأبناء:** 1 · **Overwrites:** 1
**الوصول العام:** افتراضي زي @everyone

| الرتبة | الصلاحيات المسموحة (Allow) | الصلاحيات الممنوعة (Deny) | الفايدة داخل الروم |
|-------|------------------------------|------------------------------|--------------------|
| `jailed` | — | View Channels | مش شايف الروم |

> الكاتيجوري بيورّث الـoverwrites دي لأي روم متزامن معاه. لو الروم عنده overwrites خاصة، هتلاقيها في جدوله.

### # ticket

**النوع:** نصي · **ID:** `1419250501576560692` · **الأب:** Got a Problem? · **عدد الـoverwrites:** 3
**الوصول العام:** قراءة فقط للعامة
**وراثة الكاتيجوري:** مختلف — الروم عنده overwrites خاصة

| الرتبة | الصلاحيات المسموحة (Allow) | الصلاحيات الممنوعة (Deny) | الفايدة داخل الروم |
|-------|------------------------------|------------------------------|--------------------|
| `jailed` | — | View Channels · Send Messages | مش شايف الروم |
| `Muted` | — | Add Reactions · Send Messages · Speak · Create Public Threads · Create Private Threads · Send Messages in Threads | ممنوع يكتب، ممنوع رياكشن، ممنوع ثريدز |
| `@everyone` | — | Add Reactions · Send Messages · Manage Messages | قراءة فقط للعامة، ممنوع رياكشن |


---

## 📁 create your own

**كاتيجوري · ID:** `1498671614706057307` · **عدد الأبناء:** 2 · **Overwrites:** 0
**الوصول العام:** افتراضي زي @everyone

_مفيش overwrites على الروم نفسه._

> الكاتيجوري بيورّث الـoverwrites دي لأي روم متزامن معاه. لو الروم عنده overwrites خاصة، هتلاقيها في جدوله.

### 🔊 click me

**النوع:** صوتي · **ID:** `1502970038884503653` · **الأب:** create your own · **عدد الـoverwrites:** 2
**الوصول العام:** قراءة فقط للعامة
**وراثة الكاتيجوري:** مختلف — الروم عنده overwrites خاصة

| الرتبة | الصلاحيات المسموحة (Allow) | الصلاحيات الممنوعة (Deny) | الفايدة داخل الروم |
|-------|------------------------------|------------------------------|--------------------|
| `jailed` | — | View Channels · Send Messages | مش شايف الروم |
| `@everyone` | — | Send Messages | مالوش تأثير في روم صوتي |

### # control

**النوع:** نصي · **ID:** `1498671623757369404` · **الأب:** create your own · **عدد الـoverwrites:** 2
**الوصول العام:** قراءة فقط للعامة
**وراثة الكاتيجوري:** مختلف — الروم عنده overwrites خاصة

| الرتبة | الصلاحيات المسموحة (Allow) | الصلاحيات الممنوعة (Deny) | الفايدة داخل الروم |
|-------|------------------------------|------------------------------|--------------------|
| `Muted` | — | Add Reactions · Send Messages · Speak · Create Public Threads · Create Private Threads · Send Messages in Threads | ممنوع يكتب، ممنوع رياكشن، ممنوع ثريدز |
| `@everyone` | View Channels | Send Messages · Create Public Threads · Create Private Threads · Send Messages in Threads | قراءة فقط للعامة، ممنوع ثريدز |


---

## 📁 Got a Mic?

**كاتيجوري · ID:** `1388566495864426597` · **عدد الأبناء:** 4 · **Overwrites:** 4
**الوصول العام:** قراءة فقط للعامة

| الرتبة | الصلاحيات المسموحة (Allow) | الصلاحيات الممنوعة (Deny) | الفايدة داخل الروم |
|-------|------------------------------|------------------------------|--------------------|
| `jailed` | — | View Channels | مش شايف الروم |
| `Muted` | — | Send Messages | ممنوع يكتب |
| `saint` | View Channels · Send Messages | Use External Apps | يشوف الروم، يكتب |
| `@everyone` | — | Send Messages · Mention Everyone | قراءة فقط للعامة، ممنوع منشن الكل |

> الكاتيجوري بيورّث الـoverwrites دي لأي روم متزامن معاه. لو الروم عنده overwrites خاصة، هتلاقيها في جدوله.

### 🔊 Angels

**النوع:** صوتي · **ID:** `1538247307651317870` · **الأب:** Got a Mic? · **عدد الـoverwrites:** 3
**الوصول العام:** مخفي عن العامة
**وراثة الكاتيجوري:** مختلف — الروم عنده overwrites خاصة

| الرتبة | الصلاحيات المسموحة (Allow) | الصلاحيات الممنوعة (Deny) | الفايدة داخل الروم |
|-------|------------------------------|------------------------------|--------------------|
| `Angels` | View Channels · Connect | — | يشوف الروم، يدخل الفويس |
| `jailed` | — | View Channels · Send Messages | مش شايف الروم |
| `@everyone` | — | View Channels · Connect | مخفي عن العامة |

### 🔊 Eclipse ;

**النوع:** صوتي · **ID:** `1481981134844727296` · **الأب:** Got a Mic? · **عدد الـoverwrites:** 4
**الوصول العام:** الوصول الافتراضي
**وراثة الكاتيجوري:** مختلف — الروم عنده overwrites خاصة

| الرتبة | الصلاحيات المسموحة (Allow) | الصلاحيات الممنوعة (Deny) | الفايدة داخل الروم |
|-------|------------------------------|------------------------------|--------------------|
| `jailed` | — | View Channels | مش شايف الروم |
| `Muted` | — | Send Messages | مالوش تأثير في روم صوتي |
| `saint` | View Channels · Send Messages | Use External Apps | يشوف الروم |
| `@everyone` | — | Mention Everyone | الوصول الافتراضي، ممنوع منشن الكل |

### 🔊 Sinister ;

**النوع:** صوتي · **ID:** `1442966189377585264` · **الأب:** Got a Mic? · **عدد الـoverwrites:** 4
**الوصول العام:** الوصول الافتراضي
**وراثة الكاتيجوري:** مختلف — الروم عنده overwrites خاصة

| الرتبة | الصلاحيات المسموحة (Allow) | الصلاحيات الممنوعة (Deny) | الفايدة داخل الروم |
|-------|------------------------------|------------------------------|--------------------|
| `jailed` | — | View Channels | مش شايف الروم |
| `Muted` | — | Send Messages | مالوش تأثير في روم صوتي |
| `saint` | View Channels · Send Messages | Use External Apps | يشوف الروم |
| `@everyone` | — | Mention Everyone | الوصول الافتراضي، ممنوع منشن الكل |

### 🔊 Creative ;

**النوع:** صوتي · **ID:** `1535282526430429185` · **الأب:** Got a Mic? · **عدد الـoverwrites:** 4
**الوصول العام:** الوصول الافتراضي
**وراثة الكاتيجوري:** مختلف — الروم عنده overwrites خاصة

| الرتبة | الصلاحيات المسموحة (Allow) | الصلاحيات الممنوعة (Deny) | الفايدة داخل الروم |
|-------|------------------------------|------------------------------|--------------------|
| `jailed` | — | View Channels · Send Messages | مش شايف الروم |
| `Muted` | — | Send Messages | مالوش تأثير في روم صوتي |
| `saint` | View Channels · Send Messages | Use External Apps | يشوف الروم |
| `@everyone` | — | Mention Everyone | الوصول الافتراضي، ممنوع منشن الكل |


---

## 📁 Server Logs

**كاتيجوري · ID:** `1388688102016684052` · **عدد الأبناء:** 19 · **Overwrites:** 7
**الوصول العام:** مخفي عن العامة

| الرتبة | الصلاحيات المسموحة (Allow) | الصلاحيات الممنوعة (Deny) | الفايدة داخل الروم |
|-------|------------------------------|------------------------------|--------------------|
| `Eternals` | View Channels · Send Messages | — | يشوف الروم، يكتب |
| `Primals` | View Channels | — | يشوف الروم |
| `Mortals` | View Channels | — | يشوف الروم |
| `mod` | View Channels | — | يشوف الروم |
| `jailed` | — | View Channels | مش شايف الروم |
| `Muted` | — | Send Messages | ممنوع يكتب |
| `@everyone` | — | View Channels | مخفي عن العامة |

> الكاتيجوري بيورّث الـoverwrites دي لأي روم متزامن معاه. لو الروم عنده overwrites خاصة، هتلاقيها في جدوله.

### # log-vjoin-vleave

**النوع:** نصي · **ID:** `1388688126070751384` · **الأب:** Server Logs · **عدد الـoverwrites:** 7
**الوصول العام:** مخفي عن العامة
**وراثة الكاتيجوري:** متزامن — نفس الـoverwrites بالظبط

| الرتبة | الصلاحيات المسموحة (Allow) | الصلاحيات الممنوعة (Deny) | الفايدة داخل الروم |
|-------|------------------------------|------------------------------|--------------------|
| `Eternals` | View Channels · Send Messages | — | يشوف الروم، يكتب |
| `Primals` | View Channels | — | يشوف الروم |
| `Mortals` | View Channels | — | يشوف الروم |
| `mod` | View Channels | — | يشوف الروم |
| `jailed` | — | View Channels | مش شايف الروم |
| `Muted` | — | Send Messages | ممنوع يكتب |
| `@everyone` | — | View Channels | مخفي عن العامة |

### # log-join-leave

**النوع:** نصي · **ID:** `1388688114628825209` · **الأب:** Server Logs · **عدد الـoverwrites:** 8
**الوصول العام:** مخفي عن العامة
**وراثة الكاتيجوري:** مختلف — الروم عنده overwrites خاصة

| الرتبة | الصلاحيات المسموحة (Allow) | الصلاحيات الممنوعة (Deny) | الفايدة داخل الروم |
|-------|------------------------------|------------------------------|--------------------|
| `Eternals` | View Channels · Send Messages | — | يشوف الروم، يكتب |
| `Primals` | View Channels | — | يشوف الروم |
| `Mortals` | View Channels | — | يشوف الروم |
| `mod` | View Channels | — | يشوف الروم |
| `jailed` | — | View Channels | مش شايف الروم |
| `Muted` | — | Send Messages | ممنوع يكتب |
| `muted` | — | Add Reactions · Send Messages · Create Public Threads · Create Private Threads | ممنوع يكتب، ممنوع رياكشن، ممنوع ثريدز |
| `@everyone` | — | View Channels | مخفي عن العامة |

### # log-ban-unban

**النوع:** نصي · **ID:** `1388688135545950348` · **الأب:** Server Logs · **عدد الـoverwrites:** 6
**الوصول العام:** مخفي عن العامة
**وراثة الكاتيجوري:** مختلف — الروم عنده overwrites خاصة

| الرتبة | الصلاحيات المسموحة (Allow) | الصلاحيات الممنوعة (Deny) | الفايدة داخل الروم |
|-------|------------------------------|------------------------------|--------------------|
| `Eternals` | View Channels · Send Messages | — | يشوف الروم، يكتب |
| `mod` | View Channels | — | يشوف الروم |
| `jailed` | — | View Channels | مش شايف الروم |
| `Muted` | — | Add Reactions · Send Messages · Speak · Create Public Threads · Create Private Threads · Send Messages in Threads | ممنوع يكتب، ممنوع رياكشن، ممنوع ثريدز |
| `muted` | — | Add Reactions · Send Messages · Create Public Threads · Create Private Threads | ممنوع يكتب، ممنوع رياكشن، ممنوع ثريدز |
| `@everyone` | — | View Channels | مخفي عن العامة |

### # log-kick

**النوع:** نصي · **ID:** `1388688137806549148` · **الأب:** Server Logs · **عدد الـoverwrites:** 7
**الوصول العام:** مخفي عن العامة
**وراثة الكاتيجوري:** مختلف — الروم عنده overwrites خاصة

| الرتبة | الصلاحيات المسموحة (Allow) | الصلاحيات الممنوعة (Deny) | الفايدة داخل الروم |
|-------|------------------------------|------------------------------|--------------------|
| `Eternals` | View Channels · Send Messages | — | يشوف الروم، يكتب |
| `Primals` | View Channels | — | يشوف الروم |
| `Mortals` | View Channels | — | يشوف الروم |
| `mod` | View Channels | — | يشوف الروم |
| `jailed` | — | View Channels | مش شايف الروم |
| `Muted` | — | Add Reactions · Send Messages · Speak · Create Public Threads · Create Private Threads · Send Messages in Threads | ممنوع يكتب، ممنوع رياكشن، ممنوع ثريدز |
| `@everyone` | — | View Channels | مخفي عن العامة |

### # log-tmute-tunmute

**النوع:** نصي · **ID:** `1388688148308951081` · **الأب:** Server Logs · **عدد الـoverwrites:** 8
**الوصول العام:** مخفي عن العامة
**وراثة الكاتيجوري:** مختلف — الروم عنده overwrites خاصة

| الرتبة | الصلاحيات المسموحة (Allow) | الصلاحيات الممنوعة (Deny) | الفايدة داخل الروم |
|-------|------------------------------|------------------------------|--------------------|
| `Eternals` | View Channels · Send Messages | — | يشوف الروم، يكتب |
| `Primals` | View Channels | — | يشوف الروم |
| `Mortals` | View Channels | — | يشوف الروم |
| `mod` | View Channels | — | يشوف الروم |
| `jailed` | — | View Channels | مش شايف الروم |
| `Muted` | — | Send Messages | ممنوع يكتب |
| `muted` | — | Add Reactions · Send Messages · Create Public Threads · Create Private Threads | ممنوع يكتب، ممنوع رياكشن، ممنوع ثريدز |
| `@everyone` | — | View Channels | مخفي عن العامة |

### # log-messages

**النوع:** نصي · **ID:** `1388688103216250921` · **الأب:** Server Logs · **عدد الـoverwrites:** 8
**الوصول العام:** مخفي عن العامة
**وراثة الكاتيجوري:** مختلف — الروم عنده overwrites خاصة

| الرتبة | الصلاحيات المسموحة (Allow) | الصلاحيات الممنوعة (Deny) | الفايدة داخل الروم |
|-------|------------------------------|------------------------------|--------------------|
| `Eternals` | View Channels · Send Messages | — | يشوف الروم، يكتب |
| `Primals` | View Channels | — | يشوف الروم |
| `Mortals` | View Channels | — | يشوف الروم |
| `mod` | View Channels | — | يشوف الروم |
| `jailed` | — | View Channels | مش شايف الروم |
| `Muted` | — | Send Messages | ممنوع يكتب |
| `muted` | — | Add Reactions · Send Messages · Create Public Threads · Create Private Threads | ممنوع يكتب، ممنوع رياكشن، ممنوع ثريدز |
| `@everyone` | — | View Channels | مخفي عن العامة |

### # logs-roles-perms

**النوع:** نصي · **ID:** `1388688123650904207` · **الأب:** Server Logs · **عدد الـoverwrites:** 7
**الوصول العام:** مخفي عن العامة
**وراثة الكاتيجوري:** مختلف — الروم عنده overwrites خاصة

| الرتبة | الصلاحيات المسموحة (Allow) | الصلاحيات الممنوعة (Deny) | الفايدة داخل الروم |
|-------|------------------------------|------------------------------|--------------------|
| `Eternals` | View Channels · Send Messages | — | يشوف الروم، يكتب |
| `Primals` | View Channels | — | يشوف الروم |
| `Mortals` | View Channels | — | يشوف الروم |
| `mod` | View Channels | — | يشوف الروم |
| `jailed` | — | View Channels | مش شايف الروم |
| `Muted` | — | Add Reactions · Send Messages · Speak · Create Public Threads · Create Private Threads · Send Messages in Threads | ممنوع يكتب، ممنوع رياكشن، ممنوع ثريدز |
| `@everyone` | — | View Channels | مخفي عن العامة |

### # log-images

**النوع:** نصي · **ID:** `1518536782893813861` · **الأب:** Server Logs · **عدد الـoverwrites:** 8
**الوصول العام:** مخفي عن العامة
**وراثة الكاتيجوري:** مختلف — الروم عنده overwrites خاصة

| الرتبة | الصلاحيات المسموحة (Allow) | الصلاحيات الممنوعة (Deny) | الفايدة داخل الروم |
|-------|------------------------------|------------------------------|--------------------|
| `Eternals` | View Channels · Send Messages | — | يشوف الروم، يكتب |
| `Primals` | View Channels | — | يشوف الروم |
| `Mortals` | View Channels | — | يشوف الروم |
| `mod` | View Channels | — | يشوف الروم |
| `jailed` | — | View Channels | مش شايف الروم |
| `Muted` | — | Add Reactions · Send Messages · Speak · Create Public Threads · Create Private Threads · Send Messages in Threads | ممنوع يكتب، ممنوع رياكشن، ممنوع ثريدز |
| `muted` | — | Add Reactions · Send Messages · Create Public Threads · Create Private Threads | ممنوع يكتب، ممنوع رياكشن، ممنوع ثريدز |
| `@everyone` | — | View Channels | مخفي عن العامة |

### # log-nicknames

**النوع:** نصي · **ID:** `1388688112099655751` · **الأب:** Server Logs · **عدد الـoverwrites:** 8
**الوصول العام:** مخفي عن العامة
**وراثة الكاتيجوري:** مختلف — الروم عنده overwrites خاصة

| الرتبة | الصلاحيات المسموحة (Allow) | الصلاحيات الممنوعة (Deny) | الفايدة داخل الروم |
|-------|------------------------------|------------------------------|--------------------|
| `Eternals` | View Channels · Send Messages | — | يشوف الروم، يكتب |
| `Primals` | View Channels | — | يشوف الروم |
| `Mortals` | View Channels | — | يشوف الروم |
| `mod` | View Channels | — | يشوف الروم |
| `jailed` | — | View Channels | مش شايف الروم |
| `Muted` | — | Add Reactions · Send Messages · Speak · Create Public Threads · Create Private Threads · Send Messages in Threads | ممنوع يكتب، ممنوع رياكشن، ممنوع ثريدز |
| `muted` | — | Add Reactions · Send Messages · Create Public Threads · Create Private Threads | ممنوع يكتب، ممنوع رياكشن، ممنوع ثريدز |
| `@everyone` | — | View Channels | مخفي عن العامة |

### # logs-roles-members

**النوع:** نصي · **ID:** `1476498957805944962` · **الأب:** Server Logs · **عدد الـoverwrites:** 8
**الوصول العام:** مخفي عن العامة
**وراثة الكاتيجوري:** مختلف — الروم عنده overwrites خاصة

| الرتبة | الصلاحيات المسموحة (Allow) | الصلاحيات الممنوعة (Deny) | الفايدة داخل الروم |
|-------|------------------------------|------------------------------|--------------------|
| `Eternals` | View Channels · Send Messages | — | يشوف الروم، يكتب |
| `Primals` | View Channels | — | يشوف الروم |
| `Mortals` | View Channels | — | يشوف الروم |
| `mod` | View Channels | — | يشوف الروم |
| `jailed` | — | View Channels | مش شايف الروم |
| `Muted` | — | Add Reactions · Send Messages · Speak · Create Public Threads · Create Private Threads · Send Messages in Threads | ممنوع يكتب، ممنوع رياكشن، ممنوع ثريدز |
| `muted` | — | Add Reactions · Send Messages · Create Public Threads · Create Private Threads | ممنوع يكتب، ممنوع رياكشن، ممنوع ثريدز |
| `@everyone` | — | View Channels | مخفي عن العامة |

### # log-invites

**النوع:** نصي · **ID:** `1418759463795425402` · **الأب:** Server Logs · **عدد الـoverwrites:** 6
**الوصول العام:** مخفي عن العامة
**وراثة الكاتيجوري:** مختلف — الروم عنده overwrites خاصة

| الرتبة | الصلاحيات المسموحة (Allow) | الصلاحيات الممنوعة (Deny) | الفايدة داخل الروم |
|-------|------------------------------|------------------------------|--------------------|
| `Eternals` | View Channels · Send Messages | — | يشوف الروم، يكتب |
| `mod` | View Channels | — | يشوف الروم |
| `jailed` | — | View Channels | مش شايف الروم |
| `Muted` | — | Add Reactions · Send Messages · Speak · Create Public Threads · Create Private Threads · Send Messages in Threads | ممنوع يكتب، ممنوع رياكشن، ممنوع ثريدز |
| `muted` | — | Add Reactions · Send Messages · Create Public Threads · Create Private Threads | ممنوع يكتب، ممنوع رياكشن، ممنوع ثريدز |
| `@everyone` | — | View Channels | مخفي عن العامة |

### # 𝗅𝗈𝗀-𝖺𝖽𝖽-𝗋𝖾𝗆𝗈𝗏𝖾-𝖾𝗆𝗈𝗃𝗂

**النوع:** نصي · **ID:** `1388688141430427668` · **الأب:** Server Logs · **عدد الـoverwrites:** 7
**الوصول العام:** مخفي عن العامة
**وراثة الكاتيجوري:** مختلف — الروم عنده overwrites خاصة

| الرتبة | الصلاحيات المسموحة (Allow) | الصلاحيات الممنوعة (Deny) | الفايدة داخل الروم |
|-------|------------------------------|------------------------------|--------------------|
| `Eternals` | View Channels · Send Messages | — | يشوف الروم، يكتب |
| `Primals` | View Channels | — | يشوف الروم |
| `Mortals` | View Channels | — | يشوف الروم |
| `mod` | View Channels | — | يشوف الروم |
| `jailed` | — | View Channels | مش شايف الروم |
| `Muted` | — | Add Reactions · Send Messages · Speak · Create Public Threads · Create Private Threads · Send Messages in Threads | ممنوع يكتب، ممنوع رياكشن، ممنوع ثريدز |
| `@everyone` | — | View Channels | مخفي عن العامة |

### # شايفك-يبتاع-الفينكورد-يبن-الفاجره

**النوع:** نصي · **ID:** `1425239579233095690` · **الأب:** Server Logs · **عدد الـoverwrites:** 7
**الوصول العام:** مخفي عن العامة
**وراثة الكاتيجوري:** مختلف — الروم عنده overwrites خاصة

| الرتبة | الصلاحيات المسموحة (Allow) | الصلاحيات الممنوعة (Deny) | الفايدة داخل الروم |
|-------|------------------------------|------------------------------|--------------------|
| `Eternals` | View Channels · Send Messages | — | يشوف الروم، يكتب |
| `Primals` | View Channels | — | يشوف الروم |
| `Mortals` | View Channels | — | يشوف الروم |
| `mod` | View Channels | — | يشوف الروم |
| `jailed` | — | View Channels | مش شايف الروم |
| `Muted` | — | Add Reactions · Send Messages · Speak · Create Public Threads · Create Private Threads · Send Messages in Threads | ممنوع يكتب، ممنوع رياكشن، ممنوع ثريدز |
| `@everyone` | — | View Channels | مخفي عن العامة |

### # ticket-transcripts

**النوع:** نصي · **ID:** `1496858450783764490` · **الأب:** Server Logs · **عدد الـoverwrites:** 7
**الوصول العام:** مخفي عن العامة
**وراثة الكاتيجوري:** مختلف — الروم عنده overwrites خاصة

| الرتبة | الصلاحيات المسموحة (Allow) | الصلاحيات الممنوعة (Deny) | الفايدة داخل الروم |
|-------|------------------------------|------------------------------|--------------------|
| `Eternals` | View Channels · Send Messages | — | يشوف الروم، يكتب |
| `Primals` | View Channels | — | يشوف الروم |
| `Mortals` | View Channels | — | يشوف الروم |
| `mod` | View Channels | — | يشوف الروم |
| `jailed` | — | View Channels | مش شايف الروم |
| `Muted` | — | Add Reactions · Send Messages · Speak · Create Public Threads · Create Private Threads · Send Messages in Threads | ممنوع يكتب، ممنوع رياكشن، ممنوع ثريدز |
| `@everyone` | — | View Channels | مخفي عن العامة |

### # log-tickets

**النوع:** نصي · **ID:** `1496860009173221556` · **الأب:** Server Logs · **عدد الـoverwrites:** 7
**الوصول العام:** مخفي عن العامة
**وراثة الكاتيجوري:** مختلف — الروم عنده overwrites خاصة

| الرتبة | الصلاحيات المسموحة (Allow) | الصلاحيات الممنوعة (Deny) | الفايدة داخل الروم |
|-------|------------------------------|------------------------------|--------------------|
| `Eternals` | View Channels · Send Messages | — | يشوف الروم، يكتب |
| `Primals` | View Channels | — | يشوف الروم |
| `Mortals` | View Channels | — | يشوف الروم |
| `mod` | View Channels | — | يشوف الروم |
| `jailed` | — | View Channels | مش شايف الروم |
| `Muted` | — | Add Reactions · Send Messages · Speak · Create Public Threads · Create Private Threads · Send Messages in Threads | ممنوع يكتب، ممنوع رياكشن، ممنوع ثريدز |
| `@everyone` | — | View Channels | مخفي عن العامة |

### # log-channels

**النوع:** نصي · **ID:** `1388688109817823355` · **الأب:** Server Logs · **عدد الـoverwrites:** 8
**الوصول العام:** مخفي عن العامة
**وراثة الكاتيجوري:** مختلف — الروم عنده overwrites خاصة

| الرتبة | الصلاحيات المسموحة (Allow) | الصلاحيات الممنوعة (Deny) | الفايدة داخل الروم |
|-------|------------------------------|------------------------------|--------------------|
| `Eternals` | View Channels · Send Messages | — | يشوف الروم، يكتب |
| `Primals` | View Channels | — | يشوف الروم |
| `Mortals` | View Channels | — | يشوف الروم |
| `mod` | View Channels | — | يشوف الروم |
| `jailed` | — | View Channels | مش شايف الروم |
| `Muted` | — | Add Reactions · Send Messages · Speak · Create Public Threads · Create Private Threads · Send Messages in Threads | ممنوع يكتب، ممنوع رياكشن، ممنوع ثريدز |
| `muted` | — | Add Reactions · Send Messages · Create Public Threads · Create Private Threads | ممنوع يكتب، ممنوع رياكشن، ممنوع ثريدز |
| `@everyone` | — | View Channels | مخفي عن العامة |

### # security

**النوع:** نصي · **ID:** `1498693200326426624` · **الأب:** Server Logs · **عدد الـoverwrites:** 7
**الوصول العام:** مخفي عن العامة
**وراثة الكاتيجوري:** مختلف — الروم عنده overwrites خاصة

| الرتبة | الصلاحيات المسموحة (Allow) | الصلاحيات الممنوعة (Deny) | الفايدة داخل الروم |
|-------|------------------------------|------------------------------|--------------------|
| `Eternals` | View Channels · Send Messages | — | يشوف الروم، يكتب |
| `Primals` | View Channels | — | يشوف الروم |
| `Mortals` | View Channels | — | يشوف الروم |
| `mod` | View Channels | — | يشوف الروم |
| `jailed` | — | View Channels | مش شايف الروم |
| `Muted` | — | Add Reactions · Send Messages · Speak · Create Public Threads · Create Private Threads · Send Messages in Threads | ممنوع يكتب، ممنوع رياكشن، ممنوع ثريدز |
| `@everyone` | — | View Channels | مخفي عن العامة |

### # moderation-log

**النوع:** نصي · **ID:** `1505429907659030538` · **الأب:** Server Logs · **عدد الـoverwrites:** 8
**الوصول العام:** مخفي عن العامة
**وراثة الكاتيجوري:** مختلف — الروم عنده overwrites خاصة

| الرتبة | الصلاحيات المسموحة (Allow) | الصلاحيات الممنوعة (Deny) | الفايدة داخل الروم |
|-------|------------------------------|------------------------------|--------------------|
| `Eternals` | View Channels · Send Messages | — | يشوف الروم، يكتب |
| `Primals` | View Channels | — | يشوف الروم |
| `Mortals` | View Channels | — | يشوف الروم |
| `mod` | View Channels | — | يشوف الروم |
| `jailed` | — | View Channels | مش شايف الروم |
| `Muted` | — | Add Reactions · Send Messages · Speak · Create Public Threads · Create Private Threads · Send Messages in Threads | ممنوع يكتب، ممنوع رياكشن، ممنوع ثريدز |
| `muted` | — | Add Reactions · Send Messages · Create Public Threads · Create Private Threads | ممنوع يكتب، ممنوع رياكشن، ممنوع ثريدز |
| `@everyone` | — | View Channels | مخفي عن العامة |

### # nova-logs

**النوع:** نصي · **ID:** `1552815202318290985` · **الأب:** Server Logs · **عدد الـoverwrites:** 6
**الوصول العام:** مخفي عن العامة
**وراثة الكاتيجوري:** مختلف — الروم عنده overwrites خاصة

| الرتبة | الصلاحيات المسموحة (Allow) | الصلاحيات الممنوعة (Deny) | الفايدة داخل الروم |
|-------|------------------------------|------------------------------|--------------------|
| `Eternals` | View Channels · Send Messages | — | يشوف الروم، يكتب |
| `mod` | View Channels | — | يشوف الروم |
| `jailed` | — | View Channels · Send Messages | مش شايف الروم |
| `Muted` | — | Send Messages | ممنوع يكتب |
| `muted` | — | Add Reactions · Send Messages · Create Public Threads · Create Private Threads | ممنوع يكتب، ممنوع رياكشن، ممنوع ثريدز |
| `@everyone` | — | View Channels | مخفي عن العامة |


---

## 📁 archive

**كاتيجوري · ID:** `1504073964878823435` · **عدد الأبناء:** 3 · **Overwrites:** 1
**الوصول العام:** مخفي عن العامة

| الرتبة | الصلاحيات المسموحة (Allow) | الصلاحيات الممنوعة (Deny) | الفايدة داخل الروم |
|-------|------------------------------|------------------------------|--------------------|
| `@everyone` | — | View Channels · Connect | مخفي عن العامة |

> الكاتيجوري بيورّث الـoverwrites دي لأي روم متزامن معاه. لو الروم عنده overwrites خاصة، هتلاقيها في جدوله.

### # voiceless

**النوع:** نصي · **ID:** `1404658038677311508` · **الأب:** archive · **عدد الـoverwrites:** 4
**الوصول العام:** مخفي عن العامة
**وراثة الكاتيجوري:** مختلف — الروم عنده overwrites خاصة

| الرتبة | الصلاحيات المسموحة (Allow) | الصلاحيات الممنوعة (Deny) | الفايدة داخل الروم |
|-------|------------------------------|------------------------------|--------------------|
| `jailed` | — | View Channels · Send Messages | مش شايف الروم |
| `Muted` | — | Add Reactions · Send Messages · Speak · Create Public Threads · Create Private Threads · Send Messages in Threads | ممنوع يكتب، ممنوع رياكشن، ممنوع ثريدز |
| `saint` | — | View Channels · Use External Apps | مش شايف الروم |
| `@everyone` | Use Voice Activity | View Channels · Send Messages · Mention Everyone · Create Public Threads · Create Private Threads · Send Messages in Threads | مخفي عن العامة، ممنوع ثريدز، ممنوع منشن الكل |

### 📢 game-role

**النوع:** إعلانات · **ID:** `1430467950951010324` · **الأب:** archive · **عدد الـoverwrites:** 3
**الوصول العام:** مخفي عن العامة
**وراثة الكاتيجوري:** مختلف — الروم عنده overwrites خاصة

| الرتبة | الصلاحيات المسموحة (Allow) | الصلاحيات الممنوعة (Deny) | الفايدة داخل الروم |
|-------|------------------------------|------------------------------|--------------------|
| `jailed` | — | View Channels · Send Messages | مش شايف الروم |
| `Muted` | — | Add Reactions · Send Messages · Speak · Create Public Threads · Create Private Threads · Send Messages in Threads | ممنوع يكتب، ممنوع رياكشن، ممنوع ثريدز |
| `@everyone` | Read Message History | Create Invite · Manage Channels · Add Reactions · View Channels · Send Messages · Send TTS Messages · Manage Messages · Embed Links · Attach Files · Mention Everyone · Use External Emojis · Manage Roles · Manage Webhooks · Use Application Commands · Manage Threads · Create Public Threads · Create Private Threads · Use External Stickers · Send Messages in Threads · Use Embedded Activities · Send Voice Messages · Send Polls · Use External Apps · Pin Messages · Bypass Slowmode | مخفي عن العامة، ممنوع رياكشن، ممنوع ثريدز، ممنوع استفتاءات… |

### # ideas

**النوع:** نصي · **ID:** `1508064377050497024` · **الأب:** archive · **عدد الـoverwrites:** 3
**الوصول العام:** مخفي عن العامة
**وراثة الكاتيجوري:** مختلف — الروم عنده overwrites خاصة

| الرتبة | الصلاحيات المسموحة (Allow) | الصلاحيات الممنوعة (Deny) | الفايدة داخل الروم |
|-------|------------------------------|------------------------------|--------------------|
| `jailed` | — | View Channels · Send Messages | مش شايف الروم |
| `Muted` | — | Add Reactions · Send Messages · Speak · Create Public Threads · Create Private Threads · Send Messages in Threads | ممنوع يكتب، ممنوع رياكشن، ممنوع ثريدز |
| `@everyone` | — | View Channels | مخفي عن العامة |


---

## 📁 underground

**كاتيجوري · ID:** `1399812905976729650` · **عدد الأبناء:** 6 · **Overwrites:** 2
**الوصول العام:** مخفي عن العامة

| الرتبة | الصلاحيات المسموحة (Allow) | الصلاحيات الممنوعة (Deny) | الفايدة داخل الروم |
|-------|------------------------------|------------------------------|--------------------|
| `jailed` | View Channels | — | يشوف الروم |
| `@everyone` | — | View Channels | مخفي عن العامة |

> الكاتيجوري بيورّث الـoverwrites دي لأي روم متزامن معاه. لو الروم عنده overwrites خاصة، هتلاقيها في جدوله.

### 🔊 2 lesbians;1

**النوع:** صوتي · **ID:** `1569699004831375481` · **الأب:** underground · **عدد الـoverwrites:** 2
**الوصول العام:** مخفي عن العامة
**وراثة الكاتيجوري:** مختلف — الروم عنده overwrites خاصة

| الرتبة | الصلاحيات المسموحة (Allow) | الصلاحيات الممنوعة (Deny) | الفايدة داخل الروم |
|-------|------------------------------|------------------------------|--------------------|
| `jailed` | — | View Channels · Send Messages | مش شايف الروم |
| `@everyone` | — | View Channels | مخفي عن العامة |

### 🔊 عمر بيسب over ليج

**النوع:** صوتي · **ID:** `1569698969410601001` · **الأب:** underground · **عدد الـoverwrites:** 2
**الوصول العام:** مخفي عن العامة
**وراثة الكاتيجوري:** مختلف — الروم عنده overwrites خاصة

| الرتبة | الصلاحيات المسموحة (Allow) | الصلاحيات الممنوعة (Deny) | الفايدة داخل الروم |
|-------|------------------------------|------------------------------|--------------------|
| `jailed` | — | View Channels · Send Messages | مش شايف الروم |
| `@everyone` | — | View Channels | مخفي عن العامة |

### 🔊 2 lesbians;3

**النوع:** صوتي · **ID:** `1529939280288547006` · **الأب:** underground · **عدد الـoverwrites:** 2
**الوصول العام:** مخفي عن العامة
**وراثة الكاتيجوري:** مختلف — الروم عنده overwrites خاصة

| الرتبة | الصلاحيات المسموحة (Allow) | الصلاحيات الممنوعة (Deny) | الفايدة داخل الروم |
|-------|------------------------------|------------------------------|--------------------|
| `jailed` | View Channels | Send Messages | يشوف الروم |
| `@everyone` | — | View Channels · Connect | مخفي عن العامة |

### # news

**النوع:** نصي · **ID:** `1569708134518489148` · **الأب:** underground · **عدد الـoverwrites:** 2
**الوصول العام:** مخفي عن العامة
**وراثة الكاتيجوري:** متزامن — نفس الـoverwrites بالظبط

| الرتبة | الصلاحيات المسموحة (Allow) | الصلاحيات الممنوعة (Deny) | الفايدة داخل الروم |
|-------|------------------------------|------------------------------|--------------------|
| `jailed` | View Channels | — | يشوف الروم |
| `@everyone` | — | View Channels | مخفي عن العامة |

### # السجن

**النوع:** نصي · **ID:** `1570173139852329060` · **الأب:** underground · **عدد الـoverwrites:** 3
**الوصول العام:** مخفي عن العامة
**وراثة الكاتيجوري:** مختلف — الروم عنده overwrites خاصة

| الرتبة | الصلاحيات المسموحة (Allow) | الصلاحيات الممنوعة (Deny) | الفايدة داخل الروم |
|-------|------------------------------|------------------------------|--------------------|
| `Cartel` | View Channels | — | يشوف الروم |
| `jailed` | View Channels · Send Messages | — | يشوف الروم، يكتب |
| `@everyone` | — | View Channels | مخفي عن العامة |

### # cmd

**النوع:** نصي · **ID:** `1569699064352739368` · **الأب:** underground · **عدد الـoverwrites:** 2
**الوصول العام:** مخفي عن العامة
**وراثة الكاتيجوري:** متزامن — نفس الـoverwrites بالظبط

| الرتبة | الصلاحيات المسموحة (Allow) | الصلاحيات الممنوعة (Deny) | الفايدة داخل الروم |
|-------|------------------------------|------------------------------|--------------------|
| `jailed` | View Channels | — | يشوف الروم |
| `@everyone` | — | View Channels | مخفي عن العامة |


---

## 7) ملاحظات وتحليل

### الأنماط المتكررة

- **13 روم** فيهم `@everyone` ممنوع من `Send Messages` — أغلبها رومات معلومات/لوجز/رولز/ألوان (قراءة فقط).
- **45 روم** فيهم `@everyone` ممنوع من `View Channels` — رومات مخفية عن العامة (ستاف/لوجز/أرشيف).
- **14 روم** فيهم `@everyone` ممنوع من `Connect` — فويس مخصص لرتب معينة.
- **2 كاتيجوري** بدون overwrites أصلًا (`Share your tastes.` و`create your own`) — أبناؤهم هما اللي عليهم القيود.
- أكتر رتب مستخدمة في الـoverwrites: `jailed` (68) · `@everyone` (68) · `Muted` (49) · `Eternals` (33) · `Primals` (29) · `mod` (28) · `Mortals` (24) · `muted` (17) · `saint` (5) · `gif` (1) · `Pic` (1) · `Angels` (1).
- **jailed / Muted / muted** بيظهروا كـDeny في أغلب الرومات — السجن والكتم بيتم من الرتبة + overwrite الروم، مش من صلاحيات الرتبة نفسها.
- الكاتيجوري المتزامن بينسخ الـoverwrites لكل أبنائه — عشان كده فيه رومات كتير بنفس الجدول بالظبط.

### حالات خاصة

- **`rules`**: `@everyone` ممنوع يكتب/يعمل ثريدز/استفتاءات — قراءة فقط. `jailed` محجوب عن الرؤية والكتابة. `Muted` ممنوع من الرياكشن والكتابة والكلام والثريدز.
- **الرومات/الكاتيجوريهات الخاصة** (`handling`، `Server Logs`، إلخ): `@everyone` ممنوع من `View Channels` و/أو `Connect` — الوصول لرتب الستاف بس.
- **`colors` و`roles`**: `@everyone` ممنوع يكتب، وعلى مستوى الرتبة `Color-Chan` عنده `Manage Roles` عشان يوزّع الألوان/الرتب.
- **`create your own`**: كاتيجوري من غير overwrites، جواه `control` (نصي) و`click me` (صوتي) — إعداد TempVoice لإنشاء فويسات مؤقتة.
- **`control`**: `@everyone` عنده `View Channels` بس، وممنوع من `Send Messages` والثريدز — لوحة تحكم للبوت، مش روم كتابة.
- **`jailed`** عنده Allow للرؤية **والكتابة** في روم `السجن` — المسجون بيشوف روم السجن ويقدر يكتب فيه، وباقي الرومات غالبًا مقفولة عليه.
- **الرتب الإدارية العليا** عندها Administrator — فمفيش overwrite بيأثر عليها أصلًا.

### الدروس المستفادة لـ CIA

1. القيود في bleed معمولة بـ**overwrites على الرتب**، مش بصلاحيات الرتبة — وده الأسلوب الصح والآمن.
2. `@everyone` هو خط الدفاع الأول: منع الكتابة في المعلومات واللوجز، ومنع الرؤية في الحساس.
3. رتب المنع (`jailed`/`Muted`) صفر صلاحيات + Deny في الروم = فصل واضح بين "الرتبة" و"المكان".
4. في CIA: 8 رتب بدون ألوان للصلاحيات + 26 رول ملون كوسمتيك + `Detained` بصفر صلاحيات وDeny في الرومات العامة = نفس الفلسفة بشكل أبسط.
5. أي بوت محتاج صلاحية (زي Color-Chan وManage Roles) يتاخد بالحد الأدنى — مش Admin.

---

**آخر تحديث:** 8 ديسمبر 2026 — جمع الصلاحيات على مستوى الرتب والرومات مكتمل.
**قراءة فقط:** مفيش أي تعديل أو إرسال أو حذف في سيرفر bleed أثناء الجمع.
