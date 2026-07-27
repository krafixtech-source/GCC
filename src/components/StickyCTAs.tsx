"use client";

import React from "react";
import { MessageSquare, PhoneCall } from "lucide-react";

export default function StickyCTAs() {
  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-3">
      {/* WhatsApp Button */}
      <a
        href="https://wa.me/917599912345?text=Hi%2C%20I%20want%20to%20know%20more%20about%20GCC%20visa%20services"
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center justify-center w-14 h-14 bg-emerald-500 hover:bg-emerald-600 text-white rounded-full shadow-lg transition-transform hover:scale-110 active:scale-95 group relative"
        title="Chat on WhatsApp"
      >
        <MessageSquare className="w-6 h-6 fill-white" />
        <span className="absolute right-16 bg-emerald-500 text-white text-xs font-semibold px-3 py-1.5 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 shadow-md whitespace-nowrap pointer-events-none">
          Online 24/7
        </span>
      </a>

      {/* Call Button */}
      <a
        href="tel:+917599912345"
        className="flex items-center justify-center w-14 h-14 bg-cyan-500 hover:bg-cyan-600 text-white rounded-full shadow-lg transition-transform hover:scale-110 active:scale-95 group relative"
        title="Call Us Now"
      >
        <PhoneCall className="w-6 h-6 fill-white" />
        <span className="absolute right-16 bg-cyan-500 text-white text-xs font-semibold px-3 py-1.5 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 shadow-md whitespace-nowrap pointer-events-none">
          +91 75999 12345
        </span>
      </a>
    </div>
  );
}
