/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import Header from "./components/Header.tsx";
import Hero from "./components/Hero.tsx";
import Services from "./components/Services.tsx";
import Announcements from "./components/Announcements.tsx";
import Tours from "./components/Tours.tsx";
import AboutContact from "./components/AboutContact.tsx";
import AdminPanel from "./components/AdminPanel.tsx";
import RequestModal from "./components/RequestModal.tsx";
import WhatsappButton from "./components/WhatsappButton.tsx";
import { Announcement, Tour, Service, UserRequest, ContactMessage, SiteSettings } from "./types";
import { Heart, Send, Globe, Phone, Mail, MapPin } from "lucide-react";

export default function App() {
  // Application Data States
  const [settings, setSettings] = useState<SiteSettings>({
    logo: "/input_file_5.png",
    phone: "0744198293",
    whatsapp: "0767408200",
    email: "royayesafar2024@gmail.com",
    address: "مزارشریف، جاده مسعود شهید، روبروی دروازه ورودی قنسولگری جمهوری اسلامی ایران، شرکت رویای سفر",
    whatsappGroupLink: "https://chat.whatsapp.com/GjN9S8Wc6D6En0IuKNoPL9",
    facebookLink: "https://facebook.com/royayesafar",
    telegramLink: "https://t.me/royayesafar",
    heroText: "رویای سفر، ویزه، تحصیل و مهاجرت را با ما به واقعیت تبدیل کنید"
  });

  const [announcements, setAnnouncements] = useState<Announcement[]>([]);
  const [tours, setTours] = useState<Tour[]>([]);
  const [services, setServices] = useState<Service[]>([]);
  const [requests, setRequests] = useState<UserRequest[]>([]);
  const [messages, setMessages] = useState<ContactMessage[]>([]);

  // Navigation states
  const [activeSection, setActiveSection] = useState("home");
  const [selectedAnnouncementId, setSelectedAnnouncementId] = useState<string | null>(null);

  // Authentication states
  const [isAdminLoggedIn, setIsAdminLoggedIn] = useState(false);

  // Modal State
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);
  const [bookingModalDefaultService, setBookingModalDefaultService] = useState("درخواست مشاوره رایگان");

  // Fetch all database presets on load and check URL query for secure separated admin panel access
  useEffect(() => {
    fetchSettings();
    preloadDatabase();
    
    const checkSecuredAdminRoute = () => {
      if (
        window.location.hash === "#admin" || 
        window.location.search.includes("admin=true") ||
        window.location.pathname === "/admin" ||
        window.location.pathname.endsWith("/admin")
      ) {
        setActiveSection("admin");
      }
    };
    checkSecuredAdminRoute();
    window.addEventListener("hashchange", checkSecuredAdminRoute);
    return () => window.removeEventListener("hashchange", checkSecuredAdminRoute);
  }, []);

  const fetchSettings = async () => {
    try {
      const res = await fetch("/api/settings");
      if (res.ok) {
        const data = await res.json();
        setSettings(data);
      }
    } catch (e) {
      console.error("Error setting configs:", e);
    }
  };

  const preloadDatabase = async () => {
    try {
      // Parallel fetches for announcements, tours and services
      const [annRes, tourRes, srvRes] = await Promise.all([
        fetch("/api/announcements"),
        fetch("/api/tours"),
        fetch("/api/services")
      ]);

      if (annRes.ok) setAnnouncements(await annRes.json());
      if (tourRes.ok) setTours(await tourRes.json());
      if (srvRes.ok) setServices(await srvRes.json());
    } catch (e) {
      console.error("Error fetching database:", e);
    }
  };

  // Preload admin tables if logged in (for requests and contact messages)
  const loadAdminTables = async () => {
    try {
      const [reqRes, msgRes] = await Promise.all([
        fetch("/api/requests"),
        fetch("/api/messages")
      ]);
      if (reqRes.ok) setRequests(await reqRes.json());
      if (msgRes.ok) setMessages(await msgRes.json());
    } catch (e) {
      console.error("Error preloading admin tables:", e);
    }
  };

  // Run admin preloader immediately when login flag changes
  useEffect(() => {
    if (isAdminLoggedIn) {
      loadAdminTables();
    }
  }, [isAdminLoggedIn]);

  // Auth logout triggers
  const handleAdminLogout = () => {
    setIsAdminLoggedIn(false);
    setActiveSection("home");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Global submits
  const handleSaveSettings = async (updatedSettings: SiteSettings) => {
    try {
      const res = await fetch("/api/settings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(updatedSettings)
      });
      if (res.ok) {
        const data = await res.json();
        setSettings(data.settings);
        return true;
      }
    } catch (e) {
      console.error("Error saving settings:", e);
    }
    return false;
  };

  // Messages submits
  const handleAddMessage = async (msg: Omit<ContactMessage, 'id' | 'createdAt'>) => {
    try {
      const res = await fetch("/api/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(msg)
      });
      if (res.ok) {
        const newMsg = await res.json();
        setMessages((prev) => [newMsg, ...prev]);
        return true;
      }
    } catch (e) {
      console.error("Error creating message:", e);
    }
    return false;
  };

  const handleDeleteMessage = async (id: string) => {
    try {
      const res = await fetch(`/api/messages/${id}`, { method: "DELETE" });
      if (res.ok) {
        setMessages((prev) => prev.filter((m) => m.id !== id));
        return true;
      }
    } catch (e) {
      console.error("Error deleting message:", e);
    }
    return false;
  };

  // Booking requests submits
  const handleAddRequest = async (reqData: {
    name: string;
    phone: string;
    email: string;
    serviceType: string;
    details: any;
  }) => {
    try {
      const res = await fetch("/api/requests", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(reqData)
      });
      if (res.ok) {
        const newReq = await res.json();
        setRequests((prev) => [newReq, ...prev]);
        return true;
      }
    } catch (e) {
      console.error("Error creating request:", e);
    }
    return false;
  };

  const handleUpdateRequestStatus = async (id: string, status: 'جدید' | 'تحت بررسی' | 'تکمیل شده') => {
    try {
      const res = await fetch(`/api/requests/${id}/status`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status })
      });
      if (res.ok) {
        const updated = await res.json();
        setRequests((prev) => prev.map((r) => (r.id === id ? updated : r)));
        return true;
      }
    } catch (e) {
      console.error("Error changing status:", e);
    }
    return false;
  };

  const handleDeleteRequest = async (id: string) => {
    try {
      const res = await fetch(`/api/requests/${id}`, { method: "DELETE" });
      if (res.ok) {
        setRequests((prev) => prev.filter((r) => r.id !== id));
        return true;
      }
    } catch (e) {
      console.error("Error deleting request:", e);
    }
    return false;
  };

  // Announcements CRUD Triggers
  const handleAddAnnouncement = async (ann: Omit<Announcement, 'id'>) => {
    try {
      const res = await fetch("/api/announcements", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(ann)
      });
      if (res.ok) {
        const newAnn = await res.json();
        setAnnouncements((prev) => [newAnn, ...prev]);
        return true;
      }
    } catch (e) {
      console.error("Error creating announcement:", e);
    }
    return false;
  };

  const handleUpdateAnnouncement = async (id: string, ann: Partial<Announcement>) => {
    try {
      const res = await fetch(`/api/announcements/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(ann)
      });
      if (res.ok) {
        const updated = await res.json();
        setAnnouncements((prev) => prev.map((a) => (a.id === id ? updated : a)));
        return true;
      }
    } catch (e) {
      console.error("Error updating announcement:", e);
    }
    return false;
  };

  const handleDeleteAnnouncement = async (id: string) => {
    try {
      const res = await fetch(`/api/announcements/${id}`, { method: "DELETE" });
      if (res.ok) {
        setAnnouncements((prev) => prev.filter((a) => a.id !== id));
        return true;
      }
    } catch (e) {
      console.error("Error deleting announcement:", e);
    }
    return false;
  };

  // Tours CRUD Triggers
  const handleAddTour = async (tour: Omit<Tour, 'id'>) => {
    try {
      const res = await fetch("/api/tours", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(tour)
      });
      if (res.ok) {
        const newTour = await res.json();
        setTours((prev) => [...prev, newTour]);
        return true;
      }
    } catch (e) {
      console.error("Error creating tour:", e);
    }
    return false;
  };

  const handleUpdateTour = async (id: string, tour: Partial<Tour>) => {
    try {
      const res = await fetch(`/api/tours/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(tour)
      });
      if (res.ok) {
        const updated = await res.json();
        setTours((prev) => prev.map((t) => (t.id === id ? updated : t)));
        return true;
      }
    } catch (e) {
      console.error("Error updating tour:", e);
    }
    return false;
  };

  const handleDeleteTour = async (id: string) => {
    try {
      const res = await fetch(`/api/tours/${id}`, { method: "DELETE" });
      if (res.ok) {
        setTours((prev) => prev.filter((t) => t.id !== id));
        return true;
      }
    } catch (e) {
      console.error("Error deleting tour:", e);
    }
    return false;
  };

  const handleAddService = async (srv: Omit<Service, 'id'>) => {
    try {
      const res = await fetch("/api/services", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(srv)
      });
      if (res.ok) {
        const newSrv = await res.json();
        setServices((prev) => [...prev, newSrv]);
        return true;
      }
    } catch (e) {
      console.error("Error creating service:", e);
    }
    return false;
  };

  const handleUpdateService = async (id: string, srv: Partial<Service>) => {
    try {
      const res = await fetch(`/api/services/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(srv)
      });
      if (res.ok) {
        const updated = await res.json();
        setServices((prev) => prev.map((s) => (s.id === id ? updated : s)));
        return true;
      }
    } catch (e) {
      console.error("Error updating service:", e);
    }
    return false;
  };

  const handleDeleteService = async (id: string) => {
    try {
      const res = await fetch(`/api/services/${id}`, { method: "DELETE" });
      if (res.ok) {
        setServices((prev) => prev.filter((s) => s.id !== id));
        return true;
      }
    } catch (e) {
      console.error("Error deleting service:", e);
    }
    return false;
  };

  // Utility to handle slider clicks and redirecting view
  const handleSelectAnnouncementId = (id: string | null) => {
    setSelectedAnnouncementId(id);
    if (id) {
      setActiveSection("announcements");
      setTimeout(() => {
        const element = document.getElementById("announcements");
        if (element) element.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 100);
    } else {
      setActiveSection("home");
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const handleNavigateToSection = (sectionId: string) => {
    setActiveSection(sectionId);
    setSelectedAnnouncementId(null);
    setTimeout(() => {
      const element = document.getElementById(sectionId);
      if (element) {
        element.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }, 100);
  };

  const handleOpenBooking = (serviceName: string) => {
    setBookingModalDefaultService(serviceName);
    setIsBookingModalOpen(true);
  };

  return (
    <div className="flex flex-col min-h-screen relative bg-slate-50 selection:bg-amber-500 selection:text-white">
      
      {/* Header bar */}
      <Header
        settings={settings}
        activeSection={activeSection}
        setActiveSection={setActiveSection}
        onOpenConsultation={() => handleOpenBooking("درخواست مشاوره عمومی رایگان")}
        isAdminLoggedIn={isAdminLoggedIn}
        onLogout={handleAdminLogout}
      />

      {/* Main Container Views */}
      <main className="flex-1">
        {activeSection === "admin" ? (
          <div className="pt-8 pb-16">
            <AdminPanel
              settings={settings}
              announcements={announcements}
              tours={tours}
              services={services}
              requests={requests}
              messages={messages}
              onSaveSettings={handleSaveSettings}
              onAddAnnouncement={handleAddAnnouncement}
              onUpdateAnnouncement={handleUpdateAnnouncement}
              onDeleteAnnouncement={handleDeleteAnnouncement}
              onAddTour={handleAddTour}
              onUpdateTour={handleUpdateTour}
              onDeleteTour={handleDeleteTour}
              onAddService={handleAddService}
              onUpdateService={handleUpdateService}
              onDeleteService={handleDeleteService}
              onUpdateRequestStatus={handleUpdateRequestStatus}
              onDeleteRequest={handleDeleteRequest}
              onDeleteMessage={handleDeleteMessage}
              onLoginSuccess={() => setIsAdminLoggedIn(true)}
              isAdminLoggedIn={isAdminLoggedIn}
            />
          </div>
        ) : (
          <>
            {/* Show landing page components */}
            <Hero
              settings={settings}
              onOpenConsultation={() => handleOpenBooking("درخواست مشاوره عمومی رایگان")}
              onNavigateToSection={handleNavigateToSection}
            />
            
            <Services
              services={services}
              onOpenBooking={handleOpenBooking}
            />
            
            <Tours
              tours={tours}
              onOpenBooking={handleOpenBooking}
            />

            <Announcements
              announcements={announcements}
              selectedAnnouncementId={selectedAnnouncementId}
              onSelectAnnouncement={handleSelectAnnouncementId}
              onOpenBooking={handleOpenBooking}
            />

            <AboutContact
              settings={settings}
              onSubmitMessage={handleAddMessage}
            />
          </>
        )}
      </main>

      {/* ================= FOOTER SECTION ================= */}
      <footer className="bg-slate-100 border-t border-slate-200/80 pt-16 pb-8 text-slate-700 text-right">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
            
            {/* Brand column */}
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <img
                  src={settings.logo}
                  alt="Dream Travel Logo"
                  className="h-14 w-auto object-contain rounded bg-white p-1 border border-slate-200 shadow-sm"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=150&q=85"; // fallback travel logo
                  }}
                />
                <div>
                  <h3 className="text-lg font-black text-slate-900">رویای سفر (Dream Travel)</h3>
                  <p className="text-[10px] font-black font-sans text-amber-600 uppercase tracking-widest">Safar Services Ltd</p>
                </div>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed font-bold">
                شرکت رویای سفر با جواز رسمی ریاست عمومی توریزم و کار، مطمئن‌ترین همسفر شما در سفرهای کاری، تحصیلی و درمانی به سراسر دنیاست.
              </p>
              
              {/* Social links */}
              <div className="flex gap-3 pt-3">
                {settings.facebookLink && (
                  <a href={settings.facebookLink} target="_blank" rel="noreferrer" className="h-9 w-9 bg-slate-200 hover:bg-slate-300 text-slate-800 hover:text-amber-600 rounded-xl flex items-center justify-center transition-colors font-bold">
                    ف
                  </a>
                )}
                {settings.whatsappGroupLink && (
                  <a href={settings.whatsappGroupLink} target="_blank" rel="noreferrer" className="h-9 w-9 bg-slate-200 hover:bg-slate-300 text-slate-800 hover:text-[#25D366] rounded-xl flex items-center justify-center transition-colors font-bold text-xs font-sans">
                    WA
                  </a>
                )}
                {settings.telegramLink && (
                  <a href={settings.telegramLink} target="_blank" rel="noreferrer" className="h-9 w-9 bg-slate-200 hover:bg-slate-300 text-slate-800 hover:text-cyan-600 rounded-xl flex items-center justify-center transition-colors font-bold text-xs font-sans">
                    TG
                  </a>
                )}
              </div>
            </div>

            {/* Links column */}
            <div className="space-y-4">
              <h3 className="text-slate-905 text-slate-905 text-slate-900 text-sm font-black border-r-2 border-amber-550 border-amber-500 pr-2">منو‌ها</h3>
              <div className="grid grid-cols-2 gap-2 text-xs font-bold divide-y divide-slate-200">
                <button onClick={() => handleNavigateToSection("home")} className="hover:text-amber-600 text-right cursor-pointer py-1 block">صفحه اصلی</button>
                <button onClick={() => handleNavigateToSection("services")} className="hover:text-amber-600 text-right cursor-pointer py-1 block">خدمات مهاجرتی</button>
                <button onClick={() => handleNavigateToSection("tours")} className="hover:text-amber-600 text-right cursor-pointer py-1 block">تورها</button>
                <button onClick={() => handleNavigateToSection("announcements")} className="hover:text-amber-600 text-right cursor-pointer py-1 block">اطلاعیه‌ها</button>
                <button onClick={() => handleNavigateToSection("about")} className="hover:text-amber-600 text-right cursor-pointer py-1 block">درباره ما</button>
                <button onClick={() => handleNavigateToSection("contact")} className="hover:text-amber-600 text-right cursor-pointer py-1 block">تماس با ما</button>
              </div>
            </div>

            {/* Services shortcuts */}
            <div className="space-y-4">
              <h3 className="text-slate-900 text-sm font-black border-r-2 border-amber-500 pr-2">خدمات پرطرفدار</h3>
              <ul className="space-y-2.5 text-xs text-slate-600 font-bold font-sans">
                <li>• ثبت‌نام لاتری گرین کارت آمریکا</li>
                <li>• رزرو تکت و پرواز به تهران و مشهد</li>
                <li>• ثبت‌نام آنلاین پاسپورت و بیومتریک</li>
                <li>• بورسیه کامل دانشگاه‌های ترکیه و ایران</li>
                <li>• تورهای ۶ شب و ۷ روزه سیاحتی دبی و ترکیه</li>
              </ul>
            </div>

            {/* Contacts Footer */}
            <div className="space-y-4">
              <h3 className="text-slate-900 text-sm font-black border-r-2 border-amber-500 pr-2">تماس با ما</h3>
              <div className="space-y-3.5 text-xs text-slate-800">
                <p className="flex items-start gap-2.5 leading-relaxed font-bold">
                  <MapPin size={16} className="text-amber-600 shrink-0 mt-0.5" />
                  <span>{settings.address}</span>
                </p>
                <p className="flex items-center gap-2.5 font-sans font-bold">
                  <Phone size={16} className="text-amber-600 shrink-0" />
                  <span>تلفن تماس: {settings.phone}</span>
                </p>
                <p className="flex items-center gap-2.5 font-sans font-bold">
                  <Mail size={16} className="text-amber-600 shrink-0" />
                  <span>ایمیل: {settings.email}</span>
                </p>
              </div>
            </div>

          </div>

          {/* Credits footer panel */}
          <div className="pt-8 border-t border-slate-200 text-center sm:text-right flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
            <p className="text-slate-500 font-bold">
              © کلیه حقوق مسخر این پرتال متعلق به شرکت سیاحتی رویای سفر می‌باشد. {new Date().getFullYear()}
            </p>
            <div className="flex items-center gap-1.5 font-black text-amber-600 bg-amber-500/10 border border-amber-500/20 px-3 py-1.5 rounded-lg shadow-sm bg-white">
              <span>طراحی و توسعه با عشق</span>
              <Heart size={14} className="fill-amber-600 text-amber-600 animate-pulse" />
              <span>توسط: <a href="https://wa.me/93744198293" className="underline font-sans">انجنیر فریدون کریمی</a></span>
            </div>
          </div>
        </div>
      </footer>

      {/* Floating interactive elements */}
      <WhatsappButton settings={settings} />

      {/* Interactive Booking Modal */}
      <RequestModal
        isOpen={isBookingModalOpen}
        onClose={() => setIsBookingModalOpen(false)}
        defaultService={bookingModalDefaultService}
        onSubmitRequest={handleAddRequest}
      />

    </div>
  );
}
