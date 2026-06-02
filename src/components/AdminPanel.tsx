import React, { useState } from "react";
import { 
  Lock, LayoutDashboard, Bell, Compass, FileText, Settings, LogOut, 
  Plus, Trash, Edit, Check, CheckCircle2, MessageSquare, Save, Eye, Globe 
} from "lucide-react";
import { Announcement, Tour, Service, UserRequest, ContactMessage, SiteSettings } from "../types";

interface AdminPanelProps {
  settings: SiteSettings;
  announcements: Announcement[];
  tours: Tour[];
  services: Service[];
  requests: UserRequest[];
  messages: ContactMessage[];
  
  onSaveSettings: (sett: SiteSettings) => Promise<boolean>;
  
  onAddAnnouncement: (ann: Omit<Announcement, 'id'>) => Promise<boolean>;
  onUpdateAnnouncement: (id: string, ann: Partial<Announcement>) => Promise<boolean>;
  onDeleteAnnouncement: (id: string) => Promise<boolean>;
  
  onAddTour: (tour: Omit<Tour, 'id'>) => Promise<boolean>;
  onUpdateTour: (id: string, tour: Partial<Tour>) => Promise<boolean>;
  onDeleteTour: (id: string) => Promise<boolean>;
  
  onAddService: (srv: Omit<Service, 'id'>) => Promise<boolean>;
  onUpdateService: (id: string, srv: Partial<Service>) => Promise<boolean>;
  onDeleteService: (id: string) => Promise<boolean>;
  
  onUpdateRequestStatus: (id: string, status: 'جدید' | 'تحت بررسی' | 'تکمیل شده') => Promise<boolean>;
  onDeleteRequest: (id: string) => Promise<boolean>;
  
  onDeleteMessage: (id: string) => Promise<boolean>;
  
  onLoginSuccess: (email: string) => void;
  isAdminLoggedIn: boolean;
}

export default function AdminPanel({
  settings,
  announcements,
  tours,
  services,
  requests,
  messages,
  onSaveSettings,
  onAddAnnouncement,
  onUpdateAnnouncement,
  onDeleteAnnouncement,
  onAddTour,
  onUpdateTour,
  onDeleteTour,
  onAddService,
  onUpdateService,
  onDeleteService,
  onUpdateRequestStatus,
  onDeleteRequest,
  onDeleteMessage,
  onLoginSuccess,
  isAdminLoggedIn
}: AdminPanelProps) {
  
  // Auth Form States
  const [emailInput, setEmailInput] = useState("");
  const [passwordInput, setPasswordInput] = useState("");
  const [authError, setAuthError] = useState("");
  const [isLoggingIn, setIsLoggingIn] = useState(false);

  // Nav tab active state within the admin dashboard
  const [activeTab, setActiveTab] = useState<'dashboard' | 'announcements' | 'tours' | 'services' | 'bookings' | 'settings'>('dashboard');

  // Form inputs for CRUD
  const [annTitle, setAnnTitle] = useState("");
  const [annSummary, setAnnSummary] = useState("");
  const [annContent, setAnnContent] = useState("");
  const [annImage, setAnnImage] = useState("/input_file_4.png");
  const [annDate, setAnnDate] = useState("");
  const [isEditingAnn, setIsEditingAnn] = useState<string | null>(null);

  // Form inputs for Tour
  const [tourDest, setTourDest] = useState("");
  const [tourPrice, setTourPrice] = useState("");
  const [tourDur, setTourDur] = useState("");
  const [tourImg, setTourImg] = useState("");
  const [tourDesc, setTourDesc] = useState("");
  const [isEditingTour, setIsEditingTour] = useState<string | null>(null);

  // Form inputs for Service
  const [srvTitle, setSrvTitle] = useState("");
  const [srvIcon, setSrvIcon] = useState("Compass");
  const [srvDesc, setSrvDesc] = useState("");
  const [srvDetailsRaw, setSrvDetailsRaw] = useState("");
  const [isEditingSrv, setIsEditingSrv] = useState<string | null>(null);

  // Form inputs for Settings
  const [settLogo, setSettLogo] = useState(settings.logo);
  const [settPhone, setSettPhone] = useState(settings.phone);
  const [settWa, setSettWa] = useState(settings.whatsapp);
  const [settEmail, setSettEmail] = useState(settings.email);
  const [settAddr, setSettAddr] = useState(settings.address);
  const [settWaGroup, setSettWaGroup] = useState(settings.whatsappGroupLink);
  const [settFl, setSettFl] = useState(settings.facebookLink);
  const [settTl, setSettTl] = useState(settings.telegramLink);
  const [settHero, setSettHero] = useState(settings.heroText);
  const [settingsStatus, setSettingsStatus] = useState("");

  const handleLoginSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!emailInput || !passwordInput) {
      setAuthError("لطفاً هم ایمیل و هم کلمه عبور را وارد نمایید.");
      return;
    }
    setIsLoggingIn(true);
    setAuthError("");

    try {
      const response = await fetch("/api/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: emailInput, password: passwordInput })
      });
      const data = await response.json();
      if (data.success) {
        onLoginSuccess(emailInput);
      } else {
        setAuthError(data.message || "اطلاعات نادرست است.");
      }
    } catch (e) {
      setAuthError("پیوند سرور قطع شده است. دوباره امتحان کنید.");
    } finally {
      setIsLoggingIn(false);
    }
  };

  const handleSaveSettingsSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSettingsStatus("saving");
    const success = await onSaveSettings({
      logo: settLogo,
      phone: settPhone,
      whatsapp: settWa,
      email: settEmail,
      address: settAddr,
      whatsappGroupLink: settWaGroup,
      facebookLink: settFl,
      telegramLink: settTl,
      heroText: settHero
    });
    if (success) {
      setSettingsStatus("success");
      setTimeout(() => setSettingsStatus(""), 3000);
    } else {
      setSettingsStatus("error");
    }
  };

  // Add/Update Announcement
  const handleAnnSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!annTitle || !annContent) return;

    if (isEditingAnn) {
      const success = await onUpdateAnnouncement(isEditingAnn, {
        title: annTitle,
        summary: annSummary,
        content: annContent,
        image: annImage,
        date: annDate || new Date().toLocaleDateString('fa-IR')
      });
      if (success) {
        setIsEditingAnn(null);
        setAnnTitle("");
        setAnnSummary("");
        setAnnContent("");
        setAnnImage("/input_file_4.png");
        setAnnDate("");
      }
    } else {
      const success = await onAddAnnouncement({
        title: annTitle,
        summary: annSummary,
        content: annContent,
        image: annImage,
        date: annDate || new Date().toLocaleDateString('fa-IR')
      });
      if (success) {
        setAnnTitle("");
        setAnnSummary("");
        setAnnContent("");
        setAnnImage("/input_file_4.png");
        setAnnDate("");
      }
    }
  };

  const handleAnnEditInit = (ann: Announcement) => {
    setIsEditingAnn(ann.id);
    setAnnTitle(ann.title);
    setAnnSummary(ann.summary);
    setAnnContent(ann.content);
    setAnnImage(ann.image);
    setAnnDate(ann.date);
  };

  // Add/Update Tour
  const handleTourSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!tourDest || !tourPrice) return;

    if (isEditingTour) {
      const success = await onUpdateTour(isEditingTour, {
        destination: tourDest,
        price: tourPrice,
        duration: tourDur,
        image: tourImg || "https://images.unsplash.com/photo-1524231757912-21f4fe3a7200?w=600&auto=format&fit=crop",
        description: tourDesc
      });
      if (success) {
        setIsEditingTour(null);
        setTourDest("");
        setTourPrice("");
        setTourDur("");
        setTourImg("");
        setTourDesc("");
      }
    } else {
      const success = await onAddTour({
        destination: tourDest,
        price: tourPrice,
        duration: tourDur,
        image: tourImg || "https://images.unsplash.com/photo-1524231757912-21f4fe3a7200?w=600&auto=format&fit=crop",
        description: tourDesc
      });
      if (success) {
        setTourDest("");
        setTourPrice("");
        setTourDur("");
        setTourImg("");
        setTourDesc("");
      }
    }
  };

  const handleTourEditInit = (tour: Tour) => {
    setIsEditingTour(tour.id);
    setTourDest(tour.destination);
    setTourPrice(tour.price);
    setTourDur(tour.duration);
    setTourImg(tour.image);
    setTourDesc(tour.description);
  };

  // Add/Update Service
  const handleSrvSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!srvTitle || !srvDesc) return;

    // Parse comma or newline separated details list
    const detailsArray = srvDetailsRaw
      .split(/[\n,]+/)
      .map((d) => d.trim())
      .filter((d) => d.length > 0);

    if (isEditingSrv) {
      const success = await onUpdateService(isEditingSrv, {
        title: srvTitle,
        icon: srvIcon || "Compass",
        description: srvDesc,
        details: detailsArray
      });
      if (success) {
        setIsEditingSrv(null);
        setSrvTitle("");
        setSrvIcon("Compass");
        setSrvDesc("");
        setSrvDetailsRaw("");
      }
    } else {
      const success = await onAddService({
        title: srvTitle,
        icon: srvIcon || "Compass",
        description: srvDesc,
        details: detailsArray
      });
      if (success) {
        setSrvTitle("");
        setSrvIcon("Compass");
        setSrvDesc("");
        setSrvDetailsRaw("");
      }
    }
  };

  const handleSrvEditInit = (srv: Service) => {
    setIsEditingSrv(srv.id);
    setSrvTitle(srv.title);
    setSrvIcon(srv.icon);
    setSrvDesc(srv.description);
    setSrvDetailsRaw(srv.details ? srv.details.join("\n") : "");
  };

  // If Admin is NOT logged in, show elegant login card
  if (!isAdminLoggedIn) {
    return (
      <div id="admin" className="py-20 bg-slate-950 flex items-center justify-center p-4 scroll-mt-20">
        <div className="bg-slate-900 rounded-3xl p-8 sm:p-10 shadow-2xl border border-white/10 max-w-md w-full text-right shrink-0">
          <div className="text-center mb-8">
            <div className="h-16 w-16 bg-amber-500/10 text-amber-400 rounded-2xl flex items-center justify-center mx-auto mb-4 border border-amber-500/20">
              <Lock size={32} />
            </div>
            <h2 className="text-2xl font-black text-white">ورود به پنل مدیریت رویای سفر</h2>
            <p className="text-slate-400 text-xs font-semibold mt-1">ویرایش دیتابیس، اطلاعیه‌ها، تورها و بوکینگ تفنگ</p>
          </div>

          <form onSubmit={handleLoginSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-black text-slate-400 mb-1.5">نشانی ایمیل مدیر</label>
              <input
                type="email"
                required
                value={emailInput}
                onChange={(e) => setEmailInput(e.target.value)}
                placeholder="royayesafar2024@gmail.com"
                className="w-full bg-slate-950/60 border border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-amber-500 text-white text-right font-sans"
              />
            </div>
            <div>
              <label className="block text-xs font-black text-slate-400 mb-1.5 font-semibold">کد عبور مدیر</label>
              <input
                type="password"
                required
                value={passwordInput}
                onChange={(e) => setPasswordInput(e.target.value)}
                placeholder="********"
                className="w-full bg-slate-950/60 border border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-amber-500 text-white text-right font-sans"
              />
            </div>

            {authError && (
              <div className="bg-red-950/40 text-red-400 p-3.5 rounded-xl border border-red-500/20 text-xs font-bold text-right leading-relaxed">
                ⚠️ {authError}
              </div>
            )}

            <button
              type="submit"
              disabled={isLoggingIn}
              className="w-full bg-amber-500 hover:bg-amber-400 text-slate-950 font-black rounded-full py-3.5 cursor-pointer shadow-lg shadow-amber-500/20 flex items-center justify-center gap-2"
            >
              <Lock size={16} />
              <span>{isLoggingIn ? "در حال احراز هویت..." : "ورود امن به پنل اطلاعات"}</span>
            </button>
          </form>

          <p className="text-[10px] text-slate-500 text-center font-semibold mt-6 leading-relaxed">
            مشتری یا همکار گرامی هستید؟ این پنل مخصوص مدیریت سازمان است. لطفاً به بخش تماس مراجعه نمایید.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div id="admin" className="py-12 bg-slate-950 text-white scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Banner with controls */}
        <div className="bg-slate-900 border border-white/5 rounded-2xl p-6 mb-8 flex flex-col md:flex-row items-center justify-between gap-4 shadow-2xl text-right">
          <div>
            <h2 className="text-xl font-bold text-white flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-500 animate-pulse" />
              پنل مدیریت و سازماندهی محتوای رویای سفر
            </h2>
            <p className="text-xs text-slate-400 font-bold mt-1">خوش آمدید. اکنون دسترسی کامل به پایگاه اطلاعاتی دارید.</p>
          </div>
          <p className="text-xs bg-amber-500/10 text-amber-400 px-3.5 py-2 rounded-full font-bold border border-amber-500/20">
            ایمیل ورودی: faridoonkarimi2024@gmail.com
          </p>
        </div>

        {/* Dashboard grid layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start text-white">
          
          {/* Internal Dashboard Tabs Navigation (Right column) */}
          <div className="lg:col-span-3 bg-slate-900 border border-white/5 rounded-2xl p-4 shadow-2xl space-y-1.5 text-right">
            <h3 className="text-[10px] font-black text-slate-500 px-3 uppercase mb-2">منوی ناوبری پنل</h3>
            
            <button
              onClick={() => setActiveTab('dashboard')}
              className={`w-full flex items-center gap-3 px-3.5 py-3 rounded-lg text-xs font-black cursor-pointer transition-all duration-200 ${
                activeTab === 'dashboard'
                  ? "bg-amber-500 text-slate-950 shadow-lg shadow-amber-500/10"
                  : "text-slate-300 hover:bg-slate-800"
              }`}
            >
              <LayoutDashboard size={16} />
              <span>داشبورد نظارت</span>
            </button>

            <button
              onClick={() => setActiveTab('announcements')}
              className={`w-full flex items-center gap-3 px-3.5 py-3 rounded-lg text-xs font-black cursor-pointer transition-all duration-200 ${
                activeTab === 'announcements'
                  ? "bg-amber-500 text-slate-950 shadow-lg shadow-amber-500/10"
                  : "text-slate-300 hover:bg-slate-800"
              }`}
            >
              <Bell size={16} />
              <span>مدیریت اطلاعیه‌ها ({announcements.length})</span>
            </button>

            <button
              onClick={() => setActiveTab('tours')}
              className={`w-full flex items-center gap-3 px-3.5 py-3 rounded-lg text-xs font-black cursor-pointer transition-all duration-200 ${
                activeTab === 'tours'
                  ? "bg-amber-500 text-slate-950 shadow-lg shadow-amber-500/10"
                  : "text-slate-300 hover:bg-slate-800"
              }`}
            >
              <Compass size={16} />
              <span>مدیریت تورها ({tours.length})</span>
            </button>

            <button
              onClick={() => setActiveTab('services')}
              className={`w-full flex items-center gap-3 px-3.5 py-3 rounded-lg text-xs font-black cursor-pointer transition-all duration-200 ${
                activeTab === 'services'
                  ? "bg-amber-500 text-slate-950 shadow-lg shadow-amber-500/10"
                  : "text-slate-300 hover:bg-slate-800"
              }`}
            >
              <FileText size={16} />
              <span>مدیریت خدمات ارائه‌شده ({services.length})</span>
            </button>

            <button
              onClick={() => setActiveTab('bookings')}
              className={`w-full flex items-center gap-3 px-3.5 py-3 rounded-lg text-xs font-black cursor-pointer transition-all duration-200 ${
                activeTab === 'bookings'
                  ? "bg-amber-500 text-slate-950 shadow-lg shadow-amber-500/10 animate-pulse"
                  : "text-slate-300 hover:bg-slate-800"
              }`}
            >
              <FileText size={16} />
              <span>درخواست‌ها و بوکینگ ({requests.length})</span>
            </button>

            <button
              onClick={() => setActiveTab('settings')}
              className={`w-full flex items-center gap-3 px-3.5 py-3 rounded-lg text-xs font-black cursor-pointer transition-all duration-200 ${
                activeTab === 'settings'
                  ? "bg-amber-500 text-slate-950 shadow-lg shadow-amber-500/10"
                  : "text-slate-300 hover:bg-slate-800"
              }`}
            >
              <Settings size={16} />
              <span>تنظیمات عمومی وب‌سایت</span>
            </button>
          </div>

          {/* Tab content rendering (Left columns) */}
          <div className="lg:col-span-9 bg-slate-900 border border-white/5 rounded-2xl p-6 min-h-[500px] shadow-2xl text-right">
            
            {/* 1. DASHBOARD OVERVIEW */}
            {activeTab === 'dashboard' && (
              <div className="space-y-8 animate-fade-in">
                <div>
                  <h3 className="text-lg font-black text-neutral-900">داشبورد نظارت کلی</h3>
                  <p className="text-gray-400 text-xs font-semibold">سیگنال‌ها و درخواست‌های آنلاین ثبت شده زنده</p>
                </div>

                {/* Counter boxes */}
                <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
                  <div className="bg-amber-50 border border-amber-100 rounded-xl p-5">
                    <span className="text-[10px] font-black text-amber-800 uppercase block">تعداد پیام‌ها</span>
                    <span className="text-3xl font-black text-amber-600 block mt-1.5">{messages.length}</span>
                  </div>
                  <div className="bg-emerald-50 border border-emerald-100 rounded-xl p-5">
                    <span className="text-[10px] font-black text-emerald-800 uppercase block">بوکینگ مشتریان</span>
                    <span className="text-3xl font-black text-emerald-600 block mt-1.5">{requests.length}</span>
                  </div>
                  <div className="bg-blue-50 border border-blue-100 rounded-xl p-5">
                    <span className="text-[10px] font-black text-blue-800 uppercase block">کل اطلاعیه‌ها</span>
                    <span className="text-3xl font-black text-blue-600 block mt-1.5">{announcements.length}</span>
                  </div>
                  <div className="bg-neutral-50 border border-gray-150 rounded-xl p-5">
                    <span className="text-[10px] font-black text-gray-500 uppercase block">مدت سفر توریستی</span>
                    <span className="text-3xl font-black text-gray-800 block mt-1.5">{tours.length}</span>
                  </div>
                </div>

                {/* Recent Messages View */}
                <div>
                  <h4 className="text-sm font-black text-gray-600 uppercase mb-4">آخرین پیام‌های دریافتی از تماس با ما ({messages.length})</h4>
                  {messages.length === 0 ? (
                    <div className="bg-gray-50 rounded-xl py-8 text-center text-gray-500 text-xs font-semibold border border-dashed border-gray-200">
                      هیچ پیامی ثبت نگردیده است.
                    </div>
                  ) : (
                    <div className="space-y-3.5">
                      {messages.map((m) => (
                        <div key={m.id} className="bg-neutral-50 p-4 rounded-xl border border-gray-150 flex justify-between items-start gap-4">
                          <div className="space-y-1.5 text-right w-full">
                            <div className="flex items-center gap-2 justify-between">
                              <span className="text-xs font-black text-neutral-900 bg-amber-100 text-amber-800 px-2.5 py-0.5 rounded-full">{m.name}</span>
                              <span className="text-[10px] text-gray-400 font-sans">{m.createdAt}</span>
                            </div>
                            <h5 className="text-xs font-extrabold text-neutral-800">موضوع: {m.subject}</h5>
                            <p className="text-gray-700 text-xs bg-white p-3 rounded-lg border border-gray-150/70">{m.message}</p>
                            <div className="flex gap-4 text-[10px] font-sans text-gray-400">
                              <span>📞 {m.phone}</span>
                              {m.email && <span>📧 {m.email}</span>}
                            </div>
                          </div>
                          <button
                            onClick={() => onDeleteMessage(m.id)}
                            className="bg-red-50 hover:bg-red-100 text-red-600 p-2.5 rounded-lg shrink-0 cursor-pointer"
                            title="حذف پیام"
                          >
                            <Trash size={14} />
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* 2. ANNOUNCEMENTS CRUD */}
            {activeTab === 'announcements' && (
              <div className="space-y-8 animate-fade-in">
                <div>
                  <h3 className="text-lg font-black text-neutral-900">مدیریت و نشر اطلاعیه‌ها ({announcements.length})</h3>
                  <p className="text-gray-400 text-xs font-semibold">افزودن و ویرایش ۳ کارت هیرو و فلایرها</p>
                </div>

                {/* Form to Create/Edit */}
                <form onSubmit={handleAnnSave} className="bg-neutral-50 p-4 border border-gray-150 rounded-xl space-y-4">
                  <h4 className="text-xs font-black text-gray-500 uppercase">{isEditingAnn ? "ویرایش اطلاعیه قدیمی" : "ایجاد اطلاعیه پروازی یا ویزه جدید"}</h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[11px] font-bold text-gray-500 mb-1">عنوان اطلاعیه</label>
                      <input
                        type="text"
                        required
                        value={annTitle}
                        onChange={(e) => setAnnTitle(e.target.value)}
                        placeholder="مانند: ویزای کاری ایران صادر شد"
                        className="w-full bg-white border border-gray-200 rounded-lg px-3 py-2 text-xs focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-bold text-gray-500 mb-1">تاریخ نشر</label>
                      <input
                        type="text"
                        required
                        value={annDate}
                        onChange={(e) => setAnnDate(e.target.value)}
                        placeholder="مانند: ۱۴۰۵/۰۳/۱۲"
                        className="w-full bg-white border border-gray-200 rounded-lg px-3 py-2 text-xs focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold text-gray-500 mb-1">تصویر مرتبط (آدرس مستقیم یا نام محلی)</label>
                    <input
                      type="text"
                      required
                      value={annImage}
                      onChange={(e) => setAnnImage(e.target.value)}
                      placeholder="/input_file_0.png یا لینک اینترنتی"
                      className="w-full bg-white border border-gray-200 rounded-lg px-3 py-2 text-xs focus:outline-none font-sans"
                    />
                    <p className="text-[10px] text-gray-400 mt-1 font-semibold">مدیر گرامی، می‌توانید از موارد مقابل استفاده کنید: /input_file_0.png (ویرا کاری)، /input_file_3.png (معراج)، /input_file_2.png (ساها)، /input_file_4.png (زیارتی عمره)</p>
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold text-gray-500 mb-1">خلاصه پیش‌نمایش (نمایش روی کارت)</label>
                    <input
                      type="text"
                      required
                      value={annSummary}
                      onChange={(e) => setAnnSummary(e.target.value)}
                      placeholder="متن کوتاه حداکثر دو خط..."
                      className="w-full bg-white border border-gray-200 rounded-lg px-3 py-2 text-xs focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold text-gray-500 mb-1">متن کامل جزئیات مقاله</label>
                    <textarea
                      rows={5}
                      required
                      value={annContent}
                      onChange={(e) => setAnnContent(e.target.value)}
                      placeholder="کل قوانین، شرح، ایرلاین، نحوه ثبت‌نام..."
                      className="w-full bg-white border border-gray-200 rounded-lg p-3 text-xs focus:outline-none leading-relaxed"
                    />
                  </div>

                  <div className="flex gap-2">
                    <button
                      type="submit"
                      className="bg-amber-500 hover:bg-amber-600 text-white font-extrabold px-6 py-2 rounded-lg text-xs cursor-pointer shadow flex items-center gap-1"
                    >
                      <Plus size={14} />
                      <span>{isEditingAnn ? "به‌روزرسانی اطلاعیه" : "انتشار در خروجی اصلی"}</span>
                    </button>
                    {isEditingAnn && (
                      <button
                        type="button"
                        onClick={() => {
                          setIsEditingAnn(null);
                          setAnnTitle("");
                          setAnnSummary("");
                          setAnnContent("");
                          setAnnImage("/input_file_4.png");
                          setAnnDate("");
                        }}
                        className="bg-gray-200 text-gray-700 px-4 py-2 rounded-lg text-xs"
                      >
                        انصراف
                      </button>
                    )}
                  </div>
                </form>

                {/* List Table of Announcements */}
                <div className="border border-gray-150 rounded-xl overflow-hidden text-xs">
                  <div className="bg-gray-50 px-4 py-3 border-b border-gray-150 font-black grid grid-cols-12 gap-2 text-gray-600">
                    <div className="col-span-2">تاریخ</div>
                    <div className="col-span-6">عنوان خبر</div>
                    <div className="col-span-2">تصویر</div>
                    <div className="col-span-2 text-center">عملیات</div>
                  </div>
                  <div className="divide-y divide-gray-150">
                    {announcements.map((ann) => (
                      <div key={ann.id} className="px-4 py-3.5 grid grid-cols-12 gap-2 hover:bg-slate-50/50 items-center">
                        <div className="col-span-2 text-gray-400 font-sans">{ann.date}</div>
                        <div className="col-span-6 font-extrabold text-neutral-900">{ann.title}</div>
                        <div className="col-span-2 truncate font-sans text-gray-400">{ann.image}</div>
                        <div className="col-span-2 flex justify-center gap-2">
                          <button
                            onClick={() => handleAnnEditInit(ann)}
                            className="bg-gray-100 hover:bg-amber-500 hover:text-white p-2 rounded text-gray-500 transition-colors cursor-pointer"
                          >
                            <Edit size={12} />
                          </button>
                          <button
                            onClick={() => onDeleteAnnouncement(ann.id)}
                            className="bg-gray-100 hover:bg-red-500 hover:text-white p-2 rounded text-gray-500 transition-colors cursor-pointer"
                          >
                            <Trash size={12} />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

              </div>
            )}

            {/* 3. TOURS CRUD */}
            {activeTab === 'tours' && (
              <div className="space-y-8 animate-fade-in">
                <div>
                  <h3 className="text-lg font-black text-neutral-900">مدیریت تورهای توریستی ({tours.length})</h3>
                  <p className="text-gray-400 text-xs font-semibold">افزودن و تغییر پکیج‌های گردشگری به ترکیه، دبی، تاجیکستان و هند</p>
                </div>

                {/* Form to Create/Edit */}
                <form onSubmit={handleTourSave} className="bg-neutral-50 p-4 border border-gray-150 rounded-xl space-y-4">
                  <h4 className="text-xs font-black text-gray-500 uppercase">{isEditingTour ? "ویرایش تور قدیمی" : "ایجاد پکیج توریستی جدید"}</h4>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-[11px] font-bold text-gray-500 mb-1">مقصد سفر (کشور یا شهر)</label>
                      <input
                        type="text"
                        required
                        value={tourDest}
                        onChange={(e) => setTourDest(e.target.value)}
                        placeholder="مانند: امارات (دبی)"
                        className="w-full bg-white border border-gray-200 rounded-lg px-3 py-2 text-xs focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-bold text-gray-500 mb-1">قیمت تور (با دلار یا افغانی)</label>
                      <input
                        type="text"
                        required
                        value={tourPrice}
                        onChange={(e) => setTourPrice(e.target.value)}
                        placeholder="۶۵۰$"
                        className="w-full bg-white border border-gray-200 rounded-lg px-3 py-2 text-xs focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-bold text-gray-500 mb-1">مدت اقامت تور</label>
                      <input
                        type="text"
                        required
                        value={tourDur}
                        onChange={(e) => setTourDur(e.target.value)}
                        placeholder="مانند: ۷ روز و ۶ شب"
                        className="w-full bg-white border border-gray-200 rounded-lg px-3 py-2 text-xs focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold text-gray-500 mb-1">آدرس عکس هتل یا مناظر مقصد (لینک اینترنتی)</label>
                    <input
                      type="text"
                      value={tourImg}
                      onChange={(e) => setTourImg(e.target.value)}
                      placeholder="آدرس مستند عکس..."
                      className="w-full bg-white border border-gray-200 rounded-lg px-3 py-2 text-xs focus:outline-none font-sans"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold text-gray-500 mb-1">شرح کامل پکیج (خدمات هتل، پرواز، لیدر)</label>
                    <textarea
                      rows={3}
                      required
                      value={tourDesc}
                      onChange={(e) => setTourDesc(e.target.value)}
                      placeholder="متن کامل خدمات را در این قسمت ثبت کنید..."
                      className="w-full bg-white border border-gray-200 rounded-lg p-3 text-xs focus:outline-none leading-relaxed"
                    />
                  </div>

                  <div className="flex gap-2">
                    <button
                      type="submit"
                      className="bg-amber-500 hover:bg-amber-600 text-white font-extrabold px-6 py-2 rounded-lg text-xs cursor-pointer shadow flex items-center gap-1"
                    >
                      <Plus size={14} />
                      <span>{isEditingTour ? "ثبت اطلاعات به‌روز تور" : "انتشار پکیج جدید سیاهتی"}</span>
                    </button>
                    {isEditingTour && (
                      <button
                        type="button"
                        onClick={() => {
                          setIsEditingTour(null);
                          setTourDest("");
                          setTourPrice("");
                          setTourDur("");
                          setTourImg("");
                          setTourDesc("");
                        }}
                        className="bg-gray-200 text-gray-700 px-4 py-2 rounded-lg text-xs"
                      >
                        انصراف
                      </button>
                    )}
                  </div>
                </form>

                {/* Grid List of Tours */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                  {tours.map((t) => (
                    <div key={t.id} className="border border-gray-150 p-4 rounded-xl hover:bg-slate-50/50 flex flex-col justify-between items-stretch">
                      <div>
                        <div className="flex justify-between items-center bg-gray-50 p-2 rounded mb-2 font-black">
                          <span className="text-neutral-900">{t.destination}</span>
                          <span className="text-amber-600 font-sans">{t.price}</span>
                        </div>
                        <p className="text-gray-400 font-bold mb-1">مدت زمان: {t.duration}</p>
                        <p className="text-gray-600 line-clamp-2 leading-relaxed">{t.description}</p>
                      </div>
                      <div className="flex justify-end gap-2 pt-3 mt-3 border-t border-gray-100">
                        <button
                          onClick={() => handleTourEditInit(t)}
                          className="flex items-center gap-1 bg-amber-50 text-amber-700 hover:bg-amber-550 hover:bg-amber-500 hover:text-white px-3 py-1.5 rounded transition-colors cursor-pointer"
                        >
                          <Edit size={10} /> ویرایش
                        </button>
                        <button
                          onClick={() => onDeleteTour(t.id)}
                          className="flex items-center gap-1 bg-red-50 text-red-700 hover:bg-red-500 hover:text-white px-3 py-1.5 rounded transition-colors cursor-pointer"
                        >
                          <Trash size={10} /> حذف
                        </button>
                      </div>
                    </div>
                  ))}
                </div>

              </div>
            )}

            {/* 4. USER REQUESTS/BOOKINGS */}
            {activeTab === 'bookings' && (
              <div className="space-y-8 animate-fade-in">
                <div>
                  <h3 className="text-lg font-black text-neutral-900 animate-pulse">درخواست‌های ثبت شده بوک تکت‌ها و ویزه ({requests.length})</h3>
                  <p className="text-gray-400 text-xs font-semibold">درخواست‌های ارسالی مشتریان به صورت مستقیم برای پیگیری</p>
                </div>

                {requests.length === 0 ? (
                  <div className="bg-gray-50 border border-dashed border-gray-200 rounded-3xl py-16 text-center text-gray-500 text-sm font-semibold">
                    هیچ درخواست بوکینگی از طرف زائرین یا مسافرین گرامی ثبت نشده است.
                  </div>
                ) : (
                  <div className="space-y-4">
                    {requests.map((r) => (
                      <div key={r.id} className="border border-gray-150 rounded-2xl overflow-hidden shadow-sm">
                        
                        {/* Header card info */}
                        <div className="bg-gray-50 px-4 py-3.5 border-b border-gray-150 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 text-xs">
                          <div>
                            <span className="font-extrabold text-neutral-950 text-sm pl-2">{r.name}</span>
                            <span className="text-amber-600 bg-amber-50/80 px-2.5 py-1 rounded border border-amber-100 font-extrabold text-[10px]">
                              {r.serviceType}
                            </span>
                          </div>
                          <div className="flex items-center gap-3">
                            <span className="text-[10px] text-gray-400 font-sans">{r.createdAt}</span>
                            <span className={`px-2 py-0.5 rounded font-black text-[10px] ${
                              r.status === 'تکمیل شده' ? "bg-emerald-50 text-emerald-700 border border-emerald-100" :
                              r.status === 'تحت بررسی' ? "bg-blue-50 text-blue-700 border border-blue-100" :
                              "bg-amber-50 text-amber-700 border border-amber-100"
                            }`}>
                              {r.status}
                            </span>
                          </div>
                        </div>

                        {/* Description content */}
                        <div className="p-4 bg-white text-xs text-gray-800 space-y-3">
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <div className="space-y-1">
                              <p className="text-[10px] text-gray-400 font-bold">شماره تماس / واتساپ مسافر</p>
                              <p className="font-sans font-black text-neutral-950 select-all">{r.phone}</p>
                            </div>
                            <div className="space-y-1">
                              <p className="text-[10px] text-gray-400 font-bold">پست الکترونیکی</p>
                              <p className="font-sans font-bold text-gray-700">{r.email || "(فاقد ایمیل آدرس)"}</p>
                            </div>
                          </div>

                          {/* Specific Dynamic Fields rendering */}
                          {r.details && Object.keys(r.details).length > 0 && (
                            <div className="bg-gray-50 p-3.5 rounded-xl border border-gray-150 space-y-2">
                              <p className="text-[10px] font-black text-amber-600">موارد تفصیلی درخواست بر اساس نوع خدمت:</p>
                              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 font-semibold text-gray-800 text-[11px]">
                                {r.details.origin && (
                                  <div><span className="text-gray-400">مبداء پروازی:</span> {r.details.origin}</div>
                                )}
                                {r.details.destination && (
                                  <div><span className="text-gray-400">مقصد پروازی:</span> {r.details.destination}</div>
                                )}
                                {r.details.travelDate && (
                                  <div><span className="text-gray-400">تاریخ پرواز:</span> {r.details.travelDate}</div>
                                )}
                                {r.details.flightType && (
                                  <div><span className="text-gray-400">مدت مسیر:</span> {r.details.flightType}</div>
                                )}
                                {r.details.creditCountry && (
                                  <div><span className="text-gray-400">کشور کریدت:</span> {r.details.creditCountry}</div>
                                )}
                                {r.details.creditAmount && (
                                  <div><span className="text-gray-400">مقدار شارژ:</span> {r.details.creditAmount}</div>
                                )}
                                {r.details.creditPhone && (
                                  <div><span className="text-gray-400">شماره شارژشونده:</span> <span className="font-sans">{r.details.creditPhone}</span></div>
                                )}
                                {r.details.scholarshipLevel && (
                                  <div><span className="text-gray-400">مقطع تحصیل:</span> {r.details.scholarshipLevel}</div>
                                )}
                              </div>
                            </div>
                          )}

                          {r.details?.notes && (
                            <div className="space-y-1 bg-amber-50/20 p-3 rounded-lg border border-amber-100/50">
                              <p className="text-[10px] font-bold text-gray-500">یادداشت اضافی متقاضی:</p>
                              <p className="text-neutral-900 font-bold leading-relaxed">{r.details.notes}</p>
                            </div>
                          )}
                        </div>

                        {/* Action buttons */}
                        <div className="bg-slate-50/50 px-4 py-3 border-t border-gray-150 flex justify-between items-center gap-2">
                          <div className="flex gap-2">
                            <button
                              onClick={() => onUpdateRequestStatus(r.id, "تحت بررسی")}
                              className="bg-white border border-gray-200 hover:bg-blue-50 hover:text-blue-700 text-gray-700 px-3 py-1.5 rounded-lg text-[10px] font-black cursor-pointer transition-colors"
                            >
                              بررسی
                            </button>
                            <button
                              onClick={() => onUpdateRequestStatus(r.id, "تکمیل شده")}
                              className="bg-white border border-gray-200 hover:bg-emerald-50 hover:text-emerald-700 text-gray-700 px-3 py-1.5 rounded-lg text-[10px] font-black cursor-pointer transition-colors"
                            >
                              تکمیل نهایی
                            </button>
                          </div>
                          
                          <button
                            onClick={() => onDeleteRequest(r.id)}
                            className="bg-red-50 hover:bg-red-100 text-red-650 text-red-600 px-3 py-1.5 rounded-lg text-[10px] font-bold cursor-pointer transition-colors flex items-center gap-1"
                          >
                            <Trash size={12} /> حذف درخواست
                          </button>
                        </div>

                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* SERVICES CONFIGURATION */}
            {activeTab === 'services' && (
              <div className="space-y-8 animate-fade-in text-right">
                <div>
                  <h3 className="text-lg font-black text-white">مدیریت و سازماندهی خدمات آژانس رویای سفر</h3>
                  <p className="text-slate-400 text-xs font-semibold mt-1">ویرایش، اضافه کردن یا حذف کردن خدمات شرکت</p>
                </div>

                {/* Service Form */}
                <div className="bg-slate-900 border border-white/5 rounded-2xl p-6 shadow-xl">
                  <h4 className="text-sm font-black text-amber-500 mb-4">
                    {isEditingSrv ? "ویرایش خدمت عمومی" : "اضافه کردن خدمت جدید"}
                  </h4>
                  <form onSubmit={handleSrvSave} className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-black text-slate-400 mb-1.5">عنوان خدمت فریدونی (مثلا: ویزه دبل دبی)</label>
                        <input
                          type="text"
                          required
                          placeholder="مثلا: پاسپورت و اسناد اداری"
                          value={srvTitle}
                          onChange={(e) => setSrvTitle(e.target.value)}
                          className="w-full bg-slate-950/80 border border-white/10 rounded-xl px-4 py-3 text-xs font-bold text-white focus:outline-none focus:border-amber-500 transition-colors"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-black text-slate-400 mb-1.5">نام آیکون خدمت (از Lucide React)</label>
                        <select
                          value={srvIcon}
                          onChange={(e) => setSrvIcon(e.target.value)}
                          className="w-full bg-slate-950/80 border border-white/10 rounded-xl px-4 py-3 text-xs font-bold text-white focus:outline-none focus:border-amber-500 transition-colors"
                        >
                          <option value="Compass">قطب‌نما (Compass)</option>
                          <option value="FileText">فایل اسناد (FileText)</option>
                          <option value="Bell">اطلاعیه و پرواز (Bell)</option>
                          <option value="Settings">تنظیمات (Settings)</option>
                          <option value="Lock">لاک امنیت (Lock)</option>
                          <option value="Phone">تماس تلیفونی (Phone)</option>
                          <option value="Globe">کره زمین (Globe)</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-black text-slate-400 mb-1.5">توضیح کوتاه خدمت (یک الی دو خط)</label>
                      <textarea
                        required
                        rows={2}
                        placeholder="توضیح مختصری که در کارت خدمات صفحه اصلی نشان داده خواهد شد..."
                        value={srvDesc}
                        onChange={(e) => setSrvDesc(e.target.value)}
                        className="w-full bg-slate-950/80 border border-white/10 rounded-xl px-4 py-3 text-xs font-bold text-white focus:outline-none focus:border-amber-500 transition-colors"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-black text-slate-400 mb-1.5">نکات تفصیلی و موارد پوشش (هر نکته در یک سطر جدید وارد شود)</label>
                      <textarea
                        rows={4}
                        placeholder="دریافت تاییدیه ویزا در ۷۲ ساعت کاری&#10;بدون پیش‌پرداخت اولیه برای ویزا&#10;تضمین صددرصد استرداد وجه در صورت ریجکت"
                        value={srvDetailsRaw}
                        onChange={(e) => setSrvDetailsRaw(e.target.value)}
                        className="w-full bg-slate-950/80 border border-white/10 rounded-xl px-4 py-3 text-xs font-mono text-white focus:outline-none focus:border-amber-500 transition-colors"
                      />
                    </div>

                    <div className="flex gap-2">
                      <button
                        type="submit"
                        className="bg-amber-500 hover:bg-amber-450 text-slate-950 font-black px-6 py-2.5 rounded-xl cursor-pointer transition-colors text-xs flex items-center gap-1.5"
                      >
                        <Save size={14} />
                        <span>{isEditingSrv ? "بروزرسانی تغییرات" : "ذخیره خدمت"}</span>
                      </button>
                      {isEditingSrv && (
                        <button
                          type="button"
                          onClick={() => {
                            setIsEditingSrv(null);
                            setSrvTitle("");
                            setSrvIcon("Compass");
                            setSrvDesc("");
                            setSrvDetailsRaw("");
                          }}
                          className="bg-white/10 hover:bg-white/15 text-white font-bold px-4 py-2.5 rounded-xl cursor-pointer transition-colors text-xs"
                        >
                          انصراف
                        </button>
                      )}
                    </div>
                  </form>
                </div>

                {/* Services List Table */}
                <div className="bg-slate-900 border border-white/5 rounded-2xl overflow-hidden shadow-xl">
                  <div className="p-4 border-b border-white/5 bg-slate-950/40">
                    <h4 className="text-xs font-black text-white">لیست تمامی خدمات فعال مکتوب شرکت</h4>
                  </div>
                  {services.length === 0 ? (
                    <div className="p-12 text-center text-slate-400 font-bold text-sm">هیچ خدمتی ثبت نشده است</div>
                  ) : (
                    <div className="divide-y divide-white/5">
                      {services.map((srv) => (
                        <div key={srv.id} className="p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                          <div className="space-y-1 sm:max-w-xl">
                            <div className="flex items-center gap-2">
                              <span className="text-amber-500 bg-amber-500/10 p-1 rounded-md text-[10px] font-sans"> آیکون: {srv.icon}</span>
                              <h5 className="text-sm font-black text-white">{srv.title}</h5>
                            </div>
                            <p className="text-xs text-slate-400 font-semibold">{srv.description}</p>
                            {srv.details && srv.details.length > 0 && (
                              <div className="flex flex-wrap gap-1.5 pt-1">
                                {srv.details.map((detail, dIdx) => (
                                  <span key={dIdx} className="bg-slate-950 text-slate-300 text-[10px] font-bold px-2 py-0.5 rounded border border-white/5">
                                    ★ {detail}
                                  </span>
                                ))}
                              </div>
                            )}
                          </div>

                          <div className="flex items-center gap-2 self-end sm:self-auto">
                            <button
                              onClick={() => handleSrvEditInit(srv)}
                              className="bg-white/5 hover:bg-white/10 border border-white/10 text-white px-3 py-1.5 rounded-lg text-[10px] font-black cursor-pointer transition-all flex items-center gap-1"
                            >
                              <Edit size={12} />
                              <span>تصحیح</span>
                            </button>
                            <button
                              onClick={() => onDeleteService(srv.id)}
                              className="bg-red-500/10 hover:bg-red-500/20 border border-red-500/20 text-red-400 px-3 py-1.5 rounded-lg text-[10px] font-black cursor-pointer transition-all flex items-center gap-1"
                            >
                              <Trash size={12} />
                              <span>حذف</span>
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* 5. SITE CONFIGURATION */}
            {activeTab === 'settings' && (
              <div className="space-y-8 animate-fade-in">
                <div>
                  <h3 className="text-lg font-black text-neutral-900">تنظیمات اصلی و اطلاعات تماس پایگاه رویای سفر</h3>
                  <p className="text-gray-400 text-xs font-semibold">ویرایش اطلاعات عمومی سایت، هدر، فوتر و واتساپ تفنگ شناور</p>
                </div>

                <form onSubmit={handleSaveSettingsSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-black text-gray-500 mb-1.5">آدرس تصویر لوگوی شرکت</label>
                      <input
                        type="text"
                        required
                        value={settLogo}
                        onChange={(e) => setSettLogo(e.target.value)}
                        placeholder="/input_file_5.png"
                        className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-black text-gray-500 mb-1.5">متن تبلیغاتی بالای سایت (شعارهیرو)</label>
                      <input
                        type="text"
                        required
                        value={settHero}
                        onChange={(e) => setSettHero(e.target.value)}
                        placeholder="رویای سفر، مهاجرت و تحصیل را با ما به واقعیت تبدیل کنید"
                        className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-xs font-black text-gray-500 mb-1.5 font-sans">شماره تماس دفتر (Phone)</label>
                      <input
                        type="text"
                        required
                        value={settPhone}
                        onChange={(e) => setSettPhone(e.target.value)}
                        className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3 py-3 text-sm focus:outline-none focus:border-amber-500 text-right font-sans"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-black text-gray-500 mb-1.5 font-sans font-semibold">واتساپ تفنگ (WhatsApp FLOAT)</label>
                      <input
                        type="text"
                        required
                        value={settWa}
                        onChange={(e) => setSettWa(e.target.value)}
                        className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3 py-3 text-sm focus:outline-none focus:border-amber-500 text-right font-sans"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-black text-gray-500 mb-1.5">ایمیل مکاتبات</label>
                      <input
                        type="email"
                        required
                        value={settEmail}
                        onChange={(e) => setSettEmail(e.target.value)}
                        className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3 py-3 text-sm focus:outline-none focus:border-amber-500 text-right font-sans"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-black text-gray-500 mb-1.5">موقعیت و آدرس فیزیکی شرکت</label>
                    <input
                      type="text"
                      required
                      value={settAddr}
                      onChange={(e) => setSettAddr(e.target.value)}
                      className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 font-sans text-xs">
                    <div>
                      <label className="block text-xs font-black text-gray-500 mb-1.5">لینک گروپ واتساپ</label>
                      <input
                        type="text"
                        value={settWaGroup}
                        onChange={(e) => setSettWaGroup(e.target.value)}
                        className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3.5 py-3 text-xs focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-black text-gray-500 mb-1.5">لینک فیسبوک</label>
                      <input
                        type="text"
                        value={settFl}
                        onChange={(e) => setSettFl(e.target.value)}
                        className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3.5 py-3 text-xs focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-black text-gray-500 mb-1.5">لینک کانال تلگرام</label>
                      <input
                        type="text"
                        value={settTl}
                        onChange={(e) => setSettTl(e.target.value)}
                        className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3.5 py-3 text-xs focus:outline-none"
                      />
                    </div>
                  </div>

                  {settingsStatus === "success" && (
                    <div className="bg-emerald-50 text-emerald-700 px-4 py-3 rounded-xl border border-emerald-100 text-xs font-bold flex items-center gap-2">
                      <CheckCircle2 size={16} />
                      تنظیمات عمومی وب‌سایت با موفقیت ذخیره گردید و فوراً در فرانت‌اَند قرار گرفت.
                    </div>
                  )}

                  {settingsStatus === "error" && (
                    <div className="bg-red-50 text-red-700 px-4 py-3 rounded-xl border border-red-150 text-xs font-bold">
                      متاسفانه خطایی در ذخیره‌سازی داده رخ داد. مطمئن شوید پیوند سرور برقرار باشد.
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={settingsStatus === "saving"}
                    className="w-full bg-amber-500 hover:bg-amber-600 disabled:bg-amber-400 text-white font-extrabold rounded-xl py-3.5 shadow flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <Save size={16} />
                    <span>{settingsStatus === "saving" ? "در حال ذخیره‌سازی..." : "ذخیره‌سازی و انتشار تغییرات"}</span>
                  </button>
                </form>
              </div>
            )}

          </div>

        </div>
      </div>
    </div>
  );
}
