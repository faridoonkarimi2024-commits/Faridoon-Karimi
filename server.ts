import express from "express";
import path from "path";
import fs from "fs";
import { createServer as createViteServer } from "vite";

interface Database {
  settings: {
    logo: string;
    phone: string;
    whatsapp: string;
    email: string;
    address: string;
    whatsappGroupLink: string;
    facebookLink: string;
    telegramLink: string;
    heroText: string;
  };
  announcements: {
    id: string;
    title: string;
    summary: string;
    content: string;
    image: string;
    date: string;
  }[];
  tours: {
    id: string;
    destination: string;
    price: string;
    duration: string;
    image: string;
    description: string;
  }[];
  services: {
    id: string;
    title: string;
    icon: string;
    description: string;
    details: string[];
  }[];
  requests: {
    id: string;
    name: string;
    phone: string;
    email: string;
    serviceType: string;
    details: any;
    status: 'جدید' | 'تحت بررسی' | 'تکمیل شده';
    createdAt: string;
  }[];
  messages: {
    id: string;
    name: string;
    email: string;
    phone: string;
    subject: string;
    message: string;
    createdAt: string;
  }[];
}

const DB_PATH = path.join(process.cwd(), "db.json");

const defaultDb: Database = {
  settings: {
    logo: "/input_file_5.png",
    phone: "0744198293",
    whatsapp: "0767408200",
    email: "royayesafar2024@gmail.com",
    address: "مزارشریف، جاده مسعود شهید، روبروی دروازه ورودی قنسولگری جمهوری اسلامی ایران، شرکت رویای سفر",
    whatsappGroupLink: "https://chat.whatsapp.com/GjN9S8Wc6D6En0IuKNoPL9",
    facebookLink: "https://facebook.com/royayesafar",
    telegramLink: "https://t.me/royayesafar",
    heroText: "رویای سفر، مهاجرت و تحصیل را با ما به واقعیت تبدیل کنید"
  },
  announcements: [
    {
      id: "ann-1",
      title: "ویزای کاری رسمی و قانونی ایران فعال شد",
      summary: "فرصت طلایی کاری برای حایزین شرایط به صورت قانونی، مطمئن، بدون دردسر و با پروسه سریع ۱۰ الی ۱۵ روزه.",
      content: "شرکت رویای سفر با افتخار اعلام می‌دارد که پروسه ویزه کاری جمهوری اسلامی ایران به طور کاملاً رسمی، قانونی و با پیگیری مستقیم فعال گردیده است. این خدمات مناسب برای افرادی است که جویای کار در ایران هستند و می‌خواهند با شرایط آسان و قابلیت تمدید سفر نمایند.\n\n**ویژگی‌های ممتاز:**\n- پروسه فوق العاده سریع (۱۰ الی ۱۵ روز)\n- همراه با پیگیری کامل تا زمان دریافت ویزا\n- قابلیت تمدید آسان با شرایط بسیار عالی\n- ویزه کاملاً ثبتی و قانونی.\nجهت ثبت‌نام حضوری با اسکن مدارک یا پرکردن فرم آنلاین در سایت اقدام کنید.",
      image: "/input_file_0.png",
      date: "۱۴۰۵/۰۳/۱۲"
    },
    {
      id: "ann-2",
      title: "پروازهای منظم مزارشریف به تهران و برعکس - شنبه‌ها",
      summary: "پرواز مستقیم مزارشریف به تهران با هواپیمایی نام‌آشنای معراج روزهای شنبه. امکان رزرو سریع آنلاین.",
      content: "به اطلاع هموطنان و حجاج گرامی می‌رسانیم که پروازهای مستقیم خطوط هوایی معراج (Meraj Airlines) در مسیر مزارشریف به تهران و برعکس روزهای شنبه هر هفته برقرار می‌باشد.\n\n**مشخصات پرواز:**\n- روزهای پرواز: شنبه‌ها\n- ایرلاین: هواپیمایی معراج (Meraj Air)\n- خدمات: ۳۵ کیلوگرم بار مجاز، پذیرایی کامل و پرواز سر وقت و آن‌تایم.\nمشتریان گرامی می‌توانند تکت‌های خود را به صورت حضوری یا کاملاً آنلاین از طریق وب‌سایت ما بوک نمایند.",
      image: "/input_file_3.png",
      date: "۱۴۰۵/۰۳/۱۶"
    },
    {
      id: "ann-3",
      title: "پروازهای مزارشریف به مشهد و برعکس - چهارشنبه‌ها",
      summary: "مسافرت ایمن به مشهد مقدس روزهای چهارشنبه هر هفته با هواپیمایی ساها (Saha Air) و پرواز مستقیم.",
      content: "مشتریان گرامی و زوار عزیز، پروازهای منظم مزارشریف به مشهد و برعکس هر هفته روزهای چهارشنبه توسط شرکت هواپیمایی ساها (Saha Airlines) آماده خدمات‌رسانی است.\n\n**خدمات ما:**\n- پرواز کاملاً ایمن و سر وقت (On-time flight)\n- مقدار بار مجاز: ۳۵ کیلوگرم به ازای هر مسافر\n- پذیرایی گرم و کیترینگ عالی در طول پرواز.\nبوک آنلاین و لحظه‌ای تکت فعال است. فوراً در فرم رزرو تکت درخواست خود را ثبت کنید.",
      image: "/input_file_2.png",
      date: "۱۴۰۵/۰۳/۱۳"
    },
    {
      id: "ann-4",
      title: "خدمات ویژه حج عمره مفرده با پکیج‌های متنوع زائرین",
      summary: "ثبت‌نام همه‌روزه پکیج‌های ۱۵، ۲۱ و ۲۸ روزه عمره مفرده با بهترین خدمات هتلی، ترانسپورت و راهنمای مذهبی.",
      content: "شرکت سیاحتی و زیارتی رویای سفر با سال‌ها تجربه درخشان، پکیج‌های زیارتی حج مفرده عمره مفرده را با نازل‌ترین قیمت‌ها پیشکش می‌کند.\n\n**پکیج‌های زیارتی ما شامل:**\n- دوره‌های اقامتی ۱۵ روزه، ۲۱ روزه و ۲۸ روزه\n- اخذ سریع و تضمینی ویزای زیارتی\n- تکت رفت و برگشت هواپیما\n- ترانسپورتیشن مجلل و بس‌های مجهز\n- اسکان در نزدیک‌ترین هتل‌ها به حرم شریفین\n- سه وقت غذای گرم با کیترینگ باکیفیت به همراه زیارت اماکن مقدسه بقیع و مکه مکرمه\n- همراهی اساتید و راهنمایان حجاج با کوله‌باری از دانش احکام.\nمتقاضیان محترم می‌توانند از طریق دکمه ثبت‌نام حج عمره فرم مربوطه را ارسال کنند.",
      image: "/input_file_4.png",
      date: "۱۴۰۵/۰۳/۱۰"
    }
  ],
  tours: [
    {
      id: "tour-1",
      destination: "ترکیه (استانبول و آنتالیا)",
      price: "۶۵۰$",
      duration: "۷ شب و ۸ روز",
      image: "https://images.unsplash.com/photo-1524231757912-21f4fe3a7200?w=600&auto=format&fit=crop",
      description: "بازدید از جاذبه‌های باشکوه استانبول، سواحل مدیترانه آنتالیا و شهر تاریخی کاپادوکیا. شامل پرواز، ترانسفر، هتل ۵ ستاره با صبحانه و گشت شهری."
    },
    {
      id: "tour-2",
      destination: "امارات (دبی مدرن)",
      price: "۵۸۰$",
      duration: "۶ شب و ۷ روز",
      image: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=600&auto=format&fit=crop",
      description: "سفر به شهر رویاها و خرید دبی. بازدید از برج خلیفه، بیابان‌گردی سافاری، پارک‌های آبی، هتل لوکس ۴ ستاره به همراه ترانسفر فرودگاهی و بیمه مسافرتی."
    },
    {
      id: "tour-3",
      destination: "تاجیکستان (دوشنبۀ سرسبز)",
      price: "۴۹۰$",
      duration: "۵ شب و ۶ روز",
      image: "https://images.unsplash.com/photo-1563806297-76906a4b18c5?w=600&auto=format&fit=crop",
      description: "آشنایی با تاریخ غنی و مناطق سرسبز تاجیکستان هم‌زبان. گشت و گذار در پایتخت دوشنبه، دریاچه اسکندرکول و پارک تاریخی حصار با ترانسفر و راهنما."
    },
    {
      id: "tour-4",
      destination: "هند (مثلث طلایی دهلی، آگرا و جیپور)",
      price: "۷۲۰$",
      duration: "۸ شب و ۹ روز",
      image: "https://images.unsplash.com/photo-1564507592333-c60657eea523?w=600&auto=format&fit=crop",
      description: "تور بین‌المللی هند. بازدید از تاج محل زیبا، قلعه سرخ آگرا و کاخ‌های صورتی جیپور. شامل بلیط، گشودن ویزا، هتل و لیدرهای مجرب فارسی‌زبان."
    }
  ],
  services: [
    {
      id: "srv-1",
      title: "ثبت‌نام لاتری گرین کارت آمریکا",
      icon: "Globe",
      description: "ثبت‌نام کاملاً تخصصی و معیاری برای برنامه قرعه‌کشی سالانه لاتری گرین کارت آمریکا با بررسی دقیق عکس‌ها.",
      details: ["ثبت‌نام معیاری مطابق دستورالعمل اداره مهاجرت", "بررسی و ویرایش تخصصی عکس‌ها با ابزار رسمی", "ارائه فورمه رسمی کانفرمیشن نامبر و پیگیری دایمی وضعیت"]
    },
    {
      id: "srv-2",
      title: "خدمات پاسپورت",
      icon: "FileText",
      description: "ثبت‌نام نوبت پاسپورت آنلاین، اخذ نوبت‌های بایومتریک و پیگیری مراحل مختلف صدور پاسپورت.",
      details: ["ثبت‌نام آنلاین در سیستم پاسپورت افغانستان", "اخذ نوبت بیومتریک و بارگذاری دقیق اسناد تحصیلی و هویتی", "پیگیری اسناد و ویزه‌های درخواستی تا صدور فیزیکی"]
    },
    {
      id: "srv-3",
      title: "رزرو تکت داخلی و خارجی",
      icon: "Plane",
      description: "فروش و رزرو آنلاین و فوری بلیط پروازهای داخلی و بین‌المللی با بهترین قیمت‌ها و ایرلاین‌های معتبر.",
      details: ["تکت ارزان قیمت به مقصدهای مختلف جهان", "پروازهای منظم هفتگی به تهران، مشهد، کابل و دیگر شهرها", "رزرو فوری آنلاین و ارسال به سراسر جهان"]
    },
    {
      id: "srv-4",
      title: "ثبت‌نام بورسیه‌های تحصیلی",
      icon: "GraduationCap",
      description: "اخذ پذیرش‌های تحصیلی تضمینی و ثبت‌نام در بورسیه‌های فول فاند دولتی ترکیه، چین و کشورهای اروپایی.",
      details: ["بورسیه‌های استثنایی دانشگاه‌های ترکیه و ایران", "بورسیه‌های دولتی چین (CSC) در مقاطع لیسانس، ماستری و دکترا", "آماده‌سازی اسناد، پروپوزال نویسی و انگیزه‌نامه حرفه‌ای"]
    },
    {
      id: "srv-5",
      title: "خدمات سیاحتی و ویزا",
      icon: "Compass",
      description: "سازماندهی تورهای پرطرفدار سیاحتی، اخذ بیمه‌های مسافرتی و پرونده‌های ویزای کشورهای همسایه و جهان.",
      details: ["تورهای لوکس و اقتصادی خارجی به ترکیه، دبی و هند", "اخذ ویزاهایی مسافرتی، کاری و درمانی", "خدمات راهنمای گردشگری و رزرو هتل‌های مطمئن"]
    },
    {
      id: "srv-6",
      title: "ارسال کریدت بین‌المللی",
      icon: "PhoneCall",
      description: "سرویس توزیع و ارسال شارژ تلفن مستقیم و کریدت کارت به کشورهای منطقه با فعال‌سازی آنی.",
      details: ["ارسال کریدت به افغانستان (روشن، اتصالات، افغان‌بیسیم)", "ارسال شارژ به اپراتورهای ایران (همراه اول، ایرانسل)", "ارسال به شماره‌های ترکیه، تاجیکستان، پاکستان و ازبکستان"]
    }
  ],
  requests: [],
  messages: []
};

// Data Helper functions
function getDb(): Database {
  try {
    if (!fs.existsSync(DB_PATH)) {
      fs.writeFileSync(DB_PATH, JSON.stringify(defaultDb, null, 2), "utf8");
      return defaultDb;
    }
    const raw = fs.readFileSync(DB_PATH, "utf8");
    return JSON.parse(raw);
  } catch (error) {
    console.error("Error reading database file, returning default:", error);
    return defaultDb;
  }
}

function saveDb(data: Database) {
  try {
    fs.writeFileSync(DB_PATH, JSON.stringify(data, null, 2), "utf8");
  } catch (error) {
    console.error("Error writing database file:", error);
  }
}

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Serve input files statically at the root level if they exist in the workspace root or container root
  const serveInputFile = (fileName: string) => {
    return (req: express.Request, res: express.Response, next: express.NextFunction) => {
      const filePaths = [
        path.join(process.cwd(), fileName),
        path.join("/", fileName)
      ];
      const existingPath = filePaths.find(p => fs.existsSync(p));
      if (existingPath) {
        res.sendFile(existingPath);
      } else {
        next();
      }
    };
  };

  app.use("/input_file_0.png", serveInputFile("input_file_0.png"));
  app.use("/input_file_1.png", serveInputFile("input_file_1.png"));
  app.use("/input_file_2.png", serveInputFile("input_file_2.png"));
  app.use("/input_file_3.png", serveInputFile("input_file_3.png"));
  app.use("/input_file_4.png", serveInputFile("input_file_4.png"));
  app.use("/input_file_5.png", serveInputFile("input_file_5.png"));

  // Admin login credentials configured based on the explicit request: faridoonkarimi2024@gmail.com / royayesafar2024@gmail.com and password loop123@
  app.post("/api/login", (req, res) => {
    const { email, password } = req.body;
    const cleanEmail = String(email).trim().toLowerCase();
    
    if (
      (cleanEmail === "faridoonkarimi2024@gmail.com" || cleanEmail === "royayesafar2024@gmail.com") &&
      password === "loop123@"
    ) {
      return res.status(200).json({
        success: true,
        token: "admin-safar-token-123456",
        user: { email: cleanEmail, name: "مدیر رویای سفر" }
      });
    }
    
    return res.status(401).json({
      success: false,
      message: "ایمیل یا کلمه عبور وارد شده اشتباه است."
    });
  });

  // Settings
  app.get("/api/settings", (req, res) => {
    const db = getDb();
    res.json(db.settings);
  });

  app.post("/api/settings", (req, res) => {
    const db = getDb();
    db.settings = { ...db.settings, ...req.body };
    saveDb(db);
    res.json({ success: true, settings: db.settings });
  });

  // Announcements CRUD
  app.get("/api/announcements", (req, res) => {
    const db = getDb();
    res.json(db.announcements);
  });

  app.get("/api/announcements/:id", (req, res) => {
    const db = getDb();
    const ann = db.announcements.find(a => a.id === req.params.id);
    if (ann) {
      res.json(ann);
    } else {
      res.status(404).json({ message: "اطلاعیه یافت نشد" });
    }
  });

  app.post("/api/announcements", (req, res) => {
    const db = getDb();
    const newAnn = {
      id: "ann-" + Date.now(),
      title: req.body.title || "بدون عنوان",
      summary: req.body.summary || "",
      content: req.body.content || "",
      image: req.body.image || "/input_file_4.png",
      date: req.body.date || new Date().toLocaleDateString('fa-IR')
    };
    db.announcements.unshift(newAnn);
    saveDb(db);
    res.status(201).json(newAnn);
  });

  app.put("/api/announcements/:id", (req, res) => {
    const db = getDb();
    const idx = db.announcements.findIndex(a => a.id === req.params.id);
    if (idx !== -1) {
      db.announcements[idx] = { ...db.announcements[idx], ...req.body };
      saveDb(db);
      res.json(db.announcements[idx]);
    } else {
      res.status(404).json({ message: "اطلاعیه یافت نشد" });
    }
  });

  app.delete("/api/announcements/:id", (req, res) => {
    const db = getDb();
    db.announcements = db.announcements.filter(a => a.id !== req.params.id);
    saveDb(db);
    res.json({ success: true });
  });

  // Tours CRUD
  app.get("/api/tours", (req, res) => {
    const db = getDb();
    res.json(db.tours);
  });

  app.post("/api/tours", (req, res) => {
    const db = getDb();
    const newTour = {
      id: "tour-" + Date.now(),
      destination: req.body.destination || "نامعلوم",
      price: req.body.price || "تماس بگیرید",
      duration: req.body.duration || "نامعلوم",
      image: req.body.image || "https://images.unsplash.com/photo-1524231757912-21f4fe3a7200?w=600&auto=format&fit=crop",
      description: req.body.description || ""
    };
    db.tours.push(newTour);
    saveDb(db);
    res.status(201).json(newTour);
  });

  app.put("/api/tours/:id", (req, res) => {
    const db = getDb();
    const idx = db.tours.findIndex(t => t.id === req.params.id);
    if (idx !== -1) {
      db.tours[idx] = { ...db.tours[idx], ...req.body };
      saveDb(db);
      res.json(db.tours[idx]);
    } else {
      res.status(404).json({ message: "تور یافت نشد" });
    }
  });

  app.delete("/api/tours/:id", (req, res) => {
    const db = getDb();
    db.tours = db.tours.filter(t => t.id !== req.params.id);
    saveDb(db);
    res.json({ success: true });
  });

  // Services CRUD
  app.get("/api/services", (req, res) => {
    const db = getDb();
    res.json(db.services);
  });

  app.post("/api/services", (req, res) => {
    const db = getDb();
    const newService = {
      id: "srv-" + Date.now(),
      title: req.body.title || "خدمت جدید",
      icon: req.body.icon || "Compass",
      description: req.body.description || "",
      details: Array.isArray(req.body.details) ? req.body.details : []
    };
    db.services.push(newService);
    saveDb(db);
    res.status(201).json(newService);
  });

  app.put("/api/services/:id", (req, res) => {
    const db = getDb();
    const idx = db.services.findIndex(s => s.id === req.params.id);
    if (idx !== -1) {
      db.services[idx] = { ...db.services[idx], ...req.body };
      saveDb(db);
      res.json(db.services[idx]);
    } else {
      res.status(404).json({ message: "خدمت یافت نشد" });
    }
  });

  app.delete("/api/services/:id", (req, res) => {
    const db = getDb();
    db.services = db.services.filter(s => s.id !== req.params.id);
    saveDb(db);
    res.json({ success: true });
  });

  // Requests API (form submissions)
  app.get("/api/requests", (req, res) => {
    const db = getDb();
    res.json(db.requests);
  });

  app.post("/api/requests", (req, res) => {
    const db = getDb();
    const newReq: Database['requests'][number] = {
      id: "req-" + Date.now(),
      name: req.body.name || "مشتری نامشخص",
      phone: req.body.phone || "",
      email: req.body.email || "",
      serviceType: req.body.serviceType || "مشاوره عمومی",
      details: req.body.details || {},
      status: 'جدید',
      createdAt: new Date().toLocaleDateString('fa-IR') + ' ' + new Date().toLocaleTimeString('fa-IR', { hour: '2-digit', minute: '2-digit' })
    };
    db.requests.unshift(newReq);
    saveDb(db);
    res.status(201).json(newReq);
  });

  app.patch("/api/requests/:id/status", (req, res) => {
    const db = getDb();
    const idx = db.requests.findIndex(r => r.id === req.params.id);
    if (idx !== -1) {
      db.requests[idx].status = req.body.status;
      saveDb(db);
      res.json(db.requests[idx]);
    } else {
      res.status(404).json({ message: "درخواست یافت نشد" });
    }
  });

  app.delete("/api/requests/:id", (req, res) => {
    const db = getDb();
    db.requests = db.requests.filter(r => r.id !== req.params.id);
    saveDb(db);
    res.json({ success: true });
  });

  // Contact Messages API
  app.get("/api/messages", (req, res) => {
    const db = getDb();
    res.json(db.messages);
  });

  app.post("/api/messages", (req, res) => {
    const db = getDb();
    const newMsg = {
      id: "msg-" + Date.now(),
      name: req.body.name || "",
      email: req.body.email || "",
      phone: req.body.phone || "",
      subject: req.body.subject || "پیام تماس با ما",
      message: req.body.message || "",
      createdAt: new Date().toLocaleDateString('fa-IR') + ' ' + new Date().toLocaleTimeString('fa-IR', { hour: '2-digit', minute: '2-digit' })
    };
    db.messages.unshift(newMsg);
    saveDb(db);
    res.status(201).json(newMsg);
  });

  app.delete("/api/messages/:id", (req, res) => {
    const db = getDb();
    db.messages = db.messages.filter(m => m.id !== req.params.id);
    saveDb(db);
    res.json({ success: true });
  });

  // Handle Vite in Development mode
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    // Serve production assets
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`\n=============================================================`);
    console.log(`🚀 Express server and DB running successfully!`);
    console.log(`💻 ON YOUR OWN LAPTOP/PC (کامپیوتر شما): http://localhost:3000`);
    console.log(`🌐 ON CLOUD SERVER (سرور ابری): http://0.0.0.0:${PORT}`);
    console.log(`=============================================================\n`);
  });
}

startServer();
