"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ServiceTicker from "@/components/ServiceTicker";
import CountryMarquee from "@/components/CountryMarquee";
import StickyCTAs from "@/components/StickyCTAs";
import CostOfLivingCalculator from "@/components/CostOfLivingCalculator";
import EligibilityCheck from "@/components/EligibilityCheck";
import { countriesData } from "@/data/countries";
import { servicesData } from "@/data/services";
import {
  Shield, CheckCircle2, ChevronRight, Globe, Users, Briefcase,
  Award, ArrowRight, ArrowLeft, MessageSquare, Star, Landmark, HelpCircle,
  FileText, GraduationCap, UserCheck, Sparkles, Layers
} from "lucide-react";

export default function Home() {
  const [activeTab, setActiveTab] = useState(0);
  const [serviceSlideIndex, setServiceSlideIndex] = useState(0);

  const handleNextService = () => {
    setServiceSlideIndex((prev) => (prev + 1) % servicesData.length);
  };

  const handlePrevService = () => {
    setServiceSlideIndex((prev) => (prev - 1 + servicesData.length) % servicesData.length);
  };

  const serviceIconMap = {
    FileText: FileText,
    Shield: Shield,
    Briefcase: Briefcase,
    GraduationCap: GraduationCap,
    UserCheck: UserCheck
  };

  const aboutTabs = [
    {
      num: "01",
      title: "Policy & Visa Insight",
      desc: "Navigating GCC ministry guidelines, Golden Visas, and labor laws with research-backed precision.",
      img: "/images/consulting.png"
    },
    {
      num: "02",
      title: "Institutional Governance",
      desc: "Establishing freezone and mainland corporate entities aligned with regional ownership regulations.",
      img: "/images/hero.png"
    },
    {
      num: "03",
      title: "Structured Family Settlement",
      desc: "Equating education certificates, organizing healthcare insurance, and securing family residency.",
      img: "/images/consulting.png"
    },
    {
      num: "04",
      title: "Corporate Expansion",
      desc: "Managing multi-country staffing, PRO services, and Ministry of External Affairs attestations at our Jaipur HQ.",
      img: "/images/hero.png"
    }
  ];

  const levelsLeft = [
    {
      num: "(001)",
      title: "Professional Expatriates & Specialists",
      desc: "Golden Visa processing, qualification attestations, and executive residency coordination."
    },
    {
      num: "(003)",
      title: "Corporate Entities & Subsidiaries",
      desc: "Mainland commercial setups, freezone registrations, and corporate banking introductions."
    },
    {
      num: "(005)",
      title: "Educational & Healthcare Placement",
      desc: "Degree equivalency stamps, international school transfers, and medical insurance coverage."
    }
  ];

  const levelsRight = [
    {
      num: "(002)",
      title: "Government & Ministerial Attestations",
      desc: "Jaipur HQ administrative center handling MEA apostilles and Embassy sealings."
    },
    {
      num: "(004)",
      title: "Regional Investor Residency",
      desc: "Real estate investment visas, green residency programs, and wealth structuring."
    },
    {
      num: "(006)",
      title: "Jaipur Operations Desk",
      desc: "Centralized client onboarding, document verifications, and 24/7 dedicated support."
    }
  ];

  const featuredReviews = [
    {
      name: "AMIT SHARMA",
      role: "Software Founder • UAE",
      country: "UAE",
      flag: "ae",
      rating: 5,
      image: "/images/amit_sharma.png",
      text: "GCC made our relocation to Dubai completely seamless. They handled my software company licensing and our family residency visas under 20 days. Outstanding communication!"
    },
    {
      name: "FAISAL AL-OTAIBI",
      role: "Corporate Executive • KSA",
      country: "Saudi Arabia",
      flag: "sa",
      rating: 5,
      image: "/images/faisal_al_otaibi.png",
      text: "We used their Business Solutions for setting up our Riyadh office branch. The PRO coordination and labor portal approvals were handled perfectly. Highly recommend their legal desk."
    },
    {
      name: "SARAH JENKINS",
      role: "Education Specialist • Qatar",
      country: "Qatar",
      flag: "qa",
      rating: 5,
      image: "/images/sarah_jenkins.png",
      text: "Excellent help with getting my educational degrees equated with the Ministry of Education in Doha. Saved me months of running around."
    }
  ];

  return (
    <>
      <Navbar />

      {/* 1. HERO SECTION - Full Viewport Screen (100vh) Video Background & Civitas style layout */}
      <section className="relative w-full h-screen min-h-screen flex items-center justify-center bg-[#0B1F3A] text-white overflow-hidden pt-36 md:pt-44 pb-24 md:pb-28 px-4 md:px-8 border-b border-white/10">
        {/* Background Video with Subtle Dark Tint Overlay (Matching Civitas screenshot) */}
        <div className="absolute inset-0 z-0 overflow-hidden">
          <video
            autoPlay
            loop
            muted
            playsInline
            poster="/images/hero.png"
            className="absolute inset-0 w-full h-full object-cover opacity-60 scale-105 pointer-events-none"
          >
            <source
              src="https://cdn.prod.website-files.com/696cc6f023301bd42943b0ec%2F696fa7efbc1c07c319f13b21_0_Streeterville_Skyline_1280x720_mp4.mp4"
              type="video/mp4"
            />
          </video>
          {/* Subtle uniform dark overlay matching Civitas screenshot */}
          <div className="absolute inset-0 bg-[#0B1F3A]/45" />
        </div>

        <div className="max-w-6xl mx-auto w-full text-left relative z-10 flex flex-col items-start">
          <h1 className="text-4xl sm:text-6xl md:text-7xl font-normal font-serif tracking-tight leading-[1.15] text-white max-w-3xl">
            Where ambition meets clear, trusted GCC advisory
          </h1>

          <p className="text-sm md:text-base text-slate-200 mt-6 leading-relaxed max-w-xl font-sans font-medium">
            GCC strategically guides individuals and enterprises through visa approvals, corporate incorporation, and legal compliance across all 6 Gulf states.
          </p>

          <div className="mt-10">
            <Link
              href="/countries"
              className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-white border-b-2 border-white hover:border-[#C9A24B] hover:text-[#C9A24B] pb-1 transition-all"
            >
              <span>Explore Our Experience</span>
              <span>&rarr;</span>
            </Link>
          </div>

          {/* Quick Stat Indicators */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-20 pt-8 border-t border-white/15 w-full max-w-4xl text-left">
            <div>
              <p className="text-3xl font-bold font-serif text-slate-100">6</p>
              <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider mt-1">GCC Sovereign States</p>
            </div>
            <div>
              <p className="text-3xl font-bold font-serif text-slate-100">10,000+</p>
              <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider mt-1">Expatriates Assisted</p>
            </div>
            <div>
              <p className="text-3xl font-bold font-serif text-slate-100">5</p>
              <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider mt-1">Core Competence Pillars</p>
            </div>
            <div>
              <p className="text-3xl font-bold font-serif text-slate-100">15+</p>
              <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider mt-1">Years On-ground</p>
            </div>
          </div>
        </div>
      </section>

      {/* 2. ABOUT SECTION - Exact Civitas Layout (Large Left Feature Image + Right Avatars & Corner-Badged Tabs) */}
      <section className="py-24 px-4 md:px-8 bg-white text-slate-800 border-b border-slate-200/60">
        <div className="max-w-7xl mx-auto flex flex-col">
          {/* Header Title */}
          <div className="max-w-3xl text-left mb-12">
            <h2 className="text-3xl sm:text-5xl font-normal font-serif text-[#0B1F3A] leading-[1.2]">
              GCC guides organizations through public policy with clarity.
            </h2>
          </div>

          {/* Main Grid: Left Large Image + Right Info Panel */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Column (65% width): Large Feature Image with corner decoration */}
            <div className="lg:col-span-7 relative w-full h-[450px] md:h-[550px] rounded-2xl overflow-hidden shadow-2xl border border-slate-200/80 group">
              <Image
                src={aboutTabs[activeTab].img}
                alt={aboutTabs[activeTab].title}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0B1F3A]/70 via-transparent to-transparent" />

              {/* Gold Corner Graphic Decoration */}
              <div className="absolute bottom-6 left-6 flex flex-col gap-1 z-10 pointer-events-none">
                <div className="flex gap-1">
                  <div className="w-4 h-12 bg-[#C9A24B] -skew-x-12" />
                  <div className="w-4 h-12 bg-[#C9A24B]/80 -skew-x-12" />
                  <div className="w-4 h-12 bg-[#C9A24B]/60 -skew-x-12" />
                  <div className="w-4 h-12 bg-[#C9A24B]/40 -skew-x-12" />
                </div>
              </div>

              <div className="absolute bottom-6 right-6 text-right text-white z-10">
                <span className="text-[10px] uppercase font-bold tracking-widest text-[#C9A24B] bg-white/10 backdrop-blur-md px-3 py-1 rounded-full border border-white/20">
                  Tab {aboutTabs[activeTab].num}
                </span>
                <h3 className="text-lg font-bold font-serif mt-2">{aboutTabs[activeTab].title}</h3>
              </div>
            </div>

            {/* Right Column (35% width): Avatars + Statement + Corner Badged Tabs */}
            <div className="lg:col-span-5 flex flex-col gap-6 text-left">
              {/* Avatar Stack + 5 Stars */}
              <div className="flex flex-col gap-2">
                <div className="flex items-center gap-3">
                  <div className="flex -space-x-2">
                    <div className="w-9 h-9 rounded-full border-2 border-white bg-slate-200 overflow-hidden relative shadow">
                      <Image src="/images/consulting.png" alt="Advisor" fill className="object-cover" />
                    </div>
                    <div className="w-9 h-9 rounded-full border-2 border-white bg-slate-300 overflow-hidden relative shadow">
                      <Image src="/images/hero.png" alt="Advisor" fill className="object-cover" />
                    </div>
                    <div className="w-9 h-9 rounded-full border-2 border-white bg-[#0B1F3A] text-white flex items-center justify-center text-xs font-bold shadow">
                      60+
                    </div>
                  </div>
                </div>
                <p className="text-xs font-bold text-slate-700">Trusted public affairs advisors</p>
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-slate-800 text-slate-800" />
                  ))}
                </div>
              </div>

              {/* Statement Paragraph */}
              <p className="text-base text-[#0B1F3A] font-serif font-medium leading-relaxed">
                In an era of complex policy environments, GCC provides clarity, context, and direction.
              </p>

              {/* Numbered Tab Menu with Yellow L-Corner Badges */}
              <div className="flex flex-col border-t border-slate-200/80 mt-2">
                {aboutTabs.map((tab, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveTab(idx)}
                    className={`py-4 border-b border-slate-200/80 flex items-center gap-4 text-left group transition-all ${activeTab === idx ? "bg-white/40 pl-2 rounded-lg" : "hover:pl-2"
                      }`}
                  >
                    {/* Corner Badged Tab Number Box */}
                    <div className="relative w-10 h-10 shrink-0 flex items-center justify-center font-bold text-xs text-[#0B1F3A] bg-white rounded shadow-sm border border-slate-200/60">
                      <span className="absolute top-0 left-0 w-2 h-2 border-t-2 border-l-2 border-[#C9A24B]" />
                      <span className="absolute top-0 right-0 w-2 h-2 border-t-2 border-r-2 border-[#C9A24B]" />
                      <span className="absolute bottom-0 left-0 w-2 h-2 border-b-2 border-l-2 border-[#C9A24B]" />
                      <span className="absolute bottom-0 right-0 w-2 h-2 border-b-2 border-r-2 border-[#C9A24B]" />
                      <span>{tab.num}</span>
                    </div>

                    <span className={`font-semibold text-sm transition-colors ${activeTab === idx ? "text-[#0B1F3A] font-bold" : "text-slate-700 group-hover:text-[#C9A24B]"
                      }`}>
                      {tab.title}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. LEVELS SECTION - Single Viewport (100vh) Height with Auto-Fitting Burj Khalifa Tower (Exact Civitas Layout) */}
      <section className="relative w-full min-h-screen lg:h-screen flex flex-col justify-between py-12 lg:py-14 px-4 md:px-8 bg-white text-slate-800 border-b border-slate-200/60 overflow-hidden">
        <div className="max-w-7xl mx-auto w-full h-full flex flex-col justify-between my-auto">
          {/* Centered Serif Title */}
          <div className="text-center max-w-3xl mx-auto mb-6 lg:mb-8 shrink-0">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-normal font-serif text-[#0B1F3A] leading-[1.2]">
              Enhancing communication at every level within the public sector.
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center flex-1 my-auto">
            {/* Left Column: 3 Items (001, 003, 005) with yellow slash decorations */}
            <div className="lg:col-span-4 flex flex-col justify-around h-full gap-6 lg:gap-8 text-left py-2">
              {levelsLeft.map((item, idx) => (
                <div key={idx} className="border-t border-slate-200/80 pt-4">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-[#C9A24B] tracking-tighter font-extrabold text-xs">\\\\\\\\</span>
                    <span className="text-xs font-bold text-slate-400 font-mono">{item.num}</span>
                  </div>
                  <h3 className="font-bold text-[#0B1F3A] text-base lg:text-lg font-serif mb-1">{item.title}</h3>
                  <p className="text-xs text-slate-500 leading-relaxed font-sans">{item.desc}</p>
                </div>
              ))}
            </div>

            {/* Center Column: Auto-Fitting 8K Burj Khalifa Tower Cutout Graphic */}
            <div className="lg:col-span-4 flex justify-center items-center h-full relative py-0 my-auto min-h-[400px] lg:min-h-[520px]">
              <div className="relative w-full h-[450px] sm:h-[520px] lg:h-[620px] max-h-[85vh] flex items-center justify-center">
                <Image
                  src="/images/burj_khalifa_user.png"
                  alt="Burj Khalifa Dubai Skyscraper"
                  fill
                  priority
                  className="object-contain drop-shadow-2xl hover:scale-[1.03] transition-transform duration-700"
                />
              </div>
            </div>

            {/* Right Column: 3 Items (002, 004, 006) with yellow slash decorations */}
            <div className="lg:col-span-4 flex flex-col justify-around h-full gap-6 lg:gap-8 text-left py-2">
              {levelsRight.map((item, idx) => (
                <div key={idx} className="border-t border-slate-200/80 pt-4">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-[#C9A24B] tracking-tighter font-extrabold text-xs">///////</span>
                    <span className="text-xs font-bold text-slate-400 font-mono">{item.num}</span>
                  </div>
                  <h3 className="font-bold text-[#0B1F3A] text-base lg:text-lg font-serif mb-1">{item.title}</h3>
                  <p className="text-xs text-slate-500 leading-relaxed font-sans">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4. SERVICES CAROUSEL SECTION - Exact Civitas Layout (Spacious Premium Editorial Spacing) */}
      <section className="w-full grid grid-cols-1 lg:grid-cols-12 border-b border-slate-200/60 overflow-hidden">
        {/* Left Column: Pure White Content Block */}
        <div className="lg:col-span-5 bg-white p-10 sm:p-16 lg:p-24 flex flex-col justify-between text-left min-h-[600px] lg:min-h-[720px]">
          <div>
            <div className="text-[#C9A24B] tracking-widest font-extrabold text-sm mb-6">///////</div>
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-normal font-serif text-[#0B1F3A] leading-[1.15] mb-12">
              Policy, engagement & business solutions.
            </h2>
            <p className="text-base sm:text-lg font-bold text-[#0B1F3A] leading-relaxed mb-4 max-w-md">
              GCC relocation requires more than just submitting forms; it demands a profound regional comprehension.
            </p>
            <p className="text-xs sm:text-sm text-slate-500 leading-relaxed font-sans max-w-md mb-8">
              We provide strategic guidance to help organizations address public challenges, mitigate risks, and foster trust across all 6 Gulf states.
            </p>
          </div>

          <div className="mt-auto pt-8">
            <Link
              href="/services"
              className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#0B1F3A] border-b-2 border-[#0B1F3A] hover:border-[#C9A24B] hover:text-[#C9A24B] pb-1 transition-all"
            >
              <span>View All 5 Services</span>
              <span>&rarr;</span>
            </Link>
          </div>
        </div>

        {/* Right Column: Vibrant Gold Interactive Slider Container */}
        <div className="lg:col-span-7 bg-[#fffc5e] p-10 sm:p-16 lg:p-24 flex flex-col justify-between relative overflow-hidden text-left min-h-[600px] lg:min-h-[720px]">
          <div className="overflow-hidden w-full my-auto">
            <div
              className="flex gap-8 transition-transform duration-500 ease-out"
              style={{ transform: `translateX(-${serviceSlideIndex * 50}%)` }}
            >
              {servicesData.map((svc, idx) => {
                const serviceImages = [
                  "/images/consulting.png",
                  "/images/hero.png",
                  "/images/burj_khalifa_user.png",
                  "/images/consulting.png",
                  "/images/hero.png"
                ];
                return (
                  <div
                    key={svc.id}
                    className="w-full sm:w-[calc(50%-16px)] shrink-0 flex flex-col justify-between gap-4"
                  >
                    <div>
                      <h3 className="font-extrabold text-xs sm:text-sm uppercase tracking-widest text-[#0B1F3A] mb-3">
                        {svc.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-slate-800 leading-relaxed font-sans line-clamp-3 mb-6 min-h-[56px]">
                        {svc.description}
                      </p>
                    </div>

                    <div className="relative w-full h-72 sm:h-80 lg:h-96 rounded-2xl overflow-hidden shadow-xl group">
                      <Image
                        src={serviceImages[idx % serviceImages.length]}
                        alt={svc.title}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-700"
                      />
                      <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors" />
                    </div>

                    <Link
                      href={`/services/${svc.id}`}
                      className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-[#0B1F3A] hover:text-black transition-colors pt-2"
                    >
                      <span>Read Details</span>
                      <span>&rarr;</span>
                    </Link>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Slider Arrow Navigation Controls */}
          <div className="flex items-center gap-3 mt-12 z-10">
            <button
              onClick={handlePrevService}
              className="p-3.5 bg-[#0B1F3A] hover:bg-slate-800 text-white rounded-lg transition-colors shadow-md focus:outline-none"
              aria-label="Previous service"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
            <button
              onClick={handleNextService}
              className="p-3.5 bg-[#0B1F3A] hover:bg-slate-800 text-white rounded-lg transition-colors shadow-md focus:outline-none"
              aria-label="Next service"
            >
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* 5. INFINITE MARQUEE LOOP - Pure White Background */}
      <section className="py-0 bg-white border-b border-slate-200/60 overflow-hidden">
        <ServiceTicker />
      </section>

      {/* 6. INSIGHTS VIDEO SECTION - Exact Civitas Standalone Video Section (No Inner Box, No Gradient) */}
      <section className="relative w-full min-h-[70vh] lg:h-[80vh] flex flex-col justify-end py-16 sm:py-24 px-6 md:px-12 lg:px-20 bg-[#0B1F3A] text-white border-b border-white/10 overflow-hidden">
        {/* Full Section Background Video (No Gradient Tint!) */}
        <div className="absolute inset-0 z-0 overflow-hidden">
          <video
            autoPlay
            loop
            muted
            playsInline
            poster="/images/hero.png"
            className="absolute inset-0 w-full h-full object-cover opacity-60 scale-105 pointer-events-none"
          >
            <source
              src="https://cdn.prod.website-files.com/696cc6f023301bd42943b0ec%2F696fa7efbc1c07c319f13b21_0_Streeterville_Skyline_1280x720_mp4.mp4"
              type="video/mp4"
            />
          </video>
          {/* Light dark tint only for text legibility, no gradient */}
          <div className="absolute inset-0 bg-black/35" />
        </div>

        <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-8 items-end relative z-10">
          {/* Left Headline Block */}
          <div className="lg:col-span-7 flex flex-col items-start text-left">
            <h2 className="text-3xl sm:text-5xl lg:text-6xl font-normal font-serif text-white leading-[1.15] mb-6 max-w-xl">
              Insights shaping today&apos;s GCC relocation landscape
            </h2>
            <p className="text-sm md:text-base text-slate-200 leading-relaxed font-sans max-w-lg mb-8">
              We provide real-time budget forecasting and step-by-step qualification checks for decision-makers, institutions, and expat families.
            </p>
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-white border-b-2 border-white hover:border-[#C9A24B] hover:text-[#C9A24B] pb-1 transition-all"
            >
              <span>Read Latest Insights</span>
              <span>&rarr;</span>
            </Link>
          </div>

          {/* Right Pill Chips Block */}
          <div className="lg:col-span-5 flex flex-col items-start lg:items-end text-left lg:text-right">
            <span className="text-xs font-extrabold uppercase tracking-widest text-slate-200 mb-4 block">
              INTERACTIVE INDICES
            </span>
            <div className="flex flex-wrap gap-2.5 justify-start lg:justify-end max-w-md">
              {[
                "Cost of Living Indices",
                "Visa Qualification Check",
                "Live Currency Conversion",
                "Degree Attestation Workflow"
              ].map((chip, i) => (
                <span
                  key={i}
                  className="px-4 py-2.5 rounded-full bg-white/20 hover:bg-[#C9A24B] hover:text-slate-950 text-white border border-white/30 text-xs font-bold transition-all backdrop-blur-md cursor-pointer shadow-md"
                >
                  {chip}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 7. INTERACTIVE CALCULATOR SECTION - Grounded Dark Navy */}
      <section className="py-24 px-4 md:px-8 bg-[#0B1F3A] text-white border-b border-white/10 relative overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <CostOfLivingCalculator />
        </div>
      </section>

      {/* 7. GCC COUNTRY EXPLORER - Warm Sand Background */}
      <section className="py-24 px-4 md:px-8 bg-[#FAF9F6] border-b border-slate-200/60">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-xl mx-auto mb-16">
            <span className="text-[#C9A24B] text-xs font-bold uppercase tracking-widest">Regional Hubs</span>
            <h2 className="text-3xl md:text-4xl font-bold font-serif text-[#0B1F3A] mt-2">Explore GCC Countries</h2>
            <p className="text-slate-500 text-xs mt-3 leading-relaxed font-semibold">
              Deep-dive into cost guidelines, leading industries, schooling levels, and residency parameters for each destination.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {countriesData.map((country) => (
              <Link
                key={country.id}
                href={`/countries/${country.id}`}
                className="group bg-white border border-slate-200/70 hover:border-[#C9A24B]/40 rounded-2xl p-6 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 hover:shadow-xl shadow-sm text-left"
              >
                <div>
                  <div className="flex justify-between items-start gap-4 mb-4">
                    <div className="flex items-center gap-3">
                      <Image
                        src={`https://flagcdn.com/w80/${country.flag}.png`}
                        alt={country.name}
                        width={32}
                        height={20}
                        className="rounded-sm object-cover shadow border border-slate-200"
                      />
                      <div>
                        <h3 className="font-bold text-[#0B1F3A] group-hover:text-[#C9A24B] transition-colors text-base font-serif">
                          {country.id === "uae" ? "United Arab Emirates" : country.name}
                        </h3>
                        <p className="text-[10px] text-slate-500 font-semibold mt-0.5">Capital: {country.capital}</p>
                      </div>
                    </div>
                    <span className="text-[10px] font-bold text-[#8E6D24] bg-[#C9A24B]/10 px-2 py-0.5 rounded">
                      {country.currencyCode}
                    </span>
                  </div>

                  <p className="text-xs text-slate-500 leading-relaxed mb-6 italic">
                    &ldquo;{country.hook}&rdquo;
                  </p>
                </div>

                <div className="flex items-center justify-between text-xs font-bold text-cyan-650 border-t border-slate-100 pt-4 mt-auto">
                  <span>View Country Profile</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 8. INITIATIVE MARQUEE & ARCHITECTURE FEATURE SECTION - Tailored to GCC */}
      <div className="w-full bg-[#fffc5e] py-4 border-y border-slate-950/10 overflow-hidden relative select-none">
        <div className="animate-marquee whitespace-nowrap flex items-center gap-12 text-2xl sm:text-4xl md:text-5xl font-normal font-serif text-[#0B1F3A] tracking-tight">
          {[...Array(6)].map((_, idx) => (
            <div key={idx} className="flex items-center gap-12">
              <span>How can we accelerate your GCC expansion &amp; relocation?</span>
              <span className="text-[#C9A24B] font-sans font-bold">—</span>
            </div>
          ))}
        </div>
      </div>

      <section className="relative w-full min-h-[80vh] lg:min-h-[85vh] flex flex-col justify-between p-8 sm:p-16 lg:p-24 bg-[#0B1F3A] text-white border-b border-white/10 overflow-hidden text-left">
        {/* Architecture Skyscraper Background Image */}
        <div className="absolute inset-0 z-0 overflow-hidden">
          <Image
            src="/images/gcc_initiative_architecture.png"
            alt="Modern Skyscraper Architecture"
            fill
            className="object-cover opacity-55 scale-105 pointer-events-none"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/50 to-transparent" />
        </div>

        {/* Top Content: Main Serif Headline */}
        <div className="relative z-10 max-w-4xl pt-8">
          <h2 className="text-4xl sm:text-6xl md:text-7xl font-normal font-serif text-white leading-[1.1] tracking-tight">
            Partner with the leading advisory firm transforming GCC relocation &amp; business expansion
          </h2>
        </div>

        {/* Bottom Content: Yellow Slashes, Paragraph Description & Action CTA */}
        <div className="relative z-10 max-w-xl pt-16 mt-auto">
          <div className="text-[#C9A24B] tracking-widest font-extrabold text-sm mb-4">///////</div>
          <p className="text-xs sm:text-sm text-slate-200 leading-relaxed font-sans mb-8">
            Whether you&apos;re establishing a regional corporate headquarters in Riyadh, securing Golden Visas in Dubai, or navigating Ministry attestation in Doha, we provide end-to-end advisory across all 6 Gulf states.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-white border-b-2 border-white hover:border-[#C9A24B] hover:text-[#C9A24B] pb-1 transition-all"
          >
            <span>Start Your GCC Expansion</span>
            <span>&rarr;</span>
          </Link>
        </div>
      </section>

      {/* 9. POLICY TRENDS & GCC RELOCATION INSIGHTS GRID - Tailored to GCC */}
      <section className="py-24 px-4 md:px-8 bg-[#FAF9F6] border-b border-slate-200/60 text-left">
        <div className="max-w-7xl mx-auto flex flex-col gap-12">
          {/* Header Block */}
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
            <div>
              <div className="text-[#C9A24B] tracking-widest font-extrabold text-sm mb-4">///////</div>
              <h2 className="text-3xl sm:text-5xl font-normal font-serif text-[#0B1F3A] leading-[1.2] max-w-2xl">
                Examining the current trends shaping GCC relocation &amp; corporate entry.
              </h2>
            </div>

            <Link
              href="/projects"
              className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#0B1F3A] border-b-2 border-[#0B1F3A] hover:border-[#C9A24B] hover:text-[#C9A24B] pb-1 transition-all shrink-0"
            >
              <span>Read All Insights</span>
              <span>&rarr;</span>
            </Link>
          </div>

          {/* 4-Grid Article Container */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-slate-200 border border-slate-200 rounded-3xl overflow-hidden shadow-sm">
            {/* Article 1 */}
            <div className="bg-white p-8 sm:p-12 flex flex-col justify-between group hover:bg-slate-50/50 transition-colors">
              <div>
                <div className="relative w-full h-52 sm:h-64 rounded-2xl overflow-hidden mb-6 border border-slate-200/60 shadow-sm">
                  <Image
                    src="/images/golden_visa_card.png"
                    alt="Golden Visa Certificate and Residency Card"
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <span className="text-xs text-slate-400 font-semibold mb-4 block">Jan 22, 2026</span>
                <h3 className="text-xl sm:text-2xl font-normal font-serif text-[#0B1F3A] group-hover:text-[#C9A24B] transition-colors leading-snug mb-4">
                  Navigating 2026 GCC Golden Visa regulations &amp; residency compliance
                </h3>
                <p className="text-xs sm:text-sm text-slate-500 leading-relaxed font-sans">
                  Long-term residency frameworks have evolved across the UAE, Saudi Arabia, and Qatar. Learn how high-net-worth investors and executives secure multi-year visas with total regulatory clarity.
                </p>
              </div>
            </div>

            {/* Article 2 */}
            <div className="bg-white p-8 sm:p-12 flex flex-col justify-between group hover:bg-slate-50/50 transition-colors">
              <div>
                <div className="relative w-full h-52 sm:h-64 rounded-2xl overflow-hidden mb-6 border border-slate-200/60 shadow-sm">
                  <Image
                    src="/images/gcc_corporate_boardroom.png"
                    alt="GCC Corporate Incorporation Boardroom"
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <span className="text-xs text-slate-400 font-semibold mb-4 block">Jan 22, 2026</span>
                <h3 className="text-xl sm:text-2xl font-normal font-serif text-[#0B1F3A] group-hover:text-[#C9A24B] transition-colors leading-snug mb-4">
                  Mainland vs Free Zone incorporation across Saudi Arabia and UAE
                </h3>
                <p className="text-xs sm:text-sm text-slate-500 leading-relaxed font-sans">
                  Selecting the optimal corporate structure requires balancing regional ownership rules, tax treaties, and commercial expansion goals across Riyadh, Dubai, and Abu Dhabi.
                </p>
              </div>
            </div>

            {/* Article 3 */}
            <div className="bg-white p-8 sm:p-12 flex flex-col justify-between group hover:bg-slate-50/50 transition-colors">
              <div>
                <div className="relative w-full h-52 sm:h-64 rounded-2xl overflow-hidden mb-6 border border-slate-200/60 shadow-sm">
                  <Image
                    src="/images/degree_attestation_doc.png"
                    alt="Degree Diploma Attestation and MEA Apostille"
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <span className="text-xs text-slate-400 font-semibold mb-4 block">Jan 22, 2026</span>
                <h3 className="text-xl sm:text-2xl font-normal font-serif text-[#0B1F3A] group-hover:text-[#C9A24B] transition-colors leading-snug mb-4">
                  Navigating degree attestation &amp; Ministry equivalency in Qatar and Kuwait
                </h3>
                <p className="text-xs sm:text-sm text-slate-500 leading-relaxed font-sans">
                  Academic credential verification is critical for executive work permits. We examine streamlined workflows for international degree equivalency and embassy legalization.
                </p>
              </div>
            </div>

            {/* Article 4 */}
            <div className="bg-white p-8 sm:p-12 flex flex-col justify-between group hover:bg-slate-50/50 transition-colors">
              <div>
                <div className="relative w-full h-52 sm:h-64 rounded-2xl overflow-hidden mb-6 border border-slate-200/60 shadow-sm">
                  <Image
                    src="/images/cross_border_banking.png"
                    alt="Cross Border Corporate Banking Desk"
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <span className="text-xs text-slate-400 font-semibold mb-4 block">Jan 22, 2026</span>
                <h3 className="text-xl sm:text-2xl font-normal font-serif text-[#0B1F3A] group-hover:text-[#C9A24B] transition-colors leading-snug mb-4">
                  Cross-border corporate banking &amp; currency management for GCC entities
                </h3>
                <p className="text-xs sm:text-sm text-slate-500 leading-relaxed font-sans">
                  Establishing operational bank accounts and navigating multi-currency flows between USD, AED, SAR, and INR requires proven institutional compliance frameworks.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 8. TESTIMONIALS - Exact Civitas Layout (Pure White Background + People Portrait Cards) */}
      <section className="py-24 px-4 md:px-8 bg-white border-b border-slate-200/60 text-left">
        <div className="max-w-7xl mx-auto flex flex-col gap-12">
          {/* Top Header Block */}
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
            <div>
              <div className="text-[#C9A24B] tracking-widest font-extrabold text-sm mb-2">///////</div>
              <span className="text-slate-500 text-xs font-extrabold uppercase tracking-widest block mb-2">
                Leadership & Trust Verified by Expatriates
              </span>
              <h2 className="text-3xl sm:text-5xl font-normal font-serif text-[#0B1F3A] leading-[1.2] max-w-2xl">
                Relocation relies on people with deep regional understanding.
              </h2>
            </div>

            <Link
              href="/reviews"
              className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#0B1F3A] border-b-2 border-[#0B1F3A] hover:border-[#C9A24B] hover:text-[#C9A24B] pb-1 transition-all shrink-0"
            >
              <span>View All Verified Reviews</span>
              <span>&rarr;</span>
            </Link>
          </div>

          {/* 3 People Portrait Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {featuredReviews.map((rev, idx) => (
              <div
                key={idx}
                className="relative w-full h-[460px] sm:h-[500px] rounded-3xl overflow-hidden shadow-2xl group border border-slate-200"
              >
                {/* Background Person Portrait Photograph */}
                <Image
                  src={rev.image}
                  alt={rev.name}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-700"
                />

                {/* Dark Gradient Overlay for High Contrast Text */}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/60 to-transparent" />

                {/* Card Content Overlay */}
                <div className="absolute inset-0 p-6 sm:p-8 flex flex-col justify-end text-white text-left z-10">
                  <div className="flex justify-between items-center mb-3">
                    <div className="flex items-center gap-2 bg-white/10 backdrop-blur-md px-3 py-1 rounded-full border border-white/20">
                      <Image
                        src={`https://flagcdn.com/w80/${rev.flag}.png`}
                        alt={rev.country}
                        width={18}
                        height={12}
                        className="rounded-sm object-cover border border-white/20"
                      />
                      <span className="text-[10px] font-bold text-white uppercase">{rev.country}</span>
                    </div>
                    <div className="flex gap-1">
                      {[...Array(rev.rating)].map((_, i) => (
                        <Star key={i} className="w-3.5 h-3.5 fill-yellow-400 text-yellow-400" />
                      ))}
                    </div>
                  </div>

                  <p className="text-xs sm:text-sm text-slate-200 leading-relaxed font-sans italic mb-4">
                    &ldquo;{rev.text}&rdquo;
                  </p>

                  <div className="pt-3 border-t border-white/15">
                    <h3 className="font-extrabold text-base tracking-wider font-serif text-[#FAF9F6]">
                      {rev.name}
                    </h3>
                    <p className="text-[11px] text-[#C9A24B] font-bold uppercase tracking-widest mt-0.5">
                      {rev.role}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 9. COUNTRY FLAG MARQUEE - Grounded Dark Navy Section */}
      <CountryMarquee />

      {/* 10. FOOTER - Deep Navy Background */}
      <Footer />
      <StickyCTAs />
    </>
  );
}
