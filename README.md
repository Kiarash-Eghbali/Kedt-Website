# KEDT Website

وب‌سایت شخصی کیارش اقبالی با Next.js، React، TypeScript و Tailwind CSS. فرانت‌اند شامل صفحه اصلی، پورتفولیو، صفحه درباره من، تماس و وبلاگ MDX است.

## ساختار پروژه

- `Frontend/`: وب‌سایت Next.js
- `Backend/`: API مستقل Express.js و Neon PostgreSQL برای قابلیت واکنش‌ها؛ در نسخه فعلی فرانت‌اند برای رندر صفحات به آن وابسته نیست.

## اجرای فرانت‌اند

```bash
cd Frontend
npm ci
npm run dev
```

برای ساخت Production:

```bash
npm run build
npm run start
```

صفحات عمومی فرانت‌اند از محتوای محلی استفاده می‌کنند و به درخواست API یا اتصال دیتابیس در زمان بارگذاری اولیه وابسته نیستند. مسیرهای اصلی به‌صورت استاتیک در زمان Build تولید می‌شوند.

## بهینه‌سازی عملکرد

- کاهش افکت‌های `backdrop-filter` و blur روی موبایل برای کاهش فشار GPU
- حذف ToastContainer سراسری و کد قدیمی واکنش‌ها از باندل فرانت‌اند
- تبدیل بخش‌های ایستا به Server Components برای کاهش JavaScript سمت مرورگر
- تولید استاتیک صفحه‌های اصلی، درباره من، تماس و وبلاگ
- ارائه مستقیم تصاویر محلی کوچک بدون درخواست به Image Optimization endpoint
- تعویق رندر بصری بخش‌های پایین صفحه با `content-visibility`

## Backend مستقل

Backend فقط در صورت نیاز به API واکنش‌ها لازم است. برای راه‌اندازی آن، راهنمای `Backend/README.md` را دنبال کنید. فرانت‌اند فعلی هنگام باز شدن صفحات عمومی این سرویس را فراخوانی نمی‌کند.

## استقرار روی Vercel

- Frontend Root Directory: `Frontend`
- Backend Root Directory (فقط در صورت استفاده از API): `Backend`
- برای Frontend فعلی نیازی به `NEXT_PUBLIC_API_URL` نیست.

## امنیت

- فایل‌های `.env` و مقادیر محرمانه را به Git اضافه نکنید.
- کلیدهای دیتابیس و secretها را فقط در Environment Variables سرویس مربوطه قرار دهید.
