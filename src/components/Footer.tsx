"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { servicesData } from "@/data/services";

export default function Footer() {
  return (
    <footer className="bg-[#0b1f3a] text-slate-300 pt-20 pb-12 px-6 md:px-12 border-t border-white/10 relative z-10 text-left">
      <div className="max-w-7xl mx-auto">
        {/* Giant Top Banner Header */}
        <div className="border-b border-white/10 pb-10 mb-14">
          <h2 className="text-4xl sm:text-6xl md:text-8xl font-bold font-serif text-[#FAF9F6] tracking-tight uppercase leading-none">
            GCC — RELOCATION & CONSULTANCY
          </h2>
        </div>

        {/* Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pb-16">
          {/* Left Column: 4 Sub-columns */}
          <div className="lg:col-span-6 grid grid-cols-2 sm:grid-cols-2 gap-10 lg:border-r lg:border-white/10 lg:pr-12">
            {/* COMPANY */}
            <div>
              <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-6">
                COMPANY
              </h4>
              <ul className="flex flex-col gap-3.5 text-sm font-medium">
                <li>
                  <Link href="/" className="hover:text-[#C9A24B] transition-colors">Home</Link>
                </li>
                <li>
                  <Link href="/about" className="hover:text-[#C9A24B] transition-colors">About Us</Link>
                </li>
                <li>
                  <Link href="/projects" className="hover:text-[#C9A24B] transition-colors">Case Studies</Link>
                </li>
                <li>
                  <Link href="/reviews" className="hover:text-[#C9A24B] transition-colors">Reviews</Link>
                </li>
              </ul>
            </div>

            {/* SERVICES */}
            <div>
              <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-6">
                SERVICES
              </h4>
              <ul className="flex flex-col gap-3.5 text-sm font-medium">
                {servicesData.map((svc) => (
                  <li key={svc.id}>
                    <Link href={`/services/${svc.id}`} className="hover:text-[#C9A24B] transition-colors">
                      {svc.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* SOCIALS */}
            <div>
              <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-6">
                SOCIALS
              </h4>
              <ul className="flex flex-col gap-3.5 text-sm font-medium">
                <li>
                  <a href="#" className="hover:text-[#C9A24B] transition-colors">LinkedIn</a>
                </li>
                <li>
                  <a href="#" className="hover:text-[#C9A24B] transition-colors">Facebook</a>
                </li>
                <li>
                  <a href="#" className="hover:text-[#C9A24B] transition-colors">Twitter (X)</a>
                </li>
                <li>
                  <a href="https://wa.me/917599912345" target="_blank" rel="noopener noreferrer" className="hover:text-[#C9A24B] transition-colors">WhatsApp Desk</a>
                </li>
              </ul>
            </div>

            {/* SUPPORT */}
            <div>
              <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-6">
                SUPPORT
              </h4>
              <ul className="flex flex-col gap-3.5 text-sm font-medium">
                <li>
                  <Link href="/contact" className="hover:text-[#C9A24B] transition-colors">Contact Us</Link>
                </li>
                <li>
                  <Link href="/privacy-policy" className="hover:text-[#C9A24B] transition-colors">Privacy Policy</Link>
                </li>
                <li>
                  <Link href="/terms-conditions" className="hover:text-[#C9A24B] transition-colors">Terms & Conditions</Link>
                </li>
                <li>
                  <span className="text-slate-400 text-xs">Jaipur HQ Support</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Right Column: Newsletter & Big Contact Info */}
          <div className="lg:col-span-6 flex flex-col justify-between gap-10 lg:pl-4">
            {/* Informational Advisory Overview */}
            <div className="flex flex-col gap-4">
              <h3 className="text-2xl md:text-3xl font-bold font-serif text-[#FAF9F6] leading-snug max-w-lg">
                Comprehensive advisory &amp; operational coordination across all 6 Gulf Cooperation Council states.
              </h3>
              <p className="text-xs text-slate-400 leading-relaxed max-w-md font-medium">
                Our Jaipur administrative hub coordinates directly with accredited agencies in Dubai, Riyadh, Doha, Kuwait, Manama, and Muscat.
              </p>
            </div>

            {/* Large Contact Info */}
            <div className="flex flex-col gap-2 font-serif">
              <a href="mailto:info@allgcc.com" className="text-xl sm:text-3xl md:text-4xl text-[#FAF9F6] hover:text-[#C9A24B] transition-colors font-medium break-all">
                info@allgcc.com
              </a>
              <a href="tel:+917599912345" className="text-xl sm:text-3xl md:text-4xl text-[#FAF9F6] hover:text-[#C9A24B] transition-colors font-medium">
                +91 75999 12345
              </a>
              <span className="text-xs sm:text-sm font-sans text-slate-400 mt-1 font-semibold">
                Mon–Sun, 8:00–20:00 (Jaipur HQ Operations)
              </span>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/10 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-slate-400 font-medium">
          <p>&copy; {new Date().getFullYear()} GCC. All Rights Reserved. Licensing.</p>
          <div className="flex items-center gap-6">
            <Link href="/privacy-policy" className="hover:text-[#C9A24B] transition-colors">Privacy Policy</Link>
            <Link href="/terms-conditions" className="hover:text-[#C9A24B] transition-colors">Terms & Conditions</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
