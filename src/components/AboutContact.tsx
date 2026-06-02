import React, { useState } from "react";
import { 
  Phone, Mail, MapPin, Send, MessageSquare, 
  ChevronLeft, ChevronRight, CheckCircle2, Award, ShieldCheck, Users 
} from "lucide-react";
import { SiteSettings } from "../types";

interface AboutContactProps {
  settings: SiteSettings;
  onSubmitMessage: (msg: { name: string; email: string; phone: string; subject: string; message: string }) => Promise<boolean>;
}

export default function AboutContact({ settings, onSubmitMessage }: AboutContactProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

  // Client Testimonials data
  const testimonials = [
    {
      id: 1,
      name: "حاجی گل‌احمد غزنوی",
      role: "مسافر حج عمره",
      text: "امسال از طریق رویای سفر به حج عمره رفتیم. نظم بسیار عالی، اسکان در هتل‌های کاملاً نزدیک به حرم و مربی بسیار با اخلاق داشتیم. خداوند از این شرکت راضی باشد.",
      avatar: "https://images.unsplash.com/photo-1566492031773-4f4e44671857?w=100&q=80"
    },
    {
      id: 2,
      name: "فرشته رحیمی",
      role: "دانشجوی بورسیه ترکیه",
      text: "تشکر بی‌پایان از راهنمایی‌های انجنیر فریدون کریمی و تیم رویای سفر که کارهای پذیرش تحصیلی و اسکن دقیق مدارک من را بدون هیچ اشتباهی تا دانشگاه ترکیه انجام دادند.",
      avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&q=80"
    },
    {
      id: 3,
      name: "امید ناصری",
      role: "دریافت‌کننده ویزای کاری ایران",
      text: "باورم نمی‌شد ویزای کاری من طی فقط ۱۲ روز صادر شود و در گذرنامه ثبت گردد. پروسه فوق العاده سریعی بود و کاملاً ثبتی و قانونی پیگیری شد. زنده باشید.",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&q=80"
    }
  ];

  const [activeTestimonial, setActiveTestimonial] = useState(0);

  const handlePrevTestimonial = () => {
    setActiveTestimonial((prev) => (prev === 0 ? testimonials.length - 1 : prev - 1));
  };

  const handleNextTestimonial = () => {
    setActiveTestimonial((prev) => (prev === testimonials.length - 1 ? 0 : prev + 1));
  };

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !phone || !message) {
      alert("لطفاً فیلدهای الزامی (نام، شماره تماس و پیام) را خانه پری کنید.");
      return;
    }

    setIsSubmitting(true);
    setSubmitStatus('idle');

    const success = await onSubmitMessage({ name, email, phone, subject: subject || "پیام از تماس با ما", message });
    setIsSubmitting(false);

    if (success) {
      setSubmitStatus('success');
      setName("");
      setEmail("");
      setPhone("");
      setSubject("");
      setMessage("");
      setTimeout(() => setSubmitStatus('idle'), 5000);
    } else {
      setSubmitStatus('error');
    }
  };

  return (
    <section className="py-20 bg-slate-50 text-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* ================= ABOUT US ================= */}
        <div id="about" className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-24 scroll-mt-20">
          <div className="text-right">
            <span className="text-amber-600 font-extrabold text-sm uppercase tracking-widest bg-amber-500/10 border border-amber-500/20 px-4 py-1.5 rounded-full inline-block mb-3">
              درباره رویای سفر
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight mb-6">
              یک دهه تجربه درخشان در زمینه خدمات مسافرتی، تحصیلی و مهاجرتی
            </h2>
            <div className="h-1 bg-amber-500 w-24 rounded-full mb-6" />
            
            <p className="text-slate-655 text-slate-600 text-sm sm:text-base leading-relaxed mb-6 font-bold text-justify">
              شرکت سیاحتی و خدماتی رویای سفر با جواز رسمی و قانونی، پیشرو در ارائه پکیج‌های زیارتی (مانند عمره مفرده)، نوبت‌دهی آنلاین پاسپورت‌های بیومتریک، بورسیه‌های تحصیلی ممتاز دولتی در ترکیه، چین و اروپا، صدور و بوکینگ آنلاین فوری تکت هواپیما و اخذ ویزه ویزاهایی ثبتی کشورهای جهان می‌باشد. هدف ما آسودگی خاطر زائرین و مسافرین گرامی و گشودن دروازه‌های آینده روشن است.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8 text-slate-800 font-bold">
              <div className="flex items-center gap-2.5 bg-white border border-slate-200 p-4 rounded-xl shadow-sm">
                <ShieldCheck size={24} className="text-amber-600 shrink-0" />
                <span className="text-xs sm:text-sm">اخذ فیزیکی و قانونی ویزا</span>
              </div>
              <div className="flex items-center gap-2.5 bg-white border border-slate-200 p-4 rounded-xl shadow-sm">
                <Award size={24} className="text-amber-600 shrink-0" />
                <span className="text-xs sm:text-sm">بورسیه‌های تحصیلی تضمینی</span>
              </div>
              <div className="flex items-center gap-2.5 bg-white border border-slate-200 p-4 rounded-xl shadow-sm">
                <Users size={24} className="text-amber-600 shrink-0" />
                <span className="text-xs sm:text-sm">پشتیبانی و پیگیری ۲۴ ساعته</span>
              </div>
              <div className="flex items-center gap-2.5 bg-white border border-slate-200 p-4 rounded-xl shadow-sm">
                <CheckCircle2 size={24} className="text-amber-600 shrink-0" />
                <span className="text-xs sm:text-sm">امکان ثبت‌نام کاملاً آنلاین</span>
              </div>
            </div>
          </div>

          {/* Graphical/Creative banner */}
          <div className="relative rounded-3xl overflow-hidden shadow-2xl h-[400px] border border-slate-200 bg-slate-100">
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-slate-950/10 to-transparent z-10" />
            <img
              src="/input_file_4.png"
              alt="Dream Travel Office"
              className="w-full h-full object-cover filter brightness-95"
              onError={(e) => {
                (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=800&q=80";
              }}
            />
            <div className="absolute bottom-6 right-6 left-6 z-20 text-white text-right">
              <div className="flex items-center gap-3 mb-2 bg-amber-500 text-slate-950 font-black text-[10px] px-3 py-1 rounded-full w-max">
                جواز رسمی وزارت سیاحت و کار
              </div>
              <h3 className="text-xl sm:text-2xl font-black mb-1 drop-shadow-md">شرکت سیاحتی و خدماتی رویای سفر</h3>
              <p className="text-slate-200 text-xs font-semibold drop-shadow-sm">بزرگترین کارگزار خدمات ویزه, تکت پرواز و پذیرش‌های ممتاز دانشگاهی</p>
            </div>
          </div>
        </div>

        {/* ================= TESTIMONIAL QUOTES ================= */}
        <div id="testimonials" className="bg-white border border-slate-200 rounded-3xl p-8 sm:p-12 mb-24 relative overflow-hidden shadow-lg text-right">
          <div className="absolute top-0 left-0 text-slate-150 transform -translate-x-12 -translate-y-12 select-none pointer-events-none opacity-20">
            <MessageSquare size={180} />
          </div>
          
          <div className="max-w-3xl mx-auto text-center relative z-10">
            <span className="text-amber-600 font-bold text-xs uppercase bg-slate-100 border border-slate-200 px-3.5 py-1.5 rounded-full inline-block mb-4">
              نظرات مشتریان گرامی رویای سفر
            </span>
            <div className="h-10 w-10 text-amber-500 mx-auto mb-6">
              <MessageSquare size={40} className="mx-auto" />
            </div>

            <p className="text-slate-800 font-bold text-base sm:text-lg md:text-xl leading-relaxed mb-6 italic text-center">
              " {testimonials[activeTestimonial].text} "
            </p>

            <div className="flex items-center justify-center gap-3 mt-8">
              <img
                src={testimonials[activeTestimonial].avatar}
                alt={testimonials[activeTestimonial].name}
                className="w-12 h-12 rounded-full border-2 border-amber-500 object-cover"
              />
              <div className="text-right">
                <h4 className="text-sm font-extrabold text-slate-900">{testimonials[activeTestimonial].name}</h4>
                <p className="text-xs text-amber-600 font-bold">{testimonials[activeTestimonial].role}</p>
              </div>
            </div>

            <div className="flex justify-center gap-4 mt-8">
              <button
                onClick={handlePrevTestimonial}
                className="p-2.5 rounded-full border border-slate-200 bg-slate-50 hover:bg-slate-100 text-amber-600 cursor-pointer transition-all shadow-sm"
              >
                <ChevronRight size={18} />
              </button>
              <button
                onClick={handleNextTestimonial}
                className="p-2.5 rounded-full border border-slate-200 bg-slate-50 hover:bg-slate-100 text-amber-600 cursor-pointer transition-all shadow-sm"
              >
                <ChevronLeft size={18} />
              </button>
            </div>
          </div>
        </div>

        {/* ================= CONTACT US ================= */}
        <div id="contact" className="grid grid-cols-1 lg:grid-cols-12 gap-12 scroll-mt-20">
          
          {/* Contact Details & Info (Left side) */}
          <div className="lg:col-span-5 space-y-8 text-right">
            <div>
              <span className="text-amber-600 font-extrabold text-sm uppercase tracking-widest bg-amber-500/10 border border-amber-500/20 px-4 py-1.5 rounded-full inline-block mb-3">
                اطلاعات تماس و نشانی
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight leading-tight">
                با رویای سفر در ارتباط باشید
              </h2>
              <p className="text-slate-600 text-sm font-bold mt-2">
                دفتر مرکزی ما در مزار شریف پذیرای حضور گرم شما به صورت همه‌روزه است.
              </p>
            </div>

            <div className="space-y-5">
              <div className="flex items-start gap-4 p-4 rounded-xl bg-white border border-slate-200/60 shadow-sm hover:border-amber-500/30 transition-all">
                <div className="h-11 w-11 rounded-lg bg-amber-550 bg-amber-500/10 text-amber-600 flex items-center justify-center shrink-0 mt-1">
                  <Phone size={20} />
                </div>
                <div>
                  <h4 className="text-sm font-extrabold text-slate-500">شماره تلفون تماس</h4>
                  <p className="text-base font-black text-slate-900 font-sans tracking-wide mt-1 select-all hover:text-amber-600 transition-colors">
                    {settings.phone}
                  </p>
                  <p className="text-xs text-slate-500 font-semibold">(شماره مستقیم تماس دفتر مرکزی)</p>
                </div>
              </div>

              <div className="flex items-start gap-4 p-4 rounded-xl bg-white border border-slate-200/60 shadow-sm hover:border-amber-500/30 transition-all">
                <div className="h-11 w-11 rounded-lg bg-amber-550 bg-amber-500/10 text-amber-600 flex items-center justify-center shrink-0 mt-1">
                  <Mail size={20} />
                </div>
                <div>
                  <h4 className="text-sm font-extrabold text-slate-500">پست الکترونیکی (ایمیل)</h4>
                  <a href={`mailto:${settings.email}`} className="text-sm font-bold text-slate-900 font-sans block mt-1 hover:text-amber-600 transition-colors">
                    {settings.email}
                  </a>
                  <p className="text-xs text-slate-500 font-semibold">ارسال شبانه‌روزی پیشنهادات و مدارک</p>
                </div>
              </div>

              <div className="flex items-start gap-4 p-4 rounded-xl bg-white border border-slate-200/60 shadow-sm hover:border-amber-500/30 transition-all">
                <div className="h-11 w-11 rounded-lg bg-amber-550 bg-amber-500/10 text-amber-600 flex items-center justify-center shrink-0 mt-1">
                  <MapPin size={20} />
                </div>
                <div>
                  <h4 className="text-sm font-extrabold text-slate-500">نشانی فیزیکی شرکت</h4>
                  <p className="text-xs sm:text-sm font-bold text-slate-800 leading-relaxed mt-1">
                    {settings.address}
                  </p>
                </div>
              </div>
            </div>

            {/* Simulated Map Coordinates Container */}
            <div>
              <h4 className="text-xs font-black text-slate-500 uppercase tracking-widest mb-3">موقعیت دقیق ما روی نقشه مزارشریف</h4>
              <div className="relative rounded-2xl overflow-hidden border border-slate-200 h-[210px] w-full bg-slate-50 shadow-inner flex items-center justify-center">
                <img
                  src="https://images.unsplash.com/photo-1524661135-423995f22d0b?w=450&q=80"
                  alt="City Map Mock"
                  className="w-full h-full object-cover filter brightness-75 contrast-110"
                />
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center gap-1 z-10 animate-bounce">
                  <MapPin size={38} className="text-amber-600 fill-amber-500" />
                  <span className="text-[10px] font-black bg-amber-500 text-slate-950 px-2 py-0.5 rounded shadow whitespace-nowrap">دفتر رویای سفر</span>
                </div>
                <div className="absolute bottom-2 left-2 bg-slate-900/95 backdrop-blur text-slate-100 text-[10px] px-2.5 py-1 rounded font-bold border border-white/5">
                  روبروی قنسولگری جمهوری اسلامی ایران
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form Submission (Right side): Immersive transparent glass */}
          <div className="lg:col-span-7 bg-white rounded-3xl p-6 sm:p-10 border border-slate-200 shadow-xl text-right">
            <div>
              <h3 className="text-xl font-extrabold text-slate-900 mb-2">ارایه‌ی پیام مستقیم کارشناسان</h3>
              <p className="text-slate-600 text-xs sm:text-sm font-bold mb-6">
                سوالی دارید یا نیازمند مشورتی خاص هستید؟ فرم را خانه پری کنید تا پشتیبانان ما سریعاً پاسخ دهند.
              </p>
            </div>

            <form onSubmit={handleFormSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-black text-slate-505 text-slate-500 mb-1.5">
                    نام و تخلص شما <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="مانند: فریدون کریمی"
                    className="w-full bg-slate-50 border border-slate-250 hover:bg-white focus:bg-white rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-amber-500 text-slate-900 text-right font-bold transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-xs font-black text-slate-550 text-slate-505 text-slate-500 mb-1.5">
                    شماره تماس (ترجیحاً واتساپ) <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="مانند: 0744198293"
                    className="w-full bg-slate-50 border border-slate-250 hover:bg-white focus:bg-white rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-amber-500 text-slate-900 text-right font-bold tracking-wide transition-colors"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-black text-slate-500 mb-1.5">نشانی ایمیل (اختیاری)</label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="faridoonkarimi2024@gmail.com"
                    className="w-full bg-slate-50 border border-slate-250 hover:bg-white focus:bg-white rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-amber-500 text-slate-900 text-right font-sans font-semibold transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-xs font-black text-slate-505 text-slate-500 mb-1.5">موضوع پیام</label>
                  <input
                    type="text"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    placeholder="مثال: سوال درباره ویزای کاری ایران"
                    className="w-full bg-slate-50 border border-slate-250 hover:bg-white focus:bg-white rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-amber-500 text-slate-900 text-right font-bold transition-colors"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-black text-slate-505 text-slate-505 text-slate-500 mb-1.5">
                  متن پیام یا مستندات درخواستی <span className="text-red-500">*</span>
                </label>
                <textarea
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="جزئیات درخواست یا پیام خود را کامل در این قسمت بنویسید..."
                  className="w-full bg-slate-50 border border-slate-250 hover:bg-white focus:bg-white rounded-xl p-4 text-sm focus:outline-none focus:border-amber-500 text-slate-900 text-right font-bold leading-relaxed transition-colors"
                />
              </div>

              {submitStatus === 'success' && (
                <div className="bg-emerald-50 text-emerald-700 px-4 py-3 rounded-xl border border-emerald-200 text-xs font-extrabold flex items-center gap-2 animate-fade-in justify-start">
                  <CheckCircle2 size={16} />
                  <span>پیام شما با موفقیت ثبت گردید. کارشناسان ما سریعاً با شما به تماس خواهند شد.</span>
                </div>
              )}

              {submitStatus === 'error' && (
                <div className="bg-red-50 text-red-600 px-4 py-3 rounded-xl border border-red-200 text-xs font-bold text-right">
                  مشکلی در ارسال پیام رخ داد. لطفاً چند لحظه بعد مجدداً تلاش ورزید.
                </div>
              )}

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-amber-500 hover:bg-amber-450 disabled:bg-amber-100 disabled:text-slate-400 text-slate-950 font-black rounded-full py-3.5 px-6 shadow-lg shadow-amber-500/20 transition-all flex items-center justify-center gap-2 cursor-pointer mt-2"
              >
                <Send size={16} />
                <span>{isSubmitting ? "در حال ارسال پیام..." : "ارسال پیام مستقیم"}</span>
              </button>
            </form>
          </div>

        </div>
      </div>
    </section>
  );
}
