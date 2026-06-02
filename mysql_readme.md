# راهنمای اتصال پروژه رویای سفر به پایگاه داده MySQL در کامپیوتر شخصى خودتان

سلام انجنير صاحب گرامى! این راهنما دقیقا اصول کار دیتابیس فعلی و نحوه انتقال کامل آن به دیتابیس محبوب **MySQL** در کامپیوتر خودتان را به زبان ساده توضیح می‌دهد.

---

## ۱. پاسخ به سوالات مهم شما:

*   **آیا دیتابیس فعلی واقعی است و با ریفرش پاک می‌شود؟**
    **خیر! به هیچ عنوان پاک نمی‌شود.** دیتابیس فعلی یک دیتابیس فایل‌محور هوشمند (`JSON Database`) است که اطلاعات آن در فایل `/db.json` روی سرور ذخیره می‌شود. وقتی شما در پنل مدیریت اطلاعیه‌ای اضافه، ویرایش یا حذف می‌کنید، کدهای سرور (Express Node.js) فورا اطلاعات جدید را در این فایل رایت می‌کنند. این اطلاعات کاملاً ثابت و دائمی باقی می‌ماند و با ریفرش فحه یا ورود کاربران دیگر از سراسر جهان پاک نمی‌شود.
    
*   **چرا برای شروع از MySQL استفاده نکردیم؟**
    برای این که پروژه شما بلافاصله در سرور آنلاین Cloud Run اجرا شود بدون این که نیاز به سرور جداگانه و پرهزینه برای پایگاه داده باشد. دیتابیس `JSON` بسیار سبک، فوق‌العاده سریع و بدون دردسر کانفیگ بومی است.
    
---

## ۲. چگونه دیتابیس را به MySQL در کامپیوتر خود تغییر دهید؟ (MySQL Migration)

اگر کدهای این پروژه را روی سیستم خود توسعه می‌دهید (مثلا با VS Code) و می‌خواهید به MySQL متصل شوید، مراحل زیر را طی کنید:

### گام اول: نصب پکیج توسعه‌دهنده دیتابیس MySQL
در ریشه پروژه خود ترمینال را باز کرده و دستور زیر را تایپ کنید تا کتابخانه محبوب اتصال به مای اس‌کیوال نصب گردد:
```bash
npm install mysql2
```

### گام دوم: ایمپورت (Import) کدهای جدول‌ها در MySQL
یک فایل به نام `mysql_setup.sql` در پروژه تان ایجاد کرده‌ایم. کافیست نرم افزار **XAMPP / phpMyAdmin** یا **MySQL Workbench** خود را باز کرده، یک دیتابیس با نام `dream_travel` ایجاد کنید و محتوای این فایل را در بخش SQL آن اجرا (Execute) کنید تا تمام جدول‌ها با ارزش‌های پیش‌فرض ساخته شوند.

### گام سوم: تبدیل کدهای سرور از حالت JSON به MySQL
در فایل `server.ts` شما، با ویرایش چند تابع ساده می‌توانید تمام درخواست‌های ذخیره و دریافت را از فایل متنی به پایگاه داده وصل کنید. 

برای نمونه، به جای خواندن از فایل در سطرهای بالایی `server.ts`:

```typescript
// کدهای قدیمی اتصال به فایل JSON
// const DB_PATH = path.join(process.cwd(), "db.json");
```

آن را با اتصال امن به دیتابیس مای‌اس‌کیوال جایگزین کنید:

```typescript
import mysql from 'mysql2/promise';

// ایجاد استخر اتصال با دیتابیس MySQL محلی شما
const pool = mysql.createPool({
  host: 'localhost',
  user: 'root',      // نام کاربری پیش‌فرض زمپ شما
  password: '',      // پسورد دیتابیس شما
  database: 'dream_travel',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});
```

سپس کدهای دریافت اطلاعات را با کوئری‌های SQL تغییر دهید. برای نمونه، برای گرفتن اطلاعیه‌ها به جای دستورات آرایه پیشین:

```typescript
// گرفتن کلیه اطلاعیه‌ها از جدول MySQL
app.get("/api/announcements", async (req, res) => {
  try {
    const [rows] = await pool.query("SELECT * FROM announcements ORDER BY created_at DESC");
    res.json(rows);
  } catch (error) {
    res.status(500).json({ error: "خطا در برقراری ارتباط با MySQL" });
  }
});

// ثبت پیام تماس با ما در دیتابیس MySQL
app.post("/api/messages", async (req, res) => {
  const { name, email, phone, subject, message } = req.body;
  const id = "msg-" + Date.now();
  const createdAt = new Date().toLocaleDateString('fa-IR');
  
  try {
    await pool.query(
      "INSERT INTO messages (id, name, email, phone, subject, message, created_at) VALUES (?, ?, ?, ?, ?, ?, ?)",
      [id, name, email, phone, subject, message, createdAt]
    );
    res.status(201).json({ success: true, id });
  } catch (error) {
    res.status(500).json({ error: "خطا در ذخیره‌سازی پیام در مای‌اس‌کیوال" });
  }
});
```

به همین سادگی! معماری کدهای سرور شما به صورت استاندارد REST API نوشته شده است تا در آینده به راحتی قابل سوئیچ به هر دیتابیسی (MySQL، PostgreSQL، MongoDB یا Firebase) باشد. موفق باشید!
