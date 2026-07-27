"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import StickyCTAs from "@/components/StickyCTAs";
import CountryComparison from "@/components/CountryComparison";
import { countriesData } from "@/data/countries";
import { Globe, ArrowRight, Check } from "lucide-react";

export default function CountriesHub() {
  const countryCoverMap: Record<string, string> = {
    "uae": "/images/dubai_skyline_hero.png",
    "saudi-arabia": "/images/riyadh_business_hub.png",
    "qatar": "/images/qatar_doha_skyline.png",
    "kuwait": "/images/gcc_initiative_architecture.png",
    "bahrain": "/images/gcc_corporate_boardroom.png",
    "oman": "/images/gcc_advisory_desk.png"
  };

  return (
    <>
      <Navbar />

      {/* Hero Header - Warm Sand */}
      <section className="bg-gradient-to-b from-[#F3F0E6] to-[#FAF9F6] pt-36 md:pt-40 pb-20 px-4 md:px-8 border-b border-slate-200/50 relative">
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <span className="text-[#C9A24B] text-xs font-bold uppercase tracking-widest flex justify-center items-center gap-2">
            <Globe className="w-4 h-4 text-[#C9A24B]" />
            Gulf Cooperation Council
          </span>
          <h1 className="text-4xl md:text-5xl font-bold font-serif text-[#0B1F3A] mt-2">
            GCC Country Hub
          </h1>
          <p className="text-slate-500 text-sm md:text-base mt-4 leading-relaxed max-w-2xl mx-auto font-medium">
            Deep comparisons and resource indices for UAE, Saudi Arabia, Qatar, Kuwait, Bahrain, and Oman. Analyze cost structures, licensing rules, and visa residency guidelines.
          </p>
        </div>
      </section>

      {/* Country Navigation Cards Grid */}
      <section className="py-20 px-4 md:px-8 bg-[#FAF9F6]">
        <div className="max-w-7xl mx-auto flex flex-col gap-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {countriesData.map((c) => {
              const coverImg = countryCoverMap[c.id] || "/images/dubai_skyline_hero.png";
              return (
                <div
                  key={c.id}
                  className="bg-white border border-slate-200/60 rounded-3xl p-6 flex flex-col justify-between hover:border-[#C9A24B]/30 hover:shadow-xl transition-all shadow-sm group text-left overflow-hidden"
                >
                  <div>
                    {/* Photorealistic Country Cover Image */}
                    <div className="relative w-full h-48 rounded-2xl overflow-hidden mb-5 border border-slate-200/50 shadow-inner">
                      <Image
                        src={coverImg}
                        alt={c.name}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-700"
                      />
                    </div>

                    <div className="flex justify-between items-start gap-4 mb-4">
                      <div className="flex items-center gap-2.5">
                        <Image
                          src={`https://flagcdn.com/w80/${c.flag}.png`}
                          alt={c.name}
                          width={28}
                          height={18}
                          className="rounded-sm shadow border border-slate-200"
                        />
                        <h3 className="font-bold text-[#0B1F3A] group-hover:text-[#C9A24B] transition-colors text-base">
                          {c.name}
                        </h3>
                      </div>
                      <span className="text-[10px] font-bold text-[#8E6D24] bg-[#C9A24B]/10 px-2 py-0.5 rounded">
                        {c.currencyCode}
                      </span>
                    </div>

                    <p className="text-xs text-slate-500 mt-2 italic mb-6 leading-relaxed">
                      &ldquo;{c.hook}&rdquo;
                    </p>

                    <div className="flex flex-col gap-2.5 text-xs text-slate-650 border-t border-slate-100 pt-4 mb-6 font-semibold">
                      <div className="flex justify-between">
                        <span className="text-slate-400 font-bold uppercase text-[9px]">Capital</span>
                        <span className="text-slate-800">{c.capital}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-400 font-bold uppercase text-[9px]">Currency Code</span>
                        <span className="text-slate-800">{c.currencyCode} (1 USD &approx; {c.usdRate})</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-400 font-bold uppercase text-[9px]">Industries</span>
                        <span className="truncate max-w-[150px] text-slate-800" title={c.industries.join(", ")}>{c.industries.slice(0, 2).join(", ")}</span>
                      </div>
                    </div>
                  </div>

                  <Link
                    href={`/countries/${c.id}`}
                    className="flex items-center justify-center gap-2 py-2.5 bg-slate-50 hover:bg-[#C9A24B]/10 hover:text-[#8E6D24] rounded-xl text-xs font-bold text-slate-700 border border-slate-200 hover:border-[#C9A24B]/20 transition-all mt-auto shadow-sm"
                  >
                    <span>Explore Detailed Profile</span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                  </Link>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Comparison Grid Component */}
      <section className="py-20 px-4 md:px-8 bg-[#F3F0E6]/30 border-t border-slate-200/50">
        <div className="max-w-7xl mx-auto">
          <CountryComparison />
        </div>
      </section>

      <Footer />
      <StickyCTAs />
    </>
  );
}
