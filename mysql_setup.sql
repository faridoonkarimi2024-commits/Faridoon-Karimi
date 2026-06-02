-- ==========================================
-- ساخت دیتابیس و جدول‌های پروژه رویای سفر (MySQL)
-- ==========================================

CREATE DATABASE IF NOT EXISTS dream_travel DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE dream_travel;

-- ۱. جدول تنظیمات اصلی سایت (Settings)
CREATE TABLE IF NOT EXISTS site_settings (
    id INT AUTO_INCREMENT PRIMARY KEY,
    logo VARCHAR(255) DEFAULT '/input_file_5.png',
    phone VARCHAR(50) DEFAULT '0744198293',
    whatsapp VARCHAR(50) DEFAULT '0767408200',
    email VARCHAR(100) DEFAULT 'royayesafar2024@gmail.com',
    address TEXT,
    whatsappGroupLink TEXT,
    facebookLink TEXT,
    telegramLink TEXT,
    heroText VARCHAR(255) DEFAULT 'رویای سفر، مهاجرت و تحصیل را با ما به واقعیت تبدیل کنید'
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- درج تنظیمات اولیه پیش‌فرض
INSERT INTO site_settings (id, logo, phone, whatsapp, email, address, whatsappGroupLink, facebookLink, telegramLink, heroText)
VALUES (
    1, 
    '/input_file_5.png', 
    '0744198293', 
    '0767408200', 
    'royayesafar2024@gmail.com', 
    'مزارشریف، جاده مسعود شهید، روبروی دروازه ورودی قنسولگری جمهوری اسلامی ایران، شرکت رویای سفر', 
    'https://chat.whatsapp.com/GjN9S8Wc6D6En0IuKNoPL9', 
    'https://facebook.com/royayesafar', 
    'https://t.me/royayesafar', 
    'رویای سفر، مهاجرت و تحصیل را با ما به واقعیت تبدیل کنید'
) ON DUPLICATE KEY UPDATE id=id;


-- ۲. جدول اطلاعیه‌ها و پروازها (Announcements)
CREATE TABLE IF NOT EXISTS announcements (
    id VARCHAR(50) PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    summary TEXT,
    content TEXT,
    image VARCHAR(255),
    date VARCHAR(50),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- درج داده‌های فرضی اولیه اطلاعیه‌ها
INSERT INTO announcements (id, title, summary, content, image, date) VALUES
('ann-1', 'ویزای کاری رسمی و قانونی ایران فعال شد', 'فرصت طلایی کاری برای حایزین شرایط به صورت قانونی، مطمئن، بدون دردسر و با پروسه سریع ۱۰ الی ۱۵ روزه.', 'شرکت رویای سفر با افتخار اعلام می‌دارد که پروسه ویزه کاری جمهوری اسلامی ایران به طور کاملاً رسمی، قانونی و با پیگیری مستقیم فعال گردیده است. این خدمات مناسب برای افرادی است که جویای کار در ایران هستند و می‌خواهند با شرایط آسان و قابلیت تمدید سفر نمایند.\n\n**ویژگی‌های ممتاز:**\n- پروسه فوق العاده سریع (۱۰ الی ۱۵ روز)\n- همراه با پیگیری کامل تا زمان دریافت ویزا\n- قابلیت تمدید آسان با شرایط بسیار عالی\n- ویزه کاملاً ثبتی و قانونی.\nجهت ثبت‌نام حضوری با اسکن مدارک یا پرکردن فرم آنلاین در سایت اقدام کنید.', '/input_file_0.png', '۱۴۰۵/۰۳/۱۲'),
('ann-2', 'پروازهای منظم مزارشریف به تهران و برعکس - شنبه‌ها', 'پرواز مستقیم مزارشریف به تهران با هواپیمایی نام‌آشنای معراج روزهای شنبه. امکان رزرو سریع آنلاین.', 'به اطلاع هموطنان و حجاج گرامی می‌رسانیم که پروازهای مستقیم خطوط هوایی معراج (Meraj Airlines) در مسیر مزارشریف به تهران و برعکس روزهای شنبه هر هفته برقرار می‌باشد.\n\n**مشخصات پرواز:**\n- روزهای پرواز: شنبه‌ها\n- ایرلاین: هواپیمایی معراج (Meraj Air)\n- خدمات: ۳۵ کیلوگرم بار مجاز، پذیرایی کامل و پرواز سر وقت و آن‌تایم.\nمشتریان گرامی می‌توانند تکت‌های خود را به صورت حضوری یا کاملاً آنلاین از طریق وب‌سایت ما بوک نمایند.', '/input_file_3.png', '۱۴۰۵/۰۳/۱۶'),
('ann-3', 'پروازهای مزارشریف به مشهد و برعکس - چهارشنبه‌ها', 'مسافرت ایمن به مشهد مقدس روزهای چهارشنبه هر هفته با هواپیمایی ساها (Saha Air) و پرواز مستقیم.', 'مشتریان گرامی و زوار عزیز، پروازهای منظم مزارشریف به مشهد و برعکس هر هفته روزهای چهارشنبه توسط شرکت هواپیمایی ساها (Saha Airlines) آماده خدمات‌رسانی است.\n\n**خدمات ما:**\n- پرواز کاملاً ایمن و سر وقت (On-time flight)\n- مقدار بار مجاز: ۳۵ کیلوگرم به ازای هر مسافر\n- پذیرایی گرم و کیترینگ عالی در طول پرواز.\nبوک آنلاین و لحظه‌ای تکت فعال است. فوراً در فرم رزرو تکت درخواست خود را ثبت کنید.', '/input_file_2.png', '۱۴۰۵/۰۳/۱۳'),
('ann-4', 'خدمات ویژه حج عمره مفرده با پکیج‌های متنوع زائرین', 'ثبت‌نام همه‌روزه پکیج‌های ۱۵، ۲۱ و ۲۸ روزه عمره مفرده با بهترین خدمات هتلی، ترانسپورت و راهنمای مذهبی.', 'شرکت سیاحتی و زیارتی رویای سفر با سال‌ها تجربه درخشان، پکیج‌های زیارتی حج مفرده عمره مفرده را با نازل‌ترین قیمت‌ها پیشکش می‌کند.\n\n**پکیج‌های زیارتی ما شامل:**\n- دوره‌های اقامتی ۱۵ روزه، ۲۱ روزه و ۲۸ روزه\n- اخذ سریع و تضمینی ویزای زیارتی\n- تکت رفت و برگشت هواپیما\n- ترانسپورتیشن مجلل و بس‌های مجهز\n- اسکان در نزدیک‌ترین هتل‌ها به حرم شریفین\n- سه وقت غذای گرم با کیترینگ باکیفیت به همراه زیارت اماکن مقدسه بقیع و مکه مکرمه\n- همراهی اساتید و راهنمایان حجاج با کوله‌باری از دانش احکام.\nمتقاضیان محترم می‌توانند از طریق دکمه ثبت‌نام حج عمره فرم مربوطه را ارسال کنند.', '/input_file_4.png', '۱۴۰۵/۰۳/۱۰');


-- ۳. جدول تورها (Tours)
CREATE TABLE IF NOT EXISTS tours (
    id VARCHAR(50) PRIMARY KEY,
    destination VARCHAR(100) NOT NULL,
    price VARCHAR(50) NOT NULL,
    duration VARCHAR(50) NOT NULL,
    image VARCHAR(255),
    description TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

INSERT INTO tours (id, destination, price, duration, image, description) VALUES
('tour-1', 'ترکیه (استانبول و آنتالیا)', '۶۵۰$', '۷ شب و ۸ روز', 'https://images.unsplash.com/photo-1524231757912-21f4fe3a7200?w=600', 'بازدید از جاذبه‌های باشکوه استانبول، سواحل مدیترانه آنتالیا و شهر تاریخی کاپادوکیا. شامل پرواز، ترانسفر، هتل ۵ ستاره با صبحانه و گشت شهری.'),
('tour-2', 'امارات (دبی مدرن)', '۵۸۰$', '۶ شب و ۷ روز', 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=600', 'سفر به شهر رویاها و خرید دبی. بازدید از برج خلیفه، بیابان‌گردی سافاری، پارک‌های آبی، هتل لوکس ۴ ستاره به همراه ترانسفر فرودگاهی و بیمه مسافرتی.'),
('tour-3', 'تاجیکستان (دوشنبۀ سرسبز)', '۴۹۰$', '۵ شب و ۶ روز', 'https://images.unsplash.com/photo-1563806297-76906a4b18c5?w=600', 'آشنایی با تاریخ غنی و مناطق سرسبز تاجیکستان هم‌زبان. گشت و گذار در پایتخت دوشنبه، دریاچه اسکندرکول و پارک تاریخی حصار با ترانسفر و راهنما.'),
('tour-4', 'هند (مثلث طلایی دهلی، آگرا و جیپور)', '۷۲۰$', '۸ شب و ۹ روز', 'https://images.unsplash.com/photo-1564507592333-c60657eea523?w=600', 'تور بین‌المللی هند. بازدید از تاج محل زیبا، قلعه سرخ آگرا و کاخ‌های صورتی جیپور. شامل بلیط، گشودن ویزا، هتل و لیدرهای مجرب فارسی‌زبان.');


-- ۴. جدول خدمات (Services)
CREATE TABLE IF NOT EXISTS services (
    id VARCHAR(50) PRIMARY KEY,
    title VARCHAR(100) NOT NULL,
    icon VARCHAR(50),
    description TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

INSERT INTO services (id, title, icon, description) VALUES
('srv-1', 'ثبت‌نام لاتری گرین کارت آمریکا', 'Globe', 'ثبت‌نام کاملاً تخصصی و معیاری برای برنامه قرعه‌کشی سالانه لاتری گرین کارت آمریکا با بررسی دقیق عکس‌ها.'),
('srv-2', 'خدمات پاسپورت', 'FileText', 'ثبت‌نام نوبت پاسپورت آنلاین، اخذ نوبت‌های بایومتریک و پیگیری مراحل مختلف صدور پاسپورت.'),
('srv-3', 'رزرو تکت داخلی و خارجی', 'Plane', 'فروش و رزرو آنلاین و فوری بلیط پروازهای داخلی و بین‌المللی با بهترین قیمت‌ها و ایرلاین‌های معتبر.'),
('srv-4', 'ثبت‌نام بورسیه‌های تحصیلی', 'GraduationCap', 'اخذ پذیرش‌های تحصیلی تضمینی و ثبت‌نام در بورسیه‌های فول فاند دولتی ترکیه، چین و کشورهای اروپایی.'),
('srv-5', 'خدمات سیاحتی و ویزا', 'Compass', 'سازماندهی تورهای پرطرفدار سیاحتی، اخذ بیمه‌های مسافرتی و پرونده‌های ویزای کشورهای همسایه و جهان.'),
('srv-6', 'ارسال کریدت بین‌المللی', 'PhoneCall', 'سرویس توزیع و ارسال شارژ تلفن مستقیم و کریدت کارت به کشورهای منطقه با فعال‌سازی آنی.');


-- ۵. جدول جزئیات هر خدمت (Service Details - رابطه یک به چند با خدمات)
CREATE TABLE IF NOT EXISTS service_details (
    id INT AUTO_INCREMENT PRIMARY KEY,
    service_id VARCHAR(50),
    detail_text TEXT,
    FOREIGN KEY (service_id) REFERENCES services(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

INSERT INTO service_details (service_id, detail_text) VALUES
('srv-1', 'ثبت‌نام معیاری مطابق دستورالعمل اداره مهاجرت'),
('srv-1', 'بررسی و ویرایش تخصصی عکس‌ها با ابزار رسمی'),
('srv-1', 'ارائه فورمه رسمی کانفرمیشن نامبر و پیگیری دایمی وضعیت'),
('srv-2', 'ثبت‌نام آنلاین در سیستم پاسپورت افغانستان'),
('srv-2', 'اخذ نوبت بیومتریک و بارگذاری دقیق اسناد تحصیلی و هویتی'),
('srv-2', 'پیگیری اسناد و ویزه‌های درخواستی تا صدور فیزیکی'),
('srv-3', 'تکت ارزان قیمت به مقصدهای مختلف جهان'),
('srv-3', 'پروازهای منظم هفتگی به تهران، مشهد، کابل و دیگر شهرها'),
('srv-3', 'رزرو فوری آنلاین و ارسال به سراسر جهان'),
('srv-4', 'بورسیه‌های استثنایی دانشگاه‌های ترکیه و ایران'),
('srv-4', 'بورسیه‌های دولتی چین (CSC) در مقاطع لیسانس، ماستری و دکترا'),
('srv-4', 'آماده‌سازی اسناد، پروپوزال نویسی و انگیزه‌نامه حرفه‌ای'),
('srv-5', 'تورهای لوکس و اقتصادی خارجی به ترکیه، دبی و هند'),
('srv-5', 'اخذ ویزاهایی مسافرتی، کاری و درمانی'),
('srv-5', 'خدمات راهنمای گردشگری و رزرو هتل‌های مطمئن'),
('srv-6', 'ارسال کریدت به افغانستان (روشن، اتصالات، افغان‌بیسیم)'),
('srv-6', 'ارسال شارژ به اپراتورهای ایران (همراه اول، ایرانسل)'),
('srv-6', 'ارسال به شماره‌های ترکیه، تاجیکستان، پاکستان و ازبکستان');


-- ۶. جدول درخواست‌های رزرو آنلاین مشتریان (Requests)
CREATE TABLE IF NOT EXISTS requests (
    id VARCHAR(50) PRIMARY KEY,
    name VARCHAR(150) NOT NULL,
    phone VARCHAR(50) NOT NULL,
    email VARCHAR(100),
    service_type VARCHAR(150),
    details TEXT, -- ذخیره به صورت JSON String
    status VARCHAR(50) DEFAULT 'جدید', -- جدید، تحت بررسی، تکمیل شده
    created_at VARCHAR(100)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;


-- ۷. جدول پیام‌های مستقیم تماس با ما (Messages)
CREATE TABLE IF NOT EXISTS messages (
    id VARCHAR(50) PRIMARY KEY,
    name VARCHAR(150) NOT NULL,
    email VARCHAR(100),
    phone VARCHAR(50) NOT NULL,
    subject VARCHAR(200),
    message TEXT NOT NULL,
    created_at VARCHAR(100)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
