"use client";

import { property, waLink } from "@/lib/site";
import WhatsAppIcon from "./WhatsAppIcon";

export default function FloatingWhatsApp() {
  return (
    <a
      href={waLink("Hi Saya Forest Resort! I would like to inquire about a stay in Alibaug.")}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Chat with ${property.name} on WhatsApp`}
      className="group fixed bottom-5 right-5 z-50 flex items-center gap-2.5 rounded-full bg-[#25D366] px-4 py-3 text-white shadow-[0_12px_32px_rgba(14,29,21,0.28)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#1fb858] hover:shadow-[0_16px_38px_rgba(37,211,102,0.45)] sm:bottom-7 sm:right-7"
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 animate-ping rounded-full bg-[#25D366]/35 [animation-duration:2.6s]"
      />
      <WhatsAppIcon size={22} className="shrink-0 transition-transform duration-300 group-hover:scale-110" />
      <span className="hidden text-xs font-semibold tracking-wide sm:inline">WhatsApp Us</span>
    </a>
  );
}
