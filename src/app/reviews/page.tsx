import React from "react";
import Image from "next/image";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import StickyCTAs from "@/components/StickyCTAs";
import { Star, Quote, ShieldCheck } from "lucide-react";

export default function Reviews() {
  const reviewsList = [
    {
      author: "Rajesh K. Patel",
      role: "Founder, Patel Tech Solutions",
      country: "UAE",
      flag: "ae",
      service: "Business Solutions",
      rating: 5,
      date: "May 2026",
      text: "Securing the Dubai holding license was extremely critical for our funding round. GCC's Jaipur operations compiled our MOA drafts and completed the apostilles in 4 days. Unmatched speed and absolute transparency regarding fees."
    },
    {
      author: "Mohammed Al-Harbi",
      role: "HR Director, Al-Harbi Logistics",
      country: "Saudi Arabia",
      flag: "sa",
      service: "Legal Services",
      rating: 5,
      date: "April 2026",
      text: "Their compliance guidance for Saudi Qiwa registration and labor contracts saved our HR team weeks of coordination. The templates provided are 100% compliant with the latest Ministry guidelines. Very professional legal support desk."
    },
    {
      author: "Elena Rostova",
      role: "Elena Rostova",
      country: "Qatar",
      flag: "qa",
      service: "Education Services",
      rating: 5,
      date: "March 2026",
      text: "Degree equivalency stamps can be a nightmare for expats. The Jaipur administrative center of GCC collected my diplomas, handled all MEA stampings and the Qatari Embassy attestations without any errors. Absolutely worth every rupee."
    },
    {
      author: "David Vance",
      role: "Senior Consultant",
      country: "Bahrain",
      flag: "bh",
      service: "Visa Services",
      rating: 5,
      date: "January 2026",
      text: "Sought guidance for the Bahrain Golden Residency Visa program based on real estate investment. The consultation was concise, objective, and realistic regarding timeline factors. Stamped within 3 weeks of file submission."
    },
    {
      author: "Sanjay Deshmukh",
      role: "Lead Engineer",
      country: "Oman",
      flag: "om",
      service: "Jobs Services",
      rating: 5,
      date: "December 2025",
      text: "Relocating to Muscat was simple thanks to their CV localization and contract review services. They helped me evaluate if the local basic salary offer was sufficient compared to Oman's cost of living index. Great family settling guidelines."
    },
    {
      author: "Priya Menon",
      role: "Parent",
      country: "Kuwait",
      flag: "kw",
      service: "Education Services",
      rating: 5,
      date: "November 2025",
      text: "Relocated from Mumbai to Hawalli. Sourced details regarding British curriculum school fees, transfer certificates, and health insurance guidelines from GCC. The information matches reality perfectly. Thank you!"
    }
  ];

  return (
    <>
      <Navbar />

      {/* Hero Header - Warm Sand */}
      <section className="bg-gradient-to-b from-[#F3F0E6] to-[#FAF9F6] pt-36 md:pt-40 pb-20 px-4 md:px-8 border-b border-slate-200/50 relative">
        <div className="max-w-4xl mx-auto text-center relative z-10 text-slate-800">
          <span className="text-[#C9A24B] text-xs font-bold uppercase tracking-widest">Client Voices</span>
          <h1 className="text-4xl md:text-5xl font-bold font-serif text-[#0B1F3A] mt-2">
            Client Reviews
          </h1>
          <p className="text-slate-500 text-sm md:text-base mt-4 leading-relaxed max-w-2xl mx-auto font-medium font-semibold">
            Read verified feedback from individuals, families, and businesses who utilized our GCC advisory and document coordination desks.
          </p>
        </div>
      </section>

      {/* Photorealistic Client Lifestyle Banner */}
      <section className="py-12 px-4 md:px-8 bg-[#FAF9F6] border-b border-slate-200/40">
        <div className="max-w-7xl mx-auto">
          <div className="relative w-full h-80 sm:h-96 rounded-3xl overflow-hidden shadow-xl border border-slate-200/80 group">
            <Image
              src="/images/luxury_gcc_lifestyle.png"
              alt="Relocated Expat Family in Dubai Marina"
              fill
              className="object-cover group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent flex flex-col justify-end p-8 text-white text-left">
              <span className="text-xs font-bold text-[#C9A24B] uppercase tracking-wider">Trusted Expatriate Onboarding</span>
              <h2 className="text-2xl sm:text-3xl font-serif font-bold mt-1">Empowering Families &amp; Founders Across the GCC</h2>
              <p className="text-xs sm:text-sm text-slate-200 mt-2 max-w-xl">Over 10,000 successful relocations, corporate incorporations, and Ministry attestation cases completed with 100% regulatory integrity.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Reviews Grid */}
      <section className="py-20 px-4 md:px-8 bg-[#FAF9F6]">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reviewsList.map((rev, i) => (
            <div
              key={i}
              className="bg-white border border-slate-200/60 rounded-2xl p-6 md:p-8 flex flex-col justify-between hover:border-[#C9A24B]/30 hover:shadow-lg transition-all duration-300 shadow-sm text-left"
            >
              <div>
                <div className="flex justify-between items-center mb-5">
                  <div className="flex gap-1">
                    {[...Array(rev.rating)].map((_, i) => (
                      <Star key={i} className="w-4.5 h-4.5 fill-yellow-500 text-yellow-500" />
                    ))}
                  </div>
                  <Quote className="w-6 h-6 text-[#C9A24B]/10 shrink-0" />
                </div>

                <p className="text-xs text-slate-550 leading-relaxed italic mb-6 font-semibold">
                  &ldquo;{rev.text}&rdquo;
                </p>
              </div>

              <div className="border-t border-slate-100 pt-4 mt-auto">
                <div className="flex justify-between items-start gap-4">
                  <div>
                    <span className="font-bold text-sm text-[#0B1F3A] block">{rev.author}</span>
                    <span className="text-[10px] text-slate-500 block mt-0.5 font-bold uppercase">{rev.role}</span>
                  </div>
                  <div className="flex flex-col items-end shrink-0">
                    <div className="flex items-center gap-1.5">
                      <Image
                        src={`https://flagcdn.com/w80/${rev.flag}.png`}
                        alt={rev.country}
                        width={18}
                        height={12}
                        className="rounded-sm border border-slate-250"
                      />
                      <span className="text-[10px] text-[#0B1F3A] font-bold uppercase">{rev.country}</span>
                    </div>
                    <span className="text-[9px] text-slate-400 mt-1 font-semibold">{rev.date}</span>
                  </div>
                </div>
                <div className="text-[9px] font-bold text-cyan-600 uppercase tracking-widest mt-3 flex items-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5 text-cyan-600" />
                  <span>Category: {rev.service}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <Footer />
      <StickyCTAs />
    </>
  );
}
