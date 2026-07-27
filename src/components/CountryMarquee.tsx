"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { countriesData } from "@/data/countries";

export default function CountryMarquee() {
  const doubleCountries = [...countriesData, ...countriesData, ...countriesData, ...countriesData];

  return (
    <section className="py-24 px-4 md:px-8 bg-[#0B1F3A] text-white border-t border-b border-white/10 relative overflow-hidden text-left">
      {/* Top Header Block */}
      <div className="max-w-7xl mx-auto mb-16 flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
        <div>
          <span className="text-[#C9A24B] text-xs font-extrabold uppercase tracking-widest block mb-2">
            Sovereign Coverage
          </span>
          <h2 className="text-3xl sm:text-5xl font-normal font-serif text-white leading-tight">
            Trusted across all 6 Sovereign GCC Nations
          </h2>
        </div>
        <Link
          href="/countries"
          className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-white border-b-2 border-white hover:border-[#C9A24B] hover:text-[#C9A24B] pb-1 transition-all shrink-0"
        >
          <span>Partner With Us Today</span>
          <span>&rarr;</span>
        </Link>
      </div>

      {/* Row 1: Infinite Marquee Left */}
      <div className="w-full overflow-hidden mb-6">
        <div className="animate-marquee whitespace-nowrap flex items-center gap-6">
          {doubleCountries.map((c, idx) => (
            <Link
              key={`row1-${c.id}-${idx}`}
              href={`/countries/${c.id}`}
              className="inline-flex items-center gap-4 bg-white/5 hover:bg-white/10 border border-white/10 hover:border-[#C9A24B]/60 p-5 rounded-2xl transition-all duration-300 group shrink-0 min-w-[280px] shadow-lg"
            >
              <Image
                src={`https://flagcdn.com/w160/${c.flag}.png`}
                alt={c.name}
                width={48}
                height={32}
                className="rounded-md object-cover shadow border border-white/10 group-hover:scale-105 transition-transform"
              />
              <div className="text-left">
                <h4 className="font-bold text-white group-hover:text-[#C9A24B] transition-colors text-sm font-serif">
                  {c.id === "uae" ? "United Arab Emirates" : c.name}
                </h4>
                <p className="text-[11px] text-slate-400 font-semibold mt-0.5">
                  {c.capital} • {c.currencyCode}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* Row 2: Infinite Marquee Right (Reverse Direction) */}
      <div className="w-full overflow-hidden">
        <div className="animate-marquee-reverse whitespace-nowrap flex items-center gap-6">
          {doubleCountries.map((c, idx) => (
            <Link
              key={`row2-${c.id}-${idx}`}
              href={`/countries/${c.id}`}
              className="inline-flex items-center gap-4 bg-white/5 hover:bg-white/10 border border-white/10 hover:border-[#C9A24B]/60 p-5 rounded-2xl transition-all duration-300 group shrink-0 min-w-[280px] shadow-lg"
            >
              <Image
                src={`https://flagcdn.com/w160/${c.flag}.png`}
                alt={c.name}
                width={48}
                height={32}
                className="rounded-md object-cover shadow border border-white/10 group-hover:scale-105 transition-transform"
              />
              <div className="text-left">
                <h4 className="font-bold text-white group-hover:text-[#C9A24B] transition-colors text-sm font-serif">
                  {c.id === "uae" ? "United Arab Emirates" : c.name}
                </h4>
                <p className="text-[11px] text-slate-400 font-semibold mt-0.5">
                  {c.capital} • {c.currencyCode}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
