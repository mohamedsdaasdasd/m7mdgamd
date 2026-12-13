# HANDOFF — مشروع CIA Discord (`CIA Architect`)

> **آخر تحديث:** 13 ديسمبر 2026
> **الحالة الفعلية:** البوت **`Rukia#1879`** (الاسم القديم `CIA Architect`) مبني بالكامل، ومستضاف 24/7 مجانًا على **SillyDev**، ومتصل الآن بسيرفر CIA (`725429161472032839`) ومسجّل 15 سلاش كوماند.
> **سيرفر CIA الأصلي (`725429161472032839`):** تم فحصه (قراءة فقط) وحفظ هيكله في `data/server-structure.json` — **لم يتم تعديل أي شيء فيه بعد.**

---

## 0) الاستضافة الحالية (SillyDev)
- **المنصة:** [SillyDev](https://sillydev.co.uk) — خطة مجانية 24/7: 256 MB RAM، 25% CPU، 1 GB disk، بدون كارت وبدون تجديد يدوي.
- **السيرفر:** `cia-rukia` — identifier `4f33abe4` — Node.js 22.
- **المصدر:** GitHub `mohamedsdaasdasd/m7mdgamd` فرع `main`، مربوط كـ Public Git URL. النشر **يدوي** من لوحة SillyDev → Git (النشر التلقائي غير مفعّل مع روابط URL).
- **ملف التشغيل:** `index.js` (يستدعي `src/index.js bot`)، و`MAIN_FILE=index.js` في `sillydev.conf`.
- **الأسرار:** ملف `.env` موجود داخل السيرفر فقط وغير مرفوع على Git؛ النشر الجديد لا يمسحه لأنه ملف غير مُدار (kept).
- **ملاحظة:** الاستضافة القديمة `bot-hosting.net` (تجديد كل 4 أيام) اتوقفت؛ البوت بقى نسخة واحدة فقط.

---

## 1) ملخص المعمارية المعتمدة
- **الخطة الكاملة:** انظر [PLAN.md](./PLAN.md).
- **المبدأ:** الإبقاء على رومات ورولز CIA الحالية، إضافة الناقص فقط (`#roles` + 6 رومات لوجز)، وتطبيق صلاحيات الرتب و Channel Overwrites و AutoMod المستوحاة من سيرفر `bleed` (`docs/bleed-*.md`).
- **البوت الشامل (`src/`):** يغطي Auto-Role عند الدخول (`Members` + 3 Ping Roles) + الترحيب في `#talking` + اختيار الألوان والرولز في `#roles` + التذاكر في `#support` + الفويس المؤقت (`Creator Channel` + `#control`) + اللوجز الـ 6 زي ProBot + أوامر الإدارة والسحوبات.

---

## 2) ملفات المرجع (`docs/`)
- `docs/bleed-full-inventory.md` — الجرد الشامل لسيرفر `bleed`
- `docs/bleed-roles-permissions.md` — صلاحيات الـ `143` رول في `bleed`
- `docs/bleed-channel-permissions.md` — صلاحيات القنوات (`325` overwrite) في `bleed`
- `docs/bleed-automod.md` — الـ 7 قواعد لـ AutoMod في `bleed`
- `docs/bleed-bots-report.md` — تدقيق الـ 36 بوت في `bleed`
- `docs/server-comparison-cia-vs-bleed.md` — مقارنة CIA مع `bleed`

---

## 3) الأوامر المتاحة
```bash
npm run inspect              # فحص هيكل السيرفر (قراءة فقط)
npm run setup                # معاينة التغييرات على السيرفر بدون تعديل (dry-run)
npm run setup -- --apply     # تطبيق التغييرات على السيرفر بعد الموافقة
npm run bot                  # تشغيل البوت محلياً
```

---

## 4) الخطوة الجاية (تنتظر موافقة صاحب السيرفر فقط)
1. تشغيل `npm run setup` (dry-run) على `CIA` (`725429161472032839`) لمراجعة التغييرات.
2. بعد الموافقة الصريحة: رفع رول `CIA Architect` فوق رتب الأعضاء والألوان، تشغيل `npm run setup -- --apply`، والتأكد أن `GUILD_ID` على SillyDev مضبوط على `725429161472032839` (مضبوط بالفعل).
