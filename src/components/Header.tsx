import React, { useState } from "react";
import { Menu, X, Phone, Lock } from "lucide-react";
import { SiteSettings } from "../types";

interface HeaderProps {
  settings: SiteSettings;
  activeSection: string;
  setActiveSection: (sec: string) => void;
  onOpenConsultation: () => void;
  isAdminLoggedIn: boolean;
  onLogout: () => void;
}

export default function Header({
  settings,
  activeSection,
  setActiveSection,
  onOpenConsultation,
  isAdminLoggedIn,
  onLogout
}: HeaderProps) {
  const [isOpen, setIsOpen] = useState(false);

  const menuItems = [
    { id: "home", label: "صفحه اصلی" },
    { id: "services", label: "خدمات ما" },
    { id: "tours", label: "تورهای سیاحتی" },
    { id: "announcements", label: "اطلاعیه‌ها و پروازها" },
    { id: "about", label: "درباره ما" },
    { id: "contact", label: "تماس با ما" }
  ];

  const handleNavClick = (id: string) => {
    setActiveSection(id);
    setIsOpen(false);
    
    // Scroll to section
    if (id !== "admin") {
      const element = document.getElementById(id);
      if (element) {
        element.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-xl border-b border-slate-200/85 shadow-md shadow-slate-100/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo & Branding */}
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => handleNavClick("home")}>
            <img 
              src={settings.logo} 
              alt="Dream Travel Logo" 
              className="h-14 w-auto object-contain fallback-logo rounded bg-slate-50 p-1 border border-slate-200"
              onError={(e) => {
                // If input_file_5.png is not loaded yet, fallback to a elegant vector or placeholder
                (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=150&q=85"; // fallback travel logo
              }}
            />
            <div>
              <h1 className="text-xl font-black text-slate-900 tracking-tight flex items-center gap-1.5 hover:text-amber-600 transition-colors">
                رویای سفر
                <span className="text-[10px] bg-amber-500 text-slate-950 px-1.5 py-0.5 rounded-full font-black uppercase tracking-wider font-sans">Safar</span>
              </h1>
              <p className="text-[10px] text-slate-600 font-bold font-sans">Dream Travel Services & Visa</p>
            </div>
          </div>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-4">
            {menuItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`text-sm font-bold transition-all duration-200 cursor-pointer py-1.5 px-3 rounded-lg ${
                  activeSection === item.id
                    ? "text-amber-600 bg-amber-500/5 focus:outline-none"
                    : "text-slate-650 hover:text-amber-600 hover:bg-slate-50"
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>

          {/* Consultation Button */}
          <div className="hidden sm:flex items-center gap-3">
            {isAdminLoggedIn && (
              <button 
                onClick={onLogout}
                className="text-xs text-red-650 hover:text-red-700 bg-red-50 hover:bg-red-100 px-3.5 py-2 rounded-lg font-bold flex items-center gap-1 cursor-pointer transition-colors border border-red-200"
              >
                <Lock size={14} />
                خروج مدیر
              </button>
            )}
            <button
              onClick={onOpenConsultation}
              className="bg-amber-500 hover:bg-amber-450 text-slate-950 font-black text-sm px-5 py-2.5 rounded-full shadow-lg shadow-amber-500/20 hover:shadow-amber-500/35 transition-all duration-200 cursor-pointer transform hover:-translate-y-0.5 flex items-center gap-2"
            >
              <Phone size={16} />
              درخواست مشاوره رایگان
            </button>
          </div>

          {/* Mobile menu button */}
          <div className="flex items-center lg:hidden gap-2">
            {isAdminLoggedIn && (
              <button 
                onClick={onLogout}
                className="text-xs text-red-650 bg-red-50 hover:bg-red-100 border border-red-200 px-2 py-1.5 rounded font-bold cursor-pointer transition-colors"
                title="خروج مدیریت"
              >
                خروج
              </button>
            )}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-slate-600 hover:text-amber-600 p-2 focus:outline-none rounded-lg"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="lg:hidden bg-white border-t border-slate-100 shadow-2xl px-4 py-4 space-y-2 animate-fade-in text-right">
          {menuItems.map((item) => (
            <button
              key={item.id}
              onClick={() => handleNavClick(item.id)}
              className={`w-full text-right block px-4 py-3 rounded-xl text-base font-semibold cursor-pointer ${
                activeSection === item.id
                  ? "bg-amber-500/5 text-amber-600 border-r-4 border-amber-500"
                  : "text-slate-705 text-slate-700 hover:bg-slate-50"
              }`}
            >
              {item.label}
            </button>
          ))}
          <div className="pt-4 border-t border-slate-100 flex flex-col gap-2">
            <button
              onClick={() => {
                setIsOpen(false);
                onOpenConsultation();
              }}
              className="w-full bg-amber-500 hover:bg-amber-450 text-slate-950 font-bold text-base py-3 rounded-full shadow-lg shadow-amber-500/20 text-center block cursor-pointer transition-colors"
            >
              درخواست مشاوره رایگان
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
