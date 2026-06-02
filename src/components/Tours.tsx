import React, { useState } from "react";
import { Clock, DollarSign, Tag, Globe, Check, CheckCircle } from "lucide-react";
import { Tour } from "../types";

interface ToursProps {
  tours: Tour[];
  onOpenBooking: (serviceName: string) => void;
}

export default function Tours({ tours, onOpenBooking }: ToursProps) {
  const [activeTour, setActiveTour] = useState<Tour | null>(null);

  return (
    <section id="tours" className="py-20 bg-slate-50 border-b border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header section */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-amber-600 font-extrabold text-sm uppercase tracking-widest bg-amber-500/10 border border-amber-500/20 px-4 py-1.5 rounded-full inline-block mb-3">
            تورهای سیاحتی ویژه
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight mb-4">
            مقاصد محبوب و جادویی سفر در سراسر جهان
          </h2>
          <div className="h-1 bg-amber-500 w-24 mx-auto rounded-full mb-4" />
          <p className="text-slate-600 text-base font-bold">
            با بهترین پکیج‌های سیاحتی رویای سفر، با همراهی هتل‌های ۵ ستاره، بیمه صحی مسافرتی و راهنمای کاربلد، خاطراتی ابدی بنویسید.
          </p>
        </div>

        {/* Tours Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {tours.map((tour) => (
            <div
              key={tour.id}
              className="bg-white rounded-2xl overflow-hidden border border-slate-200/85 shadow-lg hover:shadow-xl hover:border-amber-500/30 transition-all duration-300 flex flex-col justify-between group"
            >
              {/* Image banner */}
              <div className="relative h-[200px] overflow-hidden bg-neutral-900">
                <img
                  src={tour.image}
                  alt={tour.destination}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 object-center"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=500&q=80";
                  }}
                />
                <div className="absolute top-3 left-3 bg-amber-500 text-slate-950 font-black px-3.5 py-1.5 rounded-xl text-sm shadow-lg shadow-amber-500/20">
                  {tour.price}
                </div>
                <div className="absolute bottom-3 right-3 bg-slate-950/85 text-slate-200 text-xs font-bold px-2.5 py-1 rounded-md backdrop-blur-sm border border-white/5">
                  {tour.duration}
                </div>
              </div>

              {/* Text info */}
              <div className="p-6 flex-1 flex flex-col justify-between text-right">
                <div>
                  <h3 className="text-lg font-black text-slate-900 mb-2 truncate">
                    {tour.destination}
                  </h3>
                  <p className="text-slate-600 text-xs font-semibold line-clamp-3 leading-relaxed mb-4">
                    {tour.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-slate-100 flex gap-2">
                  <button
                    onClick={() => onOpenBooking(`تور سیاحتی ${tour.destination}`)}
                    className="flex-1 bg-amber-500 hover:bg-amber-450 text-slate-950 font-black text-xs py-2.5 px-3 rounded-full text-center cursor-pointer shadow-lg shadow-amber-500/15 transition-colors"
                  >
                    رزرو فوری تور
                  </button>
                  <button
                    onClick={() => setActiveTour(tour)}
                    className="px-3 py-2.5 bg-slate-100 text-slate-700 hover:bg-slate-205 hover:bg-slate-200 hover:text-amber-600 border border-slate-250 text-xs font-bold rounded-full transition-colors cursor-pointer"
                  >
                    جزئیات
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Tour Detail Modal */}
      {activeTour && (
        <div 
          onClick={() => setActiveTour(null)}
          className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/55 backdrop-blur-md flex items-start sm:items-center justify-center p-4 sm:p-6 md:p-10 text-right cursor-pointer"
        >
          <div 
            onClick={(e) => e.stopPropagation()}
            className="bg-white border border-slate-200 rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl relative animate-scale-up cursor-default my-auto"
          >
            <div className="flex justify-between items-center pb-4 border-b border-slate-150 mb-6">
              <h3 className="text-lg sm:text-xl font-extrabold text-slate-900">
                پکیج توریستی: {activeTour.destination}
              </h3>
              <button
                onClick={() => setActiveTour(null)}
                className="text-slate-600 hover:text-slate-950 bg-slate-100 hover:bg-slate-200 border border-slate-200 p-2 rounded-xl transition-colors cursor-pointer font-bold text-xs"
              >
                بستن
              </button>
            </div>

            {/* Poster img */}
            <div className="h-[180px] w-full rounded-2xl overflow-hidden mb-6 bg-slate-100 border border-slate-200 shadow-xl">
              <img
                src={activeTour.image}
                alt={activeTour.destination}
                className="w-full h-full object-cover"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=500&q=80";
                }}
              />
            </div>

            <div className="space-y-4">
              <div className="flex justify-between items-center bg-slate-50 p-3 rounded-xl border border-slate-200">
                <span className="text-xs text-slate-500 font-bold">بهای تور (شروع از)</span>
                <span className="text-base font-black text-amber-600">{activeTour.price}</span>
              </div>
              <div className="flex justify-between items-center bg-slate-50 p-3 rounded-xl border border-slate-200">
                <span className="text-xs text-slate-500 font-bold">مدت زمان سفر</span>
                <span className="text-sm font-black text-slate-800">{activeTour.duration}</span>
              </div>

              <div>
                <h4 className="text-sm font-black text-slate-500 uppercase mb-2">توضیحات و خدمات توریستی</h4>
                <p className="text-slate-700 text-sm leading-relaxed bg-slate-50 p-4 rounded-xl border border-slate-200 font-semibold">
                  {activeTour.description}
                </p>
              </div>

              <div className="space-y-2">
                <h4 className="text-sm font-black text-slate-500 uppercase">ویژگی‌های طلایی پکیج:</h4>
                <div className="grid grid-cols-2 gap-2 text-xs font-bold text-slate-700">
                  <div className="flex items-center gap-1.5"><CheckCircle size={14} className="text-amber-500" /> پرواز رفت و برگشت</div>
                  <div className="flex items-center gap-1.5"><CheckCircle size={14} className="text-amber-500" /> هتل لوکس با صبحانه</div>
                  <div className="flex items-center gap-1.5"><CheckCircle size={14} className="text-amber-500" /> پروسه ویزه و اسناد</div>
                  <div className="flex items-center gap-1.5"><CheckCircle size={14} className="text-amber-500" /> لیدر فارسی‌زبان مجرب</div>
                </div>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-slate-150 flex gap-3">
              <button
                onClick={() => {
                  const dest = activeTour.destination;
                  setActiveTour(null);
                  onOpenBooking(`تور سیاحتی ${dest}`);
                }}
                className="flex-1 bg-amber-500 hover:bg-amber-450 text-slate-950 font-black py-3 px-4 rounded-full text-center shadow-lg shadow-amber-500/20 transition-all cursor-pointer"
              >
                رزرو فوری این تور سیاحتی
              </button>
              <button
                onClick={() => setActiveTour(null)}
                className="bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold py-3 px-4 rounded-full transition-colors cursor-pointer text-sm border border-slate-250"
              >
                انصراف
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
