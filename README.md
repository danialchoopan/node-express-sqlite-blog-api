# Simple User & Post Blog (Web UI & REST API)

یک پروژه ساده وبلاگ شامل بک‌آند REST API، رابط کاربری وب (Web UI) مدرن و پایگاه داده محلی SQLite.

## Features

- **Web UI:** رابط کاربری تمیز و مدرن با استفاده از Tailwind CSS.
- **REST API:** مستندات کامل برای مدیریت کاربران و پست‌ها.
- **Data Seeding:** اسکریپت آماده برای پر کردن دیتابیس با داده‌های اولیه خلاقانه.
- **Local Database:** استفاده از SQLite برای ذخیره‌سازی داده‌ها بدون نیاز به تنظیمات پیچیده.
- **RTL Support:** پشتیبانی کامل از زبان فارسی و چیدمان راست‌به‌چپ.

## UI Screenshots

### صفحه اصلی (لیست پست‌ها)
![Main Page](./screenshots/main.png)

### لیست نویسندگان
![Authors Page](./screenshots/authors.png)

### پست‌های اختصاصی یک کاربر
![User Posts](./screenshots/user-posts.png)

### فرم ثبت پست جدید
![Create Post](./screenshots/create-post.png)

## Getting Started

### Prerequisites
- Node.js (v18+)
- npm

### Installation

۱. نصب وابستگی‌ها:
```bash
npm install
```

۲. آماده‌سازی دیتابیس و داده‌های اولیه (Seeding):
```bash
node seed.js
```

۳. اجرای سرور:
```bash
npm start
```
سرور در آدرس `http://localhost:3000` در دسترس خواهد بود.

## API Documentation
برای مشاهده جزئیات فنی APIها، فایل [readmeapi.md](./readmeapi.md) را مطالعه کنید.

## Folder Structure
- `public/`: فایل‌های فرانت‌آند (HTML/JS)
- `server.js`: کدهای بک‌آند و سرور Express
- `seed.js`: اسکریپت مقداردهی اولیه دیتابیس
- `database.sqlite`: فایل دیتابیس (پس از اولین اجرا ایجاد می‌شود)
- `screenshots/`: تصاویر رابط کاربری
