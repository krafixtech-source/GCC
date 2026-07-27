"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import {
  Menu, X, ChevronDown, Phone, FileText, Shield, Briefcase,
  GraduationCap, UserCheck, ArrowRight
} from "lucide-react";
import { countriesData } from "@/data/countries";
import { servicesData } from "@/data/services";

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [servicesDropdownOpen, setServicesDropdownOpen] = useState(false);
  const [countriesDropdownOpen, setCountriesDropdownOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
    setServicesDropdownOpen(false);
    setCountriesDropdownOpen(false);
  }, [pathname]);

  const serviceIconMap = {
    FileText: FileText,
    Shield: Shield,
    Briefcase: Briefcase,
    GraduationCap: GraduationCap,
    UserCheck: UserCheck
  };

  const isHomePage = pathname === "/";

  return (
    <header className="fixed top-4 inset-x-0 z-50 px-3 md:px-6 max-w-[96%] xl:max-w-[1400px] mx-auto pointer-events-none">
      {/* Floating Bubble Pill Island */}
      <div
        className={`w-full rounded-full px-5 py-2.5 sm:px-8 sm:py-3.5 transition-all duration-500 pointer-events-auto border flex items-center justify-between ${isHomePage && !scrolled
            ? "bg-transparent text-white border-white/20 shadow-none backdrop-blur-sm"
            : "bg-[#0B1F3A]/95 text-white border-white/15 shadow-2xl backdrop-blur-xl"
          }`}
      >
        {/* Left: Brand Logo Only (Enlarged) */}
        <Link href="/" className="flex items-center group">
          <div className="relative w-12 h-12 sm:w-14 sm:h-14 overflow-hidden flex items-center justify-center rounded-full p-1.5 bg-white/10 group-hover:bg-[#C9A24B]/20 transition-all border border-white/20 shadow-md">
            <Image
              src="/logo.png"
              alt="GCC Logo"
              width={52}
              height={52}
              className="object-contain group-hover:scale-105 transition-transform"
            />
          </div>
        </Link>

        {/* Center: Desktop Navigation Bubble Links */}
        <div className="hidden lg:flex items-center gap-8 text-xs font-bold tracking-wider uppercase">
          <Link
            href="/"
            className={`px-3 py-1.5 rounded-full transition-colors ${pathname === "/"
                ? "text-[#C9A24B] font-extrabold"
                : "text-slate-100 hover:text-[#C9A24B]"
              }`}
          >
            Home
          </Link>

          <Link
            href="/about"
            className={`px-3 py-1.5 rounded-full transition-colors ${pathname === "/about"
                ? "text-[#C9A24B] font-extrabold"
                : "text-slate-100 hover:text-[#C9A24B]"
              }`}
          >
            About Us
          </Link>

          {/* Services Dropdown Bubble */}
          <div
            className="relative"
            onMouseEnter={() => setServicesDropdownOpen(true)}
            onMouseLeave={() => setServicesDropdownOpen(false)}
          >
            <button
              onClick={() => setServicesDropdownOpen((prev) => !prev)}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-full transition-colors focus:outline-none uppercase tracking-wider text-slate-100 hover:text-[#C9A24B]"
            >
              <span>Services</span>
              <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-300 ${servicesDropdownOpen ? "rotate-180 text-[#C9A24B]" : ""}`} />
            </button>

            <div
              className={`absolute top-full -left-4 pt-3 w-80 transition-all duration-300 z-50 normal-case ${servicesDropdownOpen
                  ? "opacity-100 translate-y-0 visible pointer-events-auto"
                  : "opacity-0 translate-y-2 invisible pointer-events-none"
                }`}
            >
              <div className="rounded-2xl bg-white border border-slate-200/80 p-3 shadow-2xl">
                <div className="grid grid-cols-1 gap-1">
                  {servicesData.map((svc) => {
                    const IconComponent = serviceIconMap[svc.iconName];
                    return (
                      <Link
                        key={svc.id}
                        href={`/services/${svc.id}`}
                        className="flex items-start gap-3 p-3 rounded-xl hover:bg-slate-50 transition-colors group"
                      >
                        <div className="p-2 rounded-lg bg-[#C9A24B]/15 text-[#8E6D24] group-hover:bg-[#C9A24B]/25 transition-colors mt-0.5">
                          <IconComponent className="w-4 h-4" />
                        </div>
                        <div>
                          <p className="font-bold text-slate-800 group-hover:text-[#C9A24B] transition-colors text-sm">
                            {svc.title}
                          </p>
                          <p className="text-xs text-slate-500 mt-0.5 line-clamp-1">
                            {svc.tagline}
                          </p>
                        </div>
                      </Link>
                    );
                  })}
                  <div className="border-t border-slate-100 mt-2 pt-2 px-3 pb-1">
                    <Link href="/services" className="text-xs text-[#8E6D24] hover:text-[#C9A24B] font-bold flex justify-between items-center">
                      <span>View All Services</span>
                      <span>&rarr;</span>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Countries Dropdown Bubble */}
          <div
            className="relative"
            onMouseEnter={() => setCountriesDropdownOpen(true)}
            onMouseLeave={() => setCountriesDropdownOpen(false)}
          >
            <button
              onClick={() => setCountriesDropdownOpen((prev) => !prev)}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-full transition-colors focus:outline-none uppercase tracking-wider text-slate-100 hover:text-[#C9A24B]"
            >
              <span>Countries</span>
              <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-300 ${countriesDropdownOpen ? "rotate-180 text-[#C9A24B]" : ""}`} />
            </button>

            <div
              className={`absolute top-full -left-4 pt-3 w-80 transition-all duration-300 z-50 normal-case ${countriesDropdownOpen
                  ? "opacity-100 translate-y-0 visible pointer-events-auto"
                  : "opacity-0 translate-y-2 invisible pointer-events-none"
                }`}
            >
              <div className="rounded-2xl bg-white border border-slate-200/80 p-3 shadow-2xl">
                <div className="grid grid-cols-2 gap-1">
                  {countriesData.map((country) => (
                    <Link
                      key={country.id}
                      href={`/countries/${country.id}`}
                      className="flex items-center gap-2.5 p-2.5 rounded-xl hover:bg-slate-50 transition-colors group"
                    >
                      <Image
                        src={`https://flagcdn.com/w80/${country.flag}.png`}
                        alt={`${country.name} flag`}
                        width={22}
                        height={15}
                        className="rounded-sm object-cover shadow-sm border border-slate-200"
                      />
                      <span className="font-semibold text-slate-800 group-hover:text-[#C9A24B] transition-colors text-xs">
                        {country.id === "uae" ? "UAE" : country.name}
                      </span>
                    </Link>
                  ))}
                </div>
                <div className="border-t border-slate-100 mt-2 pt-2 px-3 pb-1">
                  <Link href="/countries" className="text-xs text-[#8E6D24] hover:text-[#C9A24B] font-bold flex justify-between items-center">
                    <span>Explore GCC Hub</span>
                    <span>&rarr;</span>
                  </Link>
                </div>
              </div>
            </div>
          </div>

          <Link
            href="/projects"
            className={`px-3 py-1.5 rounded-full transition-colors ${pathname === "/projects"
                ? "text-[#C9A24B] font-extrabold"
                : "text-slate-100 hover:text-[#C9A24B]"
              }`}
          >
            Case Studies
          </Link>

          <Link
            href="/reviews"
            className={`px-3 py-1.5 rounded-full transition-colors ${pathname === "/reviews"
                ? "text-[#C9A24B] font-extrabold"
                : "text-slate-100 hover:text-[#C9A24B]"
              }`}
          >
            Reviews
          </Link>
        </div>

        {/* Mobile Menu Toggle Button */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="lg:hidden focus:outline-none p-1.5 rounded-full transition-colors text-white hover:bg-white/10"
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Menu Dropdown Card */}
      <div
        className={`lg:hidden fixed inset-x-4 top-20 bg-[#0B1F3A] border border-white/15 rounded-3xl z-40 transition-all duration-300 p-6 shadow-2xl overflow-y-auto max-h-[80vh] pointer-events-auto ${mobileMenuOpen ? "opacity-100 translate-y-0 visible" : "opacity-0 translate-y-4 invisible pointer-events-none"
          }`}
      >
        <div className="flex flex-col gap-4 text-xs font-bold text-white uppercase tracking-widest text-left">
          <Link href="/" className="pb-2 border-b border-white/10 hover:text-[#C9A24B] transition-colors">
            Home
          </Link>
          <Link href="/about" className="pb-2 border-b border-white/10 hover:text-[#C9A24B] transition-colors">
            About Us
          </Link>

          {/* Mobile Services Section */}
          <div className="normal-case">
            <p className="text-slate-400 text-xs uppercase tracking-wider mb-2 font-bold">Services</p>
            <div className="grid grid-cols-1 gap-2 pl-2">
              {servicesData.map((svc) => (
                <Link
                  key={svc.id}
                  href={`/services/${svc.id}`}
                  className="flex items-center gap-2 py-1 text-sm font-semibold hover:text-[#C9A24B] transition-colors"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-[#C9A24B]" />
                  <span>{svc.title}</span>
                </Link>
              ))}
            </div>
          </div>

          {/* Mobile Countries Section */}
          <div className="normal-case">
            <p className="text-slate-400 text-xs uppercase tracking-wider mb-2 font-bold">GCC Countries</p>
            <div className="grid grid-cols-2 gap-2 pl-2">
              {countriesData.map((country) => (
                <Link
                  key={country.id}
                  href={`/countries/${country.id}`}
                  className="flex items-center gap-2 py-1 text-sm font-semibold hover:text-[#C9A24B] transition-colors"
                >
                  <Image
                    src={`https://flagcdn.com/w80/${country.flag}.png`}
                    alt={country.name}
                    width={18}
                    height={12}
                    className="rounded-sm border border-slate-200"
                  />
                  <span>{country.id === "uae" ? "UAE" : country.name}</span>
                </Link>
              ))}
            </div>
          </div>

          <Link href="/projects" className="pb-2 border-b border-white/10 hover:text-[#C9A24B] transition-colors">
            Case Studies
          </Link>
          <Link href="/reviews" className="pb-2 hover:text-[#C9A24B] transition-colors">
            Reviews
          </Link>
        </div>
      </div>
    </header>
  );
}
