import React, { useState, useEffect } from "react";
import { X, Send, CheckCircle2, Ticket, Plane, GraduationCap, PhoneCall } from "lucide-react";

interface RequestModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultService: string;
  onSubmitRequest: (reqData: {
    name: string;
    phone: string;
    email: string;
    serviceType: string;
    details: any;
  }) => Promise<boolean>;
}

export default function RequestModal({
  isOpen,
  onClose,
  defaultService,
  onSubmitRequest
}: RequestModalProps) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [serviceType, setServiceType] = useState("");
  
  // Dynamic fields
  const [origin, setOrigin] = useState("");
  const [destination, setDestination] = useState("");
  const [travelDate, setTravelDate] = useState("");
  const [flightType, setFlightType] = useState("یک‌طرفه");
  
  const [creditCountry, setCreditCountry] = useState("افغانستان");
  const [creditAmount, setCreditAmount] = useState("");
  const [creditPhone, setCreditPhone] = useState("");
  
  const [scholarshipLevel, setScholarshipLevel] = useState("لیسانس");
  const [notes, setNotes] = useState("");

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  useEffect(() => {
    if (defaultService) {
      setServiceType(defaultService);
    } else {
      setServiceType("مشاوره عمومی رایگان");
    }
  }, [defaultService, isOpen]);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !phone) {
      alert("لطفاً نام و شماره همراه خود را حتماً وارد نمایید.");
      return;
    }

    setIsSubmitting(true);

    // Build details context dynamically based on service
    const details: any = {};
    if (serviceType.includes("تکت") || serviceType.includes("پرواز") || serviceType.includes("تور")) {
      details.origin = origin || "مزارشریف";
      details.destination = destination || serviceType;
      details.travelDate = travelDate;
      details.flightType = flightType;
    } else if (serviceType.includes("کریدت") || serviceType.includes("شارژ")) {
      details.creditCountry = creditCountry;
      details.creditAmount = creditAmount;
      details.creditPhone = creditPhone;
    } else if (serviceType.includes("بورسیه") || serviceType.includes("تحصیل")) {
      details.scholarshipLevel = scholarshipLevel;
    }
    
    details.notes = notes;

    const success = await onSubmitRequest({
      name,
      phone,
      email,
      serviceType,
      details
    });

    setIsSubmitting(false);
    if (success) {
      setSubmitSuccess(true);
      // reset states
      setName("");
      setPhone("");
      setEmail("");
      setOrigin("");
      setDestination("");
      setTravelDate("");
      setCreditAmount("");
      setCreditPhone("");
      setNotes("");
    }
  };

  const handleCloseSuccess = () => {
    setSubmitSuccess(false);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4">
      <div className="bg-slate-900 rounded-3xl max-w-xl w-full p-6 sm:p-8 shadow-2xl relative border border-white/10 text-right animate-scale-up text-white">
        
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-4 left-4 text-slate-400 hover:text-white bg-slate-950 border border-white/5 p-2 rounded-full transition-colors cursor-pointer focus:outline-none"
        >
          <X size={20} />
        </button>

        {submitSuccess ? (
          <div className="py-8 text-center space-y-6">
            <div className="h-16 w-16 bg-emerald-950/40 text-emerald-400 rounded-full flex items-center justify-center mx-auto border border-emerald-500/20">
              <CheckCircle2 size={36} />
            </div>
            <div>
              <h3 className="text-xl sm:text-2xl font-black text-white">درخواست شما با موفقیت ثبت شد</h3>
              <p className="text-slate-400 text-sm font-semibold mt-2.5 max-w-sm mx-auto leading-relaxed">
                رزرو بلیط یا درخواست شما در پنل مدیریت رویای سفر ثبت شد. کارشناسان ما تا ۱ ساعت آینده با شما تماس خواهند گرفت.
              </p>
            </div>
            <button
              onClick={handleCloseSuccess}
              className="bg-amber-500 hover:bg-amber-400 text-slate-950 font-black px-8 py-3 rounded-full transition-colors cursor-pointer"
            >
              متوجه شدم و بستن صفحه
            </button>
          </div>
        ) : (
          <div>
            <div className="flex items-center gap-2 mb-6 pb-4 border-b border-white/5">
              <Ticket className="text-amber-440 text-amber-400" size={24} />
              <div>
                <h3 className="text-lg sm:text-xl font-extrabold text-white">فرم بوک تکت و ثبت‌نام رویای سفر</h3>
                <p className="text-slate-400 text-xs font-semibold mt-1">پروسه فوری، آنلاین و کاملاً ثبتی در پایگاه اطلاعاتی شرکت</p>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-black text-slate-400 mb-1.5">
                    نام و تخلص شما <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="مثال: فریدون کریمی"
                    className="w-full bg-slate-950/60 border border-white/10 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-amber-500 text-white text-right font-medium transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-xs font-black text-slate-400 mb-1.5">
                    شماره تماس / واتساپ <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="مثال: 0767408200"
                    className="w-full bg-slate-950/60 border border-white/10 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-amber-500 text-white text-right font-sans transition-colors"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-black text-slate-400 mb-1.5">ایمیل آدرس (اختیاری)</label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="faridoonkarimi2024@gmail.com"
                    className="w-full bg-slate-950/60 border border-white/10 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-amber-500 text-white text-right font-sans transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-xs font-black text-slate-400 mb-1.5">نوع خدمت درخواستی</label>
                  <select
                    value={serviceType}
                    onChange={(e) => setServiceType(e.target.value)}
                    className="w-full bg-slate-950/60 border border-white/10 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:border-amber-500 text-white text-right font-bold transition-colors cursor-pointer"
                  >
                    <option value="درخواست مشاوره رایگان">درخواست مشاوره رایگان</option>
                    <option value="ثبت‌نام لاتری گرین کارت آمریکا">ثبت‌نام لاتری گرین کارت آمریکا</option>
                    <option value="خدمات پاسپورت">خدمات پاسپورت (نوبت‌دهی و بایومتریک)</option>
                    <option value="رزرو تکت پرواز">رزرو تکت پرواز (داخلی و بین‌المللی)</option>
                    <option value="ثبت‌نام بورسیه‌های تحصیلی">ثبت‌نام بورسیه‌های تحصیلی</option>
                    <option value="خدمات سیاحتی و ویزا">خدمات سیاحتی و ویزا</option>
                    <option value="ارسال کریدت بین‌المللی">ارسال کریدت بین‌المللی</option>
                    <option value="پرواز مزارشریف به تهران">رزرو بلیط: مزارشریف - تهران (شنبه‌ها)</option>
                    <option value="پرواز مزارشریف به مشهد">رزرو بلیط: مزارشریف - مشهد (چهارشنبه‌ها)</option>
                    <option value="ثبت‌نام حج عمره زیارتی">ثبت‌نام حج عمره مفرده زیارتی</option>
                  </select>
                </div>
              </div>

              {/* DYNAMIC FORM SEGMENTS */}
              
              {/* Flight Ticket Reservation details */}
              {(serviceType.includes("تکت") || serviceType.includes("پرواز") || serviceType.includes("بلیط") || serviceType.includes("حج")) && (
                <div className="bg-slate-950 border border-white/5 p-4 rounded-2xl space-y-3.5 animate-fade-in text-slate-350">
                  <div className="flex items-center gap-1.5 text-amber-400 font-extrabold text-xs">
                    <Plane size={15} />
                    <span>مشخصات بوک آنلاین تیکت پرواز</span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[10px] font-black text-slate-400 mb-1">فرودگاه مبدا</label>
                      <input
                        type="text"
                        value={origin}
                        onChange={(e) => setOrigin(e.target.value)}
                        placeholder="مانند: مزارشریف"
                        className="w-full bg-slate-900 border border-white/10 text-white rounded-lg px-3 py-2 text-xs focus:outline-none focus:border-amber-500 text-right font-semibold"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-black text-slate-400 mb-1">فرودگاه مقصد</label>
                      <input
                        type="text"
                        value={destination}
                        onChange={(e) => setDestination(e.target.value)}
                        placeholder="مانند: تهران یا مشهد"
                        className="w-full bg-slate-900 border border-white/10 text-white rounded-lg px-3 py-2 text-xs focus:outline-none focus:border-amber-500 text-right font-semibold"
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[10px] font-black text-slate-400 mb-1">تاریخ مورد نظر پرواز</label>
                      <input
                        type="text"
                        value={travelDate}
                        onChange={(e) => setTravelDate(e.target.value)}
                        placeholder="مانند: ۱۵ جوزا یا اول جون"
                        className="w-full bg-slate-900 border border-white/10 text-white rounded-lg px-3 py-2 text-xs focus:outline-none focus:border-amber-500 text-right font-semibold"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-black text-slate-400 mb-1">نوع سفر</label>
                      <select
                        value={flightType}
                        onChange={(e) => setFlightType(e.target.value)}
                        className="w-full bg-slate-900 border border-white/10 text-white rounded-lg px-3 py-2 text-xs focus:outline-none focus:border-amber-500 text-right font-black"
                      >
                        <option value="یک‌طرفه">یک‌طرفه (One-Way)</option>
                        <option value="رفت و برگشت">رفت و برگشت (Round-Trip)</option>
                      </select>
                    </div>
                  </div>
                </div>
              )}

              {/* International Credit top-up details */}
              {(serviceType.includes("کریدت") || serviceType.includes("شارژ")) && (
                <div className="bg-slate-950 border border-white/5 p-4 rounded-2xl space-y-3 animate-fade-in text-slate-350">
                  <div className="flex items-center gap-1.5 text-amber-400 font-extrabold text-xs">
                    <PhoneCall size={15} />
                    <span>جزئیات سرویس کریدت بین‌المللی</span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <div>
                      <label className="block text-[10px] font-black text-slate-400 mb-1">کشور زنگ‌گیرنده</label>
                      <select
                        value={creditCountry}
                        onChange={(e) => setCreditCountry(e.target.value)}
                        className="w-full bg-slate-900 border border-white/10 text-white rounded-lg px-3 py-1.5 text-xs focus:outline-none focus:border-amber-505 text-right font-black"
                      >
                        <option value="افغانستان">افغانستان</option>
                        <option value="ایران">ایران</option>
                        <option value="ترکیه">ترکیه</option>
                        <option value="تاجیکستان">تاجیکستان</option>
                        <option value="پاکستان">پاکستان</option>
                        <option value="ازبکستان">ازبکستان</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-[10px] font-black text-slate-400 mb-1">مبلغ / اپراتور انتخابی</label>
                      <input
                        type="text"
                        value={creditAmount}
                        onChange={(e) => setCreditAmount(e.target.value)}
                        placeholder="مانند: روشن ۵۰۰ افغانی"
                        className="w-full bg-slate-900 border border-white/10 text-white rounded-lg px-3 py-2 text-xs focus:outline-none focus:border-amber-505 text-right font-semibold"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-black text-slate-400 mb-1">شماره تلفن شارژشونده</label>
                      <input
                        type="text"
                        value={creditPhone}
                        onChange={(e) => setCreditPhone(e.target.value)}
                        placeholder="مانند: 0799123456"
                        className="w-full bg-slate-900 border border-white/10 text-white rounded-lg px-3 py-2 text-xs focus:outline-none focus:border-amber-505 text-right font-sans font-semibold"
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* Scholarships details */}
              {(serviceType.includes("بورسیه") || serviceType.includes("تحصیل") || serviceType.includes("دانشگاه")) && (
                <div className="bg-slate-950 border border-white/5 p-4 rounded-2xl space-y-3 animate-fade-in text-slate-350">
                  <div className="flex items-center gap-1.5 text-amber-400 font-extrabold text-xs">
                    <GraduationCap size={15} />
                    <span>جزئیات پذیرش دانشگاه و بورسیه‌ها</span>
                  </div>
                  <div>
                    <label className="block text-[10px] font-black text-slate-400 mb-1">مقطع مورد نظر برای تحصیل</label>
                    <select
                      value={scholarshipLevel}
                      onChange={(e) => setScholarshipLevel(e.target.value)}
                      className="w-full bg-slate-900 border border-white/10 text-white rounded-lg px-3 py-2 text-xs focus:outline-none focus:border-amber-505 text-right font-black"
                    >
                      <option value="لیسانس">لیسانس (Bachelor)</option>
                      <option value="ماستری">ماستری (Master)</option>
                      <option value="دکترا">دکترا (Ph.D.)</option>
                      <option value="کورس زبان">آموزش زبان (کومر/تومر)</option>
                    </select>
                  </div>
                </div>
              )}

              <div>
                <label className="block text-xs font-black text-slate-400 mb-1.5">توضیحات تکمیلی یا درخواست خاص (اختیاری)</label>
                <textarea
                  rows={2}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="اگر جزئیات دیگری (مانند پاسپورت همراهان، نوع ترانسفر یا هتل) نیاز است در این قسمت بنویسید..."
                  className="w-full bg-slate-950/60 border border-white/10 text-white rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-amber-500 text-right font-medium"
                />
              </div>

              <div className="pt-4 border-t border-white/5 flex gap-3">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="flex-1 bg-amber-500 hover:bg-amber-400 disabled:bg-amber-450 text-slate-950 font-black rounded-full py-3 text-center shadow-lg shadow-amber-500/20 active:translate-y-0.5 cursor-pointer flex items-center justify-center gap-1.5"
                >
                  <Send size={15} />
                  <span>{isSubmitting ? "در حال ثبت اطلاعات..." : "تأیید و ثبت نهایی درخواست"}</span>
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  className="bg-slate-800 hover:bg-slate-700 hover:text-white text-slate-300 font-extrabold rounded-full py-3 px-6 cursor-pointer text-sm transition-colors"
                >
                  انصراف
                </button>
              </div>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}
