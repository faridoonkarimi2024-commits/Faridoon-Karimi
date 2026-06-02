import React, { useState } from "react";
import { 
  Globe, FileText, Plane, GraduationCap, Compass, PhoneCall, 
  ChevronLeft, ArrowLeft, Send, CheckCircle2 
} from "lucide-react";
import { Service } from "../types";

// Matching dynamic icon string back to component
const IconMapper: { [key: string]: React.ComponentType<{ size?: number; className?: string }> } = {
  Globe: Globe,
  FileText: FileText,
  Plane: Plane,
  GraduationCap: GraduationCap,
  Compass: Compass,
  PhoneCall: PhoneCall,
};

interface ServicesProps {
  services: Service[];
  onOpenBooking: (serviceName: string) => void;
}

export default function Services({ services, onOpenBooking }: ServicesProps) {
  const [selectedService, setSelectedService] = useState<Service | null>(null);

  return (
    <section id="services" className="py-20 bg-white border-b border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header section */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-amber-600 font-extrabold text-sm uppercase tracking-widest bg-amber-500/10 border border-amber-500/20 px-4 py-1.5 rounded-full inline-block mb-3">
            خدمات حرفه‌ای رویای سفر
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight mb-4">
            معتبرترین و مطمئن‌ترین پروسه‌های مهاجرتی و سیاحتی
          </h2>
          <div className="h-1 bg-amber-500 w-24 mx-auto rounded-full mb-4" />
          <p className="text-slate-600 text-base sm:text-lg font-bold">
            شرکت رویای سفر با مجوز رسمی خود، بهترین خدمات را برای ثبت‌نام ویزه، پاسپورت، رزرو تکت و مشاوره‌های عالی تحصیلی ارائه می‌دهد.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((srv) => {
            const IconComponent = IconMapper[srv.icon] || Compass;
            return (
              <div
                key={srv.id}
                className="bg-slate-50/70 hover:bg-white rounded-2xl p-8 border border-slate-200/70 shadow-lg hover:shadow-xl hover:border-amber-500/30 transition-all duration-300 flex flex-col justify-between group relative overflow-hidden"
              >
                {/* Visual accent bar */}
                <div className="absolute top-0 right-0 left-0 h-1 bg-slate-200/50 group-hover:bg-amber-500 transition-colors duration-300" />
                
                <div>
                  <div className="h-14 w-14 rounded-2xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-600 mb-6 group-hover:bg-amber-500 group-hover:text-slate-950 transition-all duration-300">
                    <IconComponent size={28} />
                  </div>

                  <h3 className="text-xl font-bold text-slate-900 mb-3 group-hover:text-amber-600 transition-colors duration-200">
                    {srv.title}
                  </h3>

                  <p className="text-slate-600 text-sm leading-relaxed mb-6 h-12 overflow-hidden font-semibold">
                    {srv.description}
                  </p>

                  <div className="space-y-2 mb-8 text-right">
                    {srv.details && srv.details.map((detail, idx) => (
                      <div key={idx} className="flex items-start gap-2 justify-end">
                        <span className="text-slate-700 text-xs font-bold">{detail}</span>
                        <CheckCircle2 size={15} className="text-amber-500 shrink-0 mt-0.5" />
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex gap-2">
                  <button
                    onClick={() => onOpenBooking(srv.title)}
                    className="flex-1 bg-amber-500 hover:bg-amber-450 text-slate-950 font-black py-3 px-4 rounded-full text-xs sm:text-sm text-center shadow-lg shadow-amber-500/20 cursor-pointer transition-colors"
                  >
                    ثبت درخواست فوری
                  </button>
                  <button
                    onClick={() => setSelectedService(srv)}
                    className="px-4 py-3 bg-slate-100 hover:bg-slate-200 text-slate-700 hover:text-amber-600 border border-slate-250 font-bold rounded-full text-xs sm:text-sm transition-colors cursor-pointer"
                  >
                    بیشتر
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Service Detail Modal */}
      {selectedService && (
        <div 
          onClick={() => setSelectedService(null)}
          className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/55 backdrop-blur-md flex items-start sm:items-center justify-center p-4 sm:p-6 md:p-10 cursor-pointer"
        >
          <div 
            onClick={(e) => e.stopPropagation()}
            className="bg-white border border-slate-200 rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl relative animate-scale-up cursor-default my-auto text-right"
          >
            <div className="flex justify-between items-center pb-5 border-b border-slate-100 mb-6 text-right">
              <h3 className="text-xl font-extrabold text-slate-900 flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-amber-500 animate-ping" />
                جزئیات خدمت: {selectedService.title}
              </h3>
              <button
                onClick={() => setSelectedService(null)}
                className="text-slate-600 hover:text-slate-950 bg-slate-100 hover:bg-slate-200 border border-slate-200 p-2 rounded-xl transition-colors cursor-pointer font-bold text-xs"
              >
                بستن
              </button>
            </div>

            <div className="space-y-6 text-right">
              <div>
                <h4 className="text-xs font-black text-slate-500 uppercase mb-2">توضیحات کلی</h4>
                <p className="text-slate-700 text-sm leading-relaxed bg-slate-50 border border-slate-200/80 p-4 rounded-xl font-semibold">
                  {selectedService.description}
                </p>
              </div>

              <div>
                <h4 className="text-xs font-black text-slate-500 uppercase mb-2">لیست کامل موارد پوشش داده شده</h4>
                <div className="grid grid-cols-1 gap-2.5">
                  {selectedService.details.map((detail, idx) => (
                    <div key={idx} className="flex gap-2 items-start py-0.5 text-sm font-bold text-slate-800 justify-end">
                      <span>{detail}</span>
                      <CheckCircle2 size={18} className="text-amber-500 shrink-0 mt-0.5" />
                    </div>
                  ))}
                  <div className="flex gap-2 items-start py-0.5 text-sm font-bold text-slate-800 justify-end">
                    <span>پشتیبانی همه‌روزه آنلاین و حضوری توسط کارشناسان شرکت</span>
                    <CheckCircle2 size={18} className="text-amber-500 shrink-0 mt-0.5" />
                  </div>
                  <div className="flex gap-2 items-start py-0.5 text-sm font-bold text-slate-800 justify-end">
                    <span>پیگیری پی‌هم و ارائه خدمات در سکتور مربوطه بدون معطلی</span>
                    <CheckCircle2 size={18} className="text-amber-500 shrink-0 mt-0.5" />
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-slate-100 flex gap-3 text-right justify-end">
              <button
                onClick={() => {
                  const srv = selectedService.title;
                  setSelectedService(null);
                  onOpenBooking(srv);
                }}
                className="flex-1 bg-amber-500 hover:bg-amber-450 text-slate-950 font-extrabold py-3.5 px-6 rounded-full text-center shadow-lg shadow-amber-500/20 transform hover:-translate-y-0.5 transition-all duration-200 cursor-pointer"
              >
                همین حالا ثبت درخواست کنید
              </button>
              <button
                onClick={() => setSelectedService(null)}
                className="bg-slate-100 hover:bg-slate-200 text-slate-700 font-extrabold py-3.5 px-6 rounded-full transition-colors cursor-pointer border border-slate-250"
              >
                منصرف شدم
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
