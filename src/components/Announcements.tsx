import React, { useState } from "react";
import { Clock, ArrowRight, ArrowLeft, Send, CheckCircle2 } from "lucide-react";
import { Announcement } from "../types";

interface AnnouncementsProps {
  announcements: Announcement[];
  selectedAnnouncementId: string | null;
  onSelectAnnouncement: (id: string | null) => void;
  onOpenBooking: (serviceName: string) => void;
}

export default function Announcements({
  announcements,
  selectedAnnouncementId,
  onSelectAnnouncement,
  onOpenBooking
}: AnnouncementsProps) {
  // If an announcement is clicked, display the detail view directly inside this screen with smooth transition
  const activeAnnouncement = announcements.find((a) => a.id === selectedAnnouncementId);

  if (activeAnnouncement) {
    return (
      <section id="announcements" className="py-20 bg-white border-b border-slate-100 scroll-mt-20 text-slate-900 right-0 text-right">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Back button */}
          <button
            onClick={() => onSelectAnnouncement(null)}
            className="group flex items-center gap-2 text-amber-600 hover:text-amber-700 font-extrabold text-sm mb-8 bg-slate-100 border border-slate-200 hover:bg-slate-200 px-5 py-2.5 rounded-full transition-all cursor-pointer shadow-sm"
          >
            <ArrowRight size={18} className="transform group-hover:translate-x-1 transition-transform" />
            <span>بازگشت به صفحه اصلی و اطلاعیه‌ها</span>
          </button>

          {/* Full Article Layout */}
          <article className="bg-slate-50 border border-slate-200/80 rounded-3xl overflow-hidden shadow-xl transition-all duration-350">
            {/* Grand image */}
            <div className="relative h-[300px] sm:h-[420px] w-full bg-slate-100 overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 to-transparent z-10" />
              <img
                src={activeAnnouncement.image}
                alt={activeAnnouncement.title}
                className="w-full h-full object-contain filter brightness-95 object-center"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=800&q=80";
                }}
              />
              <div className="absolute bottom-6 right-6 z-20 text-white">
                <span className="flex items-center gap-1.5 text-xs sm:text-sm font-bold bg-amber-500 text-slate-950 px-3 py-1 rounded-full w-max mb-3">
                  <Clock size={14} />
                  {activeAnnouncement.date}
                </span>
                <h1 className="text-2xl sm:text-3xl font-black text-white leading-tight drop-shadow-md">
                  {activeAnnouncement.title}
                </h1>
              </div>
            </div>

            {/* Content Area */}
            <div className="p-6 sm:p-10 bg-white">
              <div className="prose prose-slate max-w-none text-slate-705 text-slate-700 mb-10 text-right leading-relaxed text-base sm:text-lg whitespace-pre-wrap font-bold">
                {activeAnnouncement.content}
              </div>

              {/* Specific CTA inside flight/services details */}
              <div className="bg-slate-50 rounded-2xl p-6 sm:p-8 border border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="text-right">
                  <h4 className="text-lg font-bold text-slate-900 mb-1">آیا تمایل به رزرو یا ثبت درخواست دارید؟</h4>
                  <p className="text-slate-600 text-sm font-semibold max-w-lg">
                    همین حالا مشخصات خود را ذخیره کنید تا کارشناسان شرکت در کمتر از ۱ ساعت با شما ارتباط برقرار کنند.
                  </p>
                </div>
                <button
                  onClick={() => onOpenBooking(activeAnnouncement.title)}
                  className="bg-amber-500 hover:bg-amber-450 text-slate-950 font-extrabold text-sm sm:text-base px-6 py-3.5 rounded-full shadow-lg shadow-amber-500/20 transition-all transform hover:-translate-y-0.5 cursor-pointer whitespace-nowrap"
                >
                  رزرو و ثبت‌نام سریع
                </button>
              </div>
            </div>
          </article>
        </div>
      </section>
    );
  }

  // Slice first 3 announcements (three columns requested)
  const displayAnnouncements = announcements.slice(0, 3);

  return (
    <section id="announcements" className="py-20 bg-white border-b border-slate-100 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header section */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-amber-600 font-extrabold text-sm uppercase tracking-widest bg-amber-500/10 border border-amber-500/20 px-4 py-1.5 rounded-full inline-block mb-3">
            اطلاعیه‌ها و برنامه‌های پروازی
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight mb-4">
            آخرین اخبار، قیمت‌ها و پروازهای خطوط هوایی
          </h2>
          <div className="h-1 bg-amber-500 w-24 mx-auto rounded-full mb-4" />
          <p className="text-slate-600 text-sm sm:text-base font-bold">
            اطلاعیه‌های اخیر شرکت سیاحتی رویای سفر را در بخش‌های زیر دنبال فرمایید. با ما همیشه به‌روز باشید.
          </p>
        </div>

        {/* 3 side-by-side cards with high quality visual graphics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {displayAnnouncements.map((ann) => (
            <div
              key={ann.id}
              className="bg-slate-50/70 hover:bg-white rounded-2xl overflow-hidden border border-slate-200/80 shadow-lg hover:shadow-xl hover:border-amber-500/30 transition-all duration-300 flex flex-col justify-between group h-full"
            >
              {/* Image poster container */}
              <div className="relative h-[220px] bg-slate-100 overflow-hidden cursor-pointer" onClick={() => onSelectAnnouncement(ann.id)}>
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/40 to-transparent z-10" />
                <img
                  src={ann.image}
                  alt={ann.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 object-center"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=500&q=80";
                  }}
                />
                <span className="absolute bottom-3 right-3 z-20 text-[10px] font-bold bg-slate-900/90 border border-white/10 text-slate-100 backdrop-blur-md px-2.5 py-1 rounded">
                  {ann.date}
                </span>
              </div>

              {/* Text summaries */}
              <div className="p-6 flex flex-col justify-between flex-1 text-right">
                <div>
                  <h3 
                    onClick={() => onSelectAnnouncement(ann.id)}
                    className="text-lg font-bold text-slate-900 mb-3 hover:text-amber-600 cursor-pointer line-clamp-2 leading-snug transition-colors"
                  >
                    {ann.title}
                  </h3>
                  <p className="text-slate-605 text-slate-600 text-xs leading-relaxed line-clamp-3 mb-5 font-semibold">
                    {ann.summary}
                  </p>
                </div>

                <div className="flex justify-between items-center pt-3 border-t border-slate-100">
                  <button
                    onClick={() => onSelectAnnouncement(ann.id)}
                    className="text-amber-600 hover:text-amber-700 font-extrabold text-xs flex items-center gap-1 cursor-pointer"
                  >
                    <span>جزئیات خبر ←</span>
                  </button>
                  <button
                    onClick={() => onOpenBooking(ann.title)}
                    className="text-slate-700 hover:text-amber-600 text-[11px] font-black border border-slate-200 bg-slate-100 hover:bg-slate-200 px-3.5 py-1.5 rounded-full transition-colors cursor-pointer"
                  >
                    درخواست رزرو فوری
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        {announcements.length > 3 && (
          <div className="text-center mt-12">
            <p className="text-slate-500 text-xs font-semibold mb-3">نمایش اطلاعیه‌های بیشتر در پنل مدیریت قابل ویرایش است.</p>
          </div>
        )}
      </div>
    </section>
  );
}
