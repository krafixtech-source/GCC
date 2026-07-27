"use client";

import React from "react";
import { Phone, Mail, Clock, MapPin, ShieldCheck, MessageSquare, ExternalLink } from "lucide-react";

export default function ContactForm() {
  return (
    <div className="w-full bg-white border border-slate-200/60 rounded-3xl p-6 md:p-10 shadow-xl relative text-slate-800 text-left">
      <div className="flex items-center gap-2 mb-6 border-b border-slate-100 pb-4">
        <ShieldCheck className="w-5 h-5 text-[#C9A24B]" />
        <span className="text-xs text-slate-500 font-bold uppercase tracking-wider">
          Official Administrative Contact Directory
        </span>
      </div>

      <div className="flex flex-col gap-6">
        <h3 className="text-2xl font-bold font-serif text-[#0B1F3A]">Direct Communication Channels</h3>
        <p className="text-xs text-slate-500 leading-relaxed font-semibold">
          ALL GCC operates a centralized administrative desk in Jaipur, Rajasthan, serving client inquiries for Dubai (UAE), Saudi Arabia, Qatar, Kuwait, Bahrain, and Oman.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-2">
          {/* Phone Channel */}
          <div className="bg-slate-50 border border-slate-200/80 p-5 rounded-2xl flex flex-col gap-2">
            <div className="w-9 h-9 rounded-xl bg-[#C9A24B]/15 text-[#8E6D24] flex items-center justify-center">
              <Phone className="w-4 h-4" />
            </div>
            <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider mt-1">Telephone Support</span>
            <a href="tel:+917599912345" className="text-sm font-bold text-[#0B1F3A] hover:text-[#C9A24B] transition-colors">
              +91 75999 12345
            </a>
            <span className="text-[11px] text-slate-500">Mon–Sun, 8 AM to 8 PM IST</span>
          </div>

          {/* Email Channel */}
          <div className="bg-slate-50 border border-slate-200/80 p-5 rounded-2xl flex flex-col gap-2">
            <div className="w-9 h-9 rounded-xl bg-cyan-500/15 text-cyan-600 flex items-center justify-center">
              <Mail className="w-4 h-4" />
            </div>
            <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider mt-1">Official Email Desk</span>
            <a href="mailto:info@allgcc.com" className="text-sm font-bold text-[#0B1F3A] hover:text-[#C9A24B] transition-colors break-all">
              info@allgcc.com
            </a>
            <span className="text-[11px] text-slate-500">Response within 24 operational hours</span>
          </div>

          {/* WhatsApp Direct */}
          <div className="bg-slate-50 border border-slate-200/80 p-5 rounded-2xl flex flex-col gap-2">
            <div className="w-9 h-9 rounded-xl bg-emerald-500/15 text-emerald-600 flex items-center justify-center">
              <MessageSquare className="w-4 h-4" />
            </div>
            <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider mt-1">Instant WhatsApp Channel</span>
            <a 
              href="https://wa.me/917599912345" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-sm font-bold text-emerald-700 hover:underline inline-flex items-center gap-1"
            >
              <span>Connect on WhatsApp</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
            <span className="text-[11px] text-slate-500">Live document attestation updates</span>
          </div>

          {/* Jaipur Operations HQ */}
          <div className="bg-slate-50 border border-slate-200/80 p-5 rounded-2xl flex flex-col gap-2">
            <div className="w-9 h-9 rounded-xl bg-amber-500/15 text-amber-700 flex items-center justify-center">
              <MapPin className="w-4 h-4" />
            </div>
            <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider mt-1">Administrative Location</span>
            <span className="text-sm font-bold text-[#0B1F3A]">
              Malviya Nagar, Jaipur, Rajasthan, India
            </span>
            <span className="text-[11px] text-slate-500">Global MEA Stampings &amp; Verification</span>
          </div>
        </div>
      </div>
    </div>
  );
}
