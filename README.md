# CIA Discord Bot & Server Toolkit

مشروع موحد لإعادة تنظيم سيرفر **CIA** (`725429161472032839`) وبناء بوت ديسكورد مخصص له بـ **Node.js** (`discord.js`).

## الملفات الأساسية

- `PLAN.md` — الخطة الموحدة ومراحل التنفيذ.
- `HANDOFF.md` — تسليم المشروع + برومبتات جاهزة للموديل الجديد.
- `src/` — كود البوت وأدوات فحص وتجهيز السيرفر.
- `docs/` — تقارير المقارنة والمرجع (`bleed-bots-report.md`، `bleed-full-inventory.md`، `bleed-roles-permissions.md`، `bleed-channel-permissions.md`، `bleed-automod.md`، `server-comparison-cia-vs-bleed.md`، `blueprint-v0.4.md`، `preview.html`).
- `.env.example` — نموذج ملف الإعدادات (انسخه إلى `.env` وضع التوكن فيه).

## التشغيل المبدئي

```bash
npm install
copy .env.example .env
# ضع DISCORD_TOKEN داخل .env
npm run inspect
```
