# Timesheets Web - Next.js

این نسخه، پروژه‌ی قبلی HTML/CSS/JS را به ساختار Next.js منتقل کرده است. منطق اصلی سمت کلاینت فعلاً در `public/assets/app.js` نگه داشته شده تا رفتار فعلی پروژه بدون بازنویسی کامل React حفظ شود.

## اجرا

```bash
npm install
npm run dev
```

سپس آدرس زیر را باز کنید:

```text
http://localhost:3000
```

## مسیرها

- `/` صفحه ثبت ساعت کار
- `/report` صفحه گزارش
- `/admin` پنل ادمین
- `/dashboard-test` نمونه تست داشبورد

## ساختار مهم

- `app/` صفحات و layout های Next.js
- `app/globals.css` استایل منتقل‌شده از `assets/style.css`
- `public/assets/app.js` منطق legacy پروژه با اصلاح مسیرهای Next.js
- `public/templates/odoo-template.xlsx` قالب خروجی Odoo
- `database/` اسکریپت‌های SQL پروژه قبلی

## نکته فنی

این مهاجرت از نوع کم‌ریسک است: ابتدا پروژه در Next.js اجرا می‌شود، بعداً می‌شود مرحله‌به‌مرحله منطق `app.js` را به کامپوننت‌ها و hook های React تبدیل کرد.
