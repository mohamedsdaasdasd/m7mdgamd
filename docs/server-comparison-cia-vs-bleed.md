# مقارنة: CIA (725429161472032839) ضد bleed (711340665132417066)

> تاريخ القياس: 7 ديسمبر 2026 — القراءة تمت من نفس حساب الديسكورد، بدون أي كتابة أو تعديل في أي سيرفر.
>
> **ملاحظة:** قسم "الرولز" في آخر الملف ده اقتراح قديم — التصميم المعتمد هو [blueprint-v0.4.md](./blueprint-v0.4.md) (38 رول، بدون Levels). مصفوفة صلاحيات bleed الكاملة: [bleed-roles-permissions.md](./bleed-roles-permissions.md) · صلاحيات كل رتبة داخل كل روم: [bleed-channel-permissions.md](./bleed-channel-permissions.md).

---

## 1) الأرقام الأساسية

| البند | CIA (سيرفرك) | bleed | الفرق |
|-------|---------------|-------|-------|
| الأعضاء | 8,850 | 5,318 | أنت +3,532 |
| أونلاين وقت القياس | 57 | 806 | bleed ×14.1 |
| نسبة الأونلاين | 0.64% | 15.16% | bleed ×23.5 |
| Boosts | 3 | 22 | bleed ×7.3 |
| مستوى البوست | No Level | Level 3 | — |
| تاريخ الإنشاء | يونيو 2020 | مايو 2020 | متقاربين |
| الرولز | 31 | 142 | bleed ×4.6 |
| البوتات | 21 | 36 | bleed ×1.7 |
| إجمالي الرومات | 31 | 60 | bleed ×1.9 |
| رومات كتابة | 19 | 46 | bleed ×2.4 |
| رومات صوت | 10 | 10 | متساوي |
| Announcements | 1 | 4 | bleed ×4 |
| Forum | 1 | 0 | أنت +1 |
| الكاتيجوري | 8 (+1 مكرر) | 11 | bleed +2 |
| AutoMod | 0/8 | 3/7 | bleed أفضل |
| Raid Protection | 2/3 | 3/3 | bleed أفضل |
| DM & Spam | 5/5 | 5/5 | متساوي |
| Permissions | 2/3 | 3/3 | bleed أفضل |
| Onboarding | OFF | ON (16 default channel) | bleed أفضل |
| Welcome Screen | شغال لكن فيه روم محذوف | Server Guide مكتمل | bleed أفضل |
| Discovery | مش مفعل | Discoverable | bleed أفضل |
| وصف السيرفر | فاضي | مكتوب | bleed أفضل |

**الخلاصة:** عدد الأعضاء مش مقياس. عندك 3,500 عضو زيادة، ومع ذلك bleed عنده 14 ضعف الأونلاين ونسبة تفاعل أعلى ~23 مرة. سيرفرك شكله "مقفول" مش "مشهور".

---

## 2) الناقص في CIA (بالأدلة)

### الهوية
- وصف السيرفر فاضي.
- Server Tag عندك "CIA" — كويس، لكن مفيش وصف أو ترحيب يشرح السيرفر.
- Welcome Screen فيه بند "About We" لروم محذوف — مكسور.
- Welcome Screen التعديل عليه disabled لأن Onboarding مقفول.

### البنية
- 31 روم إجمالي، لكن 8 منهم لوجات ProBot تلقائية (`ProJoin-Disconnect-Voice`, `ProBan-Unban`, `ProLogs`...) — يعني العضو بيشوف ~11 روم كتابة بس.
- مفيش: start-here, introductions, roles/self-assign, suggestions, media/art, clips, bot-commands, boosters, events, ticket واضح.
- #rules مدفون تحت كاتيجوري ديكوري، ومش أول روم.
- كاتيجوري `──── ୨୧ ────` مكرر مرتين.
- كاتيجوري "department of defense" فيه فويس بس، و"chatter" فيه talking/commanding/fishing/redacted — أسماء مش واضحة.
- أسماء الرومات خليط: إنجليزي عادي + عربي + يونيكود ديكوري + ثيم CIA. مفيش توحيد.

### الرولز
- 31 رول فقط، أغلبهم 0–2 عضو:
  - Emperor (2), KinGs (8,595), Security (1), Close Friends (134), Crimson (2), Members (8,481).
  - رولات فاضية/ميتة: dd (0), الخط الديكوري (0), Muted (0), new role (0).
  - رولات بوتات قديمة: Groovy, MEE6, Xenon, Lara✨, LunaBot, Prism, ProSafe, Reaction Roles, ServerStats, InviteLogger, GiveawayBot, Fizbo, ProBot.
- مفيش color roles، مفيش tiers، مفيش game/interest roles، مفيش self-assign.

### البوتات
- 21 بوت، فيهم:
  - **Groovy** — خدمة موسيقى متوقفة من 2021، مش شغال.
  - **InviteLogger** — متضاف مرتين (تكرار).
  - **MEE6 + YAGPDB + ProBot + ProSafe + Xenon + Security** — تداخل كبير في المودريشن/الحماية/اللوجز.
  - **MEE6, YAGPDB, ProBot** — ليفل/ترحيب/لوجز مكرر.
- ناقص بوتات أساسية: Ticket Tool, TempVoice, Color-Chan, AutoReacter, StickyBot, Statbot, Invite Tracker, Boogie/Jockie, Tatsu, Keto.
- مفيش webhooks ولا channels followed.

### الأمان
- AutoMod **0/8** — مفيش أي قاعدة أوتومود.
- Raid Protection **2/3**.
- Permissions **2/3**.
- bleed: 3/7 أوتومود، 3/3 raid، 3/3 permissions.

### الدعم والتشغيل
- مفيش #ticket. فيه #support + Application Bot فقط.
- في فورم السيرفر بوست "التكت مش راضي يتفتح" — دليل إن الدعم مش شغال.
- اللوجز كلها بوت ProBot بأسماء تلقائية غير منظمة.

### التفاعل
- 57 أونلاين من 8,850 = 0.64%.
- فويس واحد شغال (Congress) — الباقي فاضي.
- مفيش events ظاهرة.
- مفيش streaks/games/art/suggestions/playlist.
- bleed عنده 46 روم كتابة، 10 فويس، 142 رول، 16 default channel في الـonboarding، و806 أونلاين.

### النمو
- مش Discoverable، ومفيش bump/proof channels.
- bleed Discoverable — يعني بيجيله أعضاء جدد من Discovery.

---

## 3) حاجات في bleed مش لازم تقلدها

- **142 رول** — أغلبهم رولات هزار/ألوان/كوستوم، مش Hierarchy منظمة. ده مش "احترافية"، ده فوضى.
- **36 بوت** — فيهم 10 بوتات حماية/مودريشن متداخلة، 4 موسيقى، 3 تذاكر، 4 جيف أواي. تكرار مش قوة.
- **18 روم لوج** — كتير جدًا؛ 4–5 لوجات منظمة كفاية.

خد من bleed: **الـonboarding، الدعم، اللوجز، color roles، الفعاليات، الرومات الاجتماعية، Discovery**.
سيب: **التكرار**.

---

## 4) خطة تجعل CIA أحسن من bleed

### المرحلة 0 — النهاردة (ساعة تقريبًا)
1. اكتب وصف السيرفر + Tagline + بانر وأيقونة واضحة.
2. فعّل Onboarding: 6–8 Default Channels + 2–3 أسئلة + Welcome Message + To-Do.
3. صلّح أو امسح Welcome Screen القديم (بند "About We" المكسور).
4. فعّل AutoMod: spam, invites, links, slurs, caps, mentions (6 قواعد).
5. ارفع Raid Protection لـ3/3 وPermissions لـ3/3.
6. احذف الرولز الميتة: dd, الخط الديكوري, new role, Groovy, Xenon, Lara, LunaBot, Prism, ProSafe, Reaction Roles, ServerStats, InviteLogger المكرر.
7. شيل بوت Groovy (متوقف) وبوت InviteLogger الزيادة.
8. ضيف: Ticket Tool + #ticket, Statbot, Invite Tracker, Color-Chan, AutoReacter, StickyBot, TempVoice.

### المرحلة 1 — هذا الأسبوع (إعادة بناء)
**5 كاتيجوري × ~25 روم:**

1. **THE AGENCY**
   - `briefing-room` (start here)
   - `the-protocol` (rules)
   - `dispatches` (announcements)
   - `chain-of-command` (roles)
   - `new-recruits` (introductions)

2. **THE FLOOR**
   - `the-floor` (general)
   - `off-the-record` (off-topic)
   - `surveillance` (media)
   - `redacted` (memes)
   - `case-files` (art)
   - `dead-drop` (suggestions)

3. **OPERATIONS**
   - `missions` (events)
   - `operations-calendar`
   - `field-notes` (streaks)
   - `war-games` (gaming)
   - `ghost-frequency` (bot commands)

4. **SUPPORT**
   - `help-desk`
   - `safe-house` (ticket)
   - `reports`
   - `liaison` (partnerships/staff)

5. **SECURE VOICE**
   - `briefing-room` (voice)
   - `war-room`
   - `safe-house`
   - `ghost-frequency`
   - `music`

**الرولز (~30 بدل 31 الفوضوية):**
- Director → Deputy Director → Handler (Admin) → Agent (Mod) → Analyst (Staff) → Partner → Booster → Veteran → Agent (Member) → Recruit → Muted.
- Color roles عبر Color-Chan (5–8 ألوان).
- Game/interest roles (VALORANT, Minecraft, etc.).
- Level tiers عبر Tatsu/ProBot: Recruit → Field Agent → Senior Agent → Special Agent → Legend.

**تنظيف:**
- سيب #rules أول روم.
- امسح الكاتيجوري الديكوري المكرر.
- وحّد أسماء الرومات: lowercase-hyphen، إنجليزي واضح.
- اللوجز: `mod-log`, `join-leave`, `message-log`, `ticket-log` — 4 رومات بس.

### المرحلة 2 — أول أسبوعين (المحتوى)
- سؤال يومي + meme prompt + art prompt.
- فعاليتين أسبوعيًا: Game Night + Voice Night.
- نظام مستويات + مكافآت كل 10 ليفل.
- Streaks + Giveaway أسبوعي.
- افتح #suggestions ورد على كل اقتراح.
- StickyBot في #start-here لدليل السيرفر.
- bump مع DISBOARD + شراكات.
- قدّم على Discovery بعد 2–3 أسابيع نشاط.

### المرحلة 3 — أول شهر (الأرقام)
أهداف واقعية:
- 30 يوم: 150+ أونلاين (1.7%)
- 60 يوم: 300+ أونلاين (3.4%)
- 90 يوم: 500+ أونلاين (5.6%)
- 6 شهور: 800+ أونلاين (9%+) — تعدّي bleed في النسبة
- 15+ boosts
- 100+ رسالة/يوم من الأعضاء
- 10+ ساعات فويس/أسبوع
- 30% أعضاء راجعين أسبوعيًا

---

## 5) موضوع الـ8,850 عضو

- **متبدأش بالتقليم.** الأول حملة إحياء 2–3 أسابيع: إعلان + فعاليات + تفعيل الأعضاء القدامى.
- بعدها شيل الرول عن اللي مش دخل 60–90 يوم — **مش kick**.
- 1,000–2,000 عضو متفاعل أحسن من 8,850 ميت.
- قارن دايماً بالنسبة المئوية، مش بالعدد.

---

## 6) ملاحظات

- الأرقام بتتغير مع الوقت (الأونلاين خصوصًا).
- عدد الرومات اللي شوفته هو اللي متاح للحساب الحالي؛ لو فيه رومات مخفية بالصلاحيات، العدد الحقيقي أكبر.
- أي تعديل لازم يتأكد إن الحساب عنده Manage Server / Manage Channels / Manage Roles قبل التنفيذ.
- مفيش أي كتابة أو تعديل تم في السيرفرين أثناء جمع البيانات.
