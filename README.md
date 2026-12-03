# KEDT Website

وب‌سایت شخصی کیارش اقبالی با Next.js، React، TypeScript و Express.js. نسخه حاضر علاوه بر پورتفولیو و وبلاگ MDX، آمار بازدید و واکنش‌های مشترک را با Neon PostgreSQL ذخیره می‌کند.

## ساختار پروژه

- `Frontend/`: وب‌سایت Next.js و رابط کاربری
- `Backend/`: API مبتنی بر Express.js برای بازدیدها و لایک/دیسلایک
- `Backend/src/migrations/001_reactions.sql`: ساختار جدول و ایندکس‌های دیتابیس

## اجرای فرانت‌اند

```bash
cd Frontend
npm ci
npm run dev
```

برای ساخت نسخه Production:

```bash
npm run build
npm run start
```

متغیر `NEXT_PUBLIC_API_URL` باید Origin بک‌اند مستقرشده را بدون اسلش انتهایی نشان دهد. برای اجرای محلی، نمونه آن در `Frontend/.env.example` قرار دارد.

## اجرای بک‌اند

```bash
cd Backend
npm install
cp .env.example .env
npm run server
```

متغیرهای لازم در `Backend/.env.example` توضیح داده شده‌اند. `DATABASE_URL` باید رشته اتصال pooled دیتابیس Neon و `IP_HASH_SECRET` باید یک راز تصادفی طولانی باشد.

## استقرار روی Vercel

### Backend

- Root Directory: `Backend`
- Neon را از Vercel Marketplace به پروژه Backend متصل کنید.
- متغیرهای `DATABASE_URL`، `IP_HASH_SECRET` و `CORS_ORIGINS` را در محیط Production تنظیم کنید.
- `CORS_ORIGINS` برای دامنه اصلی: `https://kedt.ir,https://www.kedt.ir`
- پس از تنظیم متغیرها، Backend را Redeploy کنید.

### Frontend

- Root Directory: `Frontend`
- متغیر `NEXT_PUBLIC_API_URL` را روی آدرس Backend Vercel تنظیم کنید؛ برای نمونه `https://kedt-website-qleu-mu.vercel.app`.
- پس از تغییر متغیر، Frontend را Redeploy کنید.

### بررسی سلامت API

مسیر زیر باید پاسخ JSON با `status: "ok"` و `database: "connected"` برگرداند:

```text
https://<backend-vercel-domain>/health
```

## دیتابیس و حریم خصوصی

- همه کاربران از یک دیتابیس PostgreSQL مشترک استفاده می‌کنند.
- جدول `reactions` باید یک‌بار پیش از انتشار با اجرای `Backend/src/migrations/001_reactions.sql` در Neon SQL Editor ایجاد شود؛ API هنگام درخواست کاربران DDL اجرا نمی‌کند.
- IP خام بازدیدکنندگان ذخیره نمی‌شود؛ مقدار آن با HMAC-SHA256 و `IP_HASH_SECRET` به شناسه هش‌شده تبدیل می‌شود.
- محدودیت رأی بر اساس IP هش‌شده است؛ بنابراین کاربران پشت یک IP عمومی مشترک ممکن است یک هویت رأی داشته باشند.
- اطلاعات قبلی MongoDB به‌صورت خودکار منتقل نمی‌شود. دیتابیس قدیمی را تا زمان تصمیم درباره انتقال آمار تاریخی حذف نکنید.
- Vercel Functions فایل‌سیستم پایدار برای SQLite محلی ارائه نمی‌کنند؛ دیتابیس مشترک باید سرویس ذخیره‌سازی خارجی و پایدار داشته باشد.

## API

- `GET /health`: بررسی اتصال دیتابیس و آماده بودن API
- `GET /reaction`: ثبت بازدید یکتا و دریافت تعداد بازدید، لایک و دیسلایک
- `POST /reaction/like`: ثبت لایک یکتا
- `POST /reaction/dislike`: ثبت دیسلایک یکتا

## امنیت

- فایل‌های `.env` و مقادیر محرمانه را به Git اضافه نکنید.
- از `IP_HASH_SECRET` تصادفی و محرمانه استفاده کنید.
- برای اتصال سرورلس، از رشته اتصال pooled ارائه‌شده توسط Neon استفاده کنید.
