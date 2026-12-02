# KEDT Website

نسخه بازطراحی‌شده وب‌سایت KEDT با Next.js، React و TypeScript.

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

متغیر `NEXT_PUBLIC_API_URL` باید آدرس پایه بک‌اند را نشان بدهد؛ برای اجرای محلی مقدار نمونه در `Frontend/.env.example` قرار دارد.

## اجرای بک‌اند

```bash
cd Backend
npm install
npm run server
```

متغیرهای لازم بک‌اند در `Backend/.env.example` توضیح داده شده‌اند. برای استقرار Vercel، مقدار `CLIENT_URL` باید دامنه فرانت‌اند و `MONGODB_URL` باید رشته اتصال MongoDB باشد.

## نکات استقرار

- فرانت‌اند و بک‌اند جداگانه مستقر می‌شوند.
- بک‌اند برای Vercel، Express app را به‌عنوان handler خروجی می‌دهد و در اجرای محلی از `app.listen` استفاده می‌کند.
- آدرس API در تنظیمات محیطی فرانت‌اند تنظیم می‌شود.
- مسیرهای `/sitemap.xml` و `/robots.txt` توسط Next.js تولید می‌شوند.
- هیچ فایل یا داده‌ای از دیتابیس در این بسته بازنویسی نشده است.
