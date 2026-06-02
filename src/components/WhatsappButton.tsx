import React from "react";
import { MessageCircle, Send } from "lucide-react";
import { SiteSettings } from "../types";

interface WhatsappButtonProps {
  settings: SiteSettings;
}

export default function WhatsappButton({ settings }: WhatsappButtonProps) {
  // Convert localized number format e.g. "0767408200" or others into international format for wa.me API
  // Afghan country prefix is +93. Let's sanitize.
  const formatWhatsappNumber = (num: string) => {
    let clean = num.replace(/\D/g, ""); // strip all non-numbers
    if (clean.startsWith("0")) {
      clean = "93" + clean.substring(1); // turn 0767 to 93767
    } else if (!clean.startsWith("93") && clean.length === 9) {
      clean = "93" + clean; // prepend Afghanistan country code if and only if it starts direct
    }
    return clean || "93767408200"; // fallback default
  };

  const whatsappLink = `https://wa.me/${formatWhatsappNumber(settings.whatsapp)}?text=${encodeURIComponent("سلام علیکم و رحمت‌الله؛ از طریق وبسایت شرکت رویای سفر پیام می‌دهم. لطفاً در رابطه با خدمات مسافرتی و ویزه‌ها راهنمایی بفرمایید.")}`;

  return (
    <div className="fixed bottom-6 left-6 z-50 animate-bounce cursor-pointer group">
      {/* WhatsApp Message Tooltip */}
      <div className="absolute bottom-16 left-0 bg-neutral-900 text-white text-xs font-black shadow-lg border border-neutral-800 rounded-xl px-4 py-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 w-max pointer-events-none text-right">
        <p className="font-bold flex items-center gap-1">
          ارتباط مستقیم در واتساپ رویای سفر
        </p>
        <span className="text-[10px] text-amber-500 font-sans">{settings.whatsapp}</span>
      </div>

      <a
        href={whatsappLink}
        target="_blank"
        rel="noopener noreferrer"
        className="h-16 w-16 bg-[#25D366] hover:bg-[#20ba5a] text-white flex items-center justify-center rounded-full shadow-2xl hover:scale-110 transition-transform duration-300 border border-emerald-400/20"
      >
        {/* Pulsing visual radial effect */}
        <span className="absolute inset-0 rounded-full bg-[#25D366]/30 animate-pulse scale-120" />
        <span className="absolute inset-0 rounded-full bg-[#25D366]/15 animate-ping scale-150" />
        <MessageCircle size={32} className="relative z-10" />
      </a>
    </div>
  );
}
