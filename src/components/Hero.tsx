import React, { useState, useEffect } from "react";
import { ChevronRight, ChevronLeft, Plane, CheckCircle2 } from "lucide-react";
import { SiteSettings } from "../types";

interface HeroProps {
  settings: SiteSettings;
  onOpenConsultation: () => void;
  onNavigateToSection: (secId: string) => void;
}

export default function Hero({ settings, onOpenConsultation, onNavigateToSection }: HeroProps) {
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    {
      id: 1,
      image: "/input_file_4.png", // Hajj Umrah poster
      title: "آرامش و امنیت سفر با خدمات ویژه حج عمره",
      subtitle: "پکیج‌های ۱۵، ۲۱ و ۲۸ روزه با مناسب‌ترین ارزش‌ها، هتل‌های نزدیک به حرم، ترانسپورتیشن مجلل و اساتید راهنما.",
      badge: "خدمات زیارتی ویژه",
      actionText: "ثبت‌نام و جزئیات عمره",
      targetSection: "services"
    },
    {
      id: 2,
      image: "/input_file_0.png", // Iran visa poster
      title: "فرصت‌های طلایی کار ثبتی و قانونی در ایران",
      subtitle: "اخذ ویزه کاری جمهوری اسلامی ایران با شرایط آسان، پیگیری مستقیم، پروسه کاملاً سریع ۱۰ الی ۱۵ روزه با قابلیت تمدید.",
      badge: "ویزای کاری تضمینی",
      actionText: "درخواست ویزه کاری",
      targetSection: "services"
    },
    {
      id: 3,
      image: "/input_file_3.png", // Meraj Air
      title: "پرواز مستقیم مزارشریف به تهران و برعکس",
      subtitle: "پروازهای منظم شنبه‌ها با شرکت هواپیمایی نام‌آمده معراج. همسفر ایمن شما با خدمات کیترینگ ممتاز و ۳۵ کیلوگرم بار مجاز.",
      badge: "بوک آنلاین تیکت پرواز",
      actionText: "رزرو فوری بلیط پرواز",
      targetSection: "announcements"
    },
    {
      id: 4,
      image: "/input_file_2.png", // Saha Air
      title: "پرواز مستقیم مزارشریف به مشهد مقدس",
      subtitle: "پروازهای منظم روزهای چهارشنبه هر هفته با هواپیمایی ساها. رزرو حضوری و آنلاین با پشتیبانی سریع ۲۴ ساعته.",
      badge: "پروازهای هفتگی منظم",
      actionText: "مشاهده برنامه‌های پروازی",
      targetSection: "announcements"
    },
    {
      id: 5,
      image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1600&q=80", // Gorgeous beach / travel image
      title: "سیاحت و پروازهای بین‌المللی با رویای سفر",
      subtitle: "رویای سفر، مهاجرت و تحصیل را با ما به واقعیت تبدیل کنید. اعزام مطمئن تور به دبی، ترکیه، هند و سراسر جهان.",
      badge: "مهاجرت و خدمات ویزه",
      actionText: "تماس با ما",
      targetSection: "contact"
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
    }, 6000);
    return () => clearInterval(timer);
  }, [slides.length]);

  const handlePrev = () => {
    setCurrentSlide((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentSlide((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
  };

  return (
    <section id="home" className="relative bg-slate-50 overflow-hidden" style={{ minHeight: "560px" }}>
      {/* Slides wrapper */}
      <div className="relative h-[650px] w-full flex items-center justify-center">
        {slides.map((slide, idx) => (
          <div
            key={slide.id}
            className={`absolute inset-0 w-full h-full transition-opacity duration-1000 ease-in-out ${
              idx === currentSlide ? "opacity-100 z-10" : "opacity-0 z-0"
            }`}
          >
            {/* Immersive Dark gradient overlay to secure absolute text legibility */}
            <div className="absolute inset-0 bg-gradient-to-l from-slate-950 via-slate-950/45 to-transparent z-10" />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-slate-950/30 z-10" />
            
            {/* Background image */}
            <img
              src={slide.image}
              alt={slide.title}
              className="w-full h-full object-cover max-h-[700px] object-center scale-102 transition-transform duration-10000"
              onError={(e) => {
                // fallback to travel placeholder
                (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1506012787146-f92b2d7d6d96?w=1600&q=80";
              }}
            />

            {/* Slider Content */}
            <div className="absolute inset-0 flex items-center z-20">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
                <div className="max-w-2xl text-right mr-auto">
                  <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold bg-amber-500 text-slate-950 uppercase tracking-wider mb-5 animate-pulse">
                    {slide.badge}
                  </span>
                  
                  <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-white leading-tight drop-shadow mb-4">
                    {slide.title}
                  </h2>
                  
                  <p className="text-slate-200 text-base sm:text-lg md:text-xl font-medium leading-relaxed drop-shadow-md mb-8 max-w-xl">
                    {slide.subtitle}
                  </p>

                  <div className="flex flex-wrap gap-4 justify-end">
                    <button
                      onClick={() => onNavigateToSection(slide.targetSection)}
                      className="bg-amber-500 hover:bg-amber-450 text-slate-950 font-black text-sm sm:text-base px-8 py-3.5 rounded-full shadow-lg shadow-amber-500/20 hover:shadow-amber-550 transition-all duration-300 transform hover:-translate-y-1 cursor-pointer flex items-center gap-2"
                    >
                      <Plane size={18} />
                      {slide.actionText}
                    </button>
                    <button
                      onClick={onOpenConsultation}
                      className="bg-white/10 hover:bg-white/20 text-white border border-white/20 font-bold text-sm sm:text-base px-8 py-3.5 rounded-full backdrop-blur-md transition-all duration-300 transform hover:-translate-y-1 cursor-pointer flex items-center gap-1"
                    >
                      ثبت درخواست مشاوره رایگان
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}

        {/* Carousel indicators */}
        <div className="absolute bottom-6 left-0 right-0 flex justify-center gap-3 z-30">
          {slides.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrentSlide(i)}
              className={`w-3.5 h-1.5 rounded-full cursor-pointer transition-all duration-300 ${
                i === currentSlide ? "bg-amber-500 w-8" : "bg-white/25 hover:bg-white/50"
              }`}
            />
          ))}
        </div>

        {/* Carousel arrows */}
        <button
          onClick={handlePrev}
          className="absolute left-4 sm:left-6 top-1/2 -translate-y-1/2 p-3 rounded-full bg-white/70 hover:bg-white text-slate-900 hover:text-amber-600 backdrop-blur-md border border-slate-200 shadow-2xl z-30 cursor-pointer hidden sm:flex items-center justify-center transition-colors focus:outline-none"
        >
          <ChevronLeft size={24} />
        </button>
        <button
          onClick={handleNext}
          className="absolute right-4 sm:right-6 top-1/2 -translate-y-1/2 p-3 rounded-full bg-white/70 hover:bg-white text-slate-900 hover:text-amber-600 backdrop-blur-md border border-slate-200 shadow-2xl z-30 cursor-pointer hidden sm:flex items-center justify-center transition-colors focus:outline-none"
        >
          <ChevronRight size={24} />
        </button>
      </div>

      {/* Featured Floating Highlights Banner */}
      <div className="bg-white border-t border-b border-slate-200 shadow-lg py-4 relative z-30 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-3 text-slate-900 font-bold text-right">
            <p className="text-sm sm:text-base text-center md:text-right flex items-center gap-2 text-slate-800 font-extrabold">
              <span className="inline-block w-2.5 h-2.5 rounded-full bg-amber-500 animate-ping" />
              {settings.heroText}
            </p>
            <div className="flex flex-wrap gap-2 text-[11px] font-black justify-center">
              <span className="flex items-center gap-1.5 bg-amber-500/5 border border-amber-500/25 text-amber-700 px-3.5 py-1.5 rounded-full">
                <CheckCircle2 size={13} className="text-amber-500 shrink-0" /> ۳۵ کیلوگرم بار مجاز
              </span>
              <span className="flex items-center gap-1.5 bg-amber-500/5 border border-amber-500/25 text-amber-700 px-3.5 py-1.5 rounded-full">
                <CheckCircle2 size={13} className="text-amber-500 shrink-0" /> پذیرایی و کیترینگ گرم
              </span>
              <span className="flex items-center gap-1.5 bg-amber-500/5 border border-amber-500/25 text-amber-700 px-3.5 py-1.5 rounded-full">
                <CheckCircle2 size={13} className="text-amber-500 shrink-0" /> پروازهای منظم و ایمن
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
