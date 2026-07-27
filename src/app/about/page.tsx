import React from "react";
import Image from "next/image";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import StickyCTAs from "@/components/StickyCTAs";
import { ShieldCheck, Users, Landmark, Award, MapPin } from "lucide-react";

export default function About() {
  const stats = [
    { label: "Founded", value: "2009" },
    { label: "Offices", value: "Jaipur (HQ) & Gulf Partners" },
    { label: "Staff members", value: "25+ On-ground Officers" },
    { label: "Cases Solved", value: "10,000+" }
  ];

  return (
    <>
      <Navbar />

      {/* Hero Header - Warm Sand */}
      <section className="bg-gradient-to-b from-[#F3F0E6] to-[#FAF9F6] pt-36 md:pt-40 pb-20 px-4 md:px-8 border-b border-slate-200/50 relative">
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <span className="text-[#C9A24B] text-xs font-bold uppercase tracking-widest">Our Legacy</span>
          <h1 className="text-4xl md:text-5xl font-bold font-serif text-[#0B1F3A] mt-2">
            About ALL GCC
          </h1>
          <p className="text-slate-500 text-sm md:text-base mt-4 leading-relaxed max-w-2xl mx-auto font-medium">
            Providing reliable and professional relocation support, visa services, business advisory, and labor placements for the Gulf Cooperation Council region.
          </p>
        </div>
      </section>

      {/* Photorealistic Dual Image Showcase Banner */}
      <section className="py-12 px-4 md:px-8 bg-[#FAF9F6] border-b border-slate-200/40">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="relative w-full h-72 sm:h-96 rounded-3xl overflow-hidden shadow-xl border border-slate-200/80 group">
            <Image
              src="/images/jaipur_hq_operations.png"
              alt="Jaipur HQ Document Processing Operations"
              fill
              className="object-cover group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent flex flex-col justify-end p-6 text-white text-left">
              <span className="text-xs font-bold text-[#C9A24B] uppercase tracking-wider">Jaipur Administrative HQ</span>
              <p className="text-lg font-serif font-bold">MEA Attestation & Apostille Desk</p>
            </div>
          </div>

          <div className="relative w-full h-72 sm:h-96 rounded-3xl overflow-hidden shadow-xl border border-slate-200/80 group">
            <Image
              src="/images/gcc_advisory_desk.png"
              alt="Client Onboarding Advisory Desk in Dubai"
              fill
              className="object-cover group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent flex flex-col justify-end p-6 text-white text-left">
              <span className="text-xs font-bold text-[#C9A24B] uppercase tracking-wider">Regional Advisory Desk</span>
              <p className="text-lg font-serif font-bold">Client Onboarding & Executive Guidance</p>
            </div>
          </div>
        </div>
      </section>

      {/* Core Background & Jaipur Focus */}
      <section className="py-20 px-4 md:px-8 bg-[#FAF9F6]">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 flex flex-col gap-5 text-left">
            <h2 className="text-2xl md:text-3xl font-bold font-serif text-[#0B1F3A]">
              Simplifying the Move to the Gulf
            </h2>
            <p className="text-xs text-slate-500 leading-relaxed font-semibold">
              Moving to another country or expanding operations overseas is one of the most critical decisions an individual or business can make. Founded in 2009, GCC was formed to remove the bureaucratic hurdles and regulatory complexities of navigating the Gulf Cooperation Council (GCC) state structures.
            </p>
            <p className="text-xs text-slate-500 leading-relaxed font-semibold">
              We operate a central administrative hub located in **Jaipur, Rajasthan (Malviya Nagar)**, housing our document translation, attestation, and client onboarding desk. By coordinating directly with partner agencies in Dubai, Riyadh, Doha, Kuwait, Manama, and Muscat, we offer seamless operations at a fraction of standard administrative overhead.
            </p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">
              {stats.map((stat, i) => (
                <div key={i} className="bg-white border border-slate-200/60 rounded-xl p-4 text-center shadow-sm">
                  <div className="text-xl font-bold text-cyan-600 font-serif">{stat.value}</div>
                  <div className="text-[10px] text-slate-400 font-bold uppercase mt-1">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 flex flex-col gap-4 bg-white border border-slate-200/60 p-6 rounded-2xl relative shadow-lg text-left">
            <div className="absolute top-4 right-4 text-[#C9A24B] bg-[#C9A24B]/10 p-2 rounded-lg">
              <MapPin className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-[#0B1F3A] font-serif text-lg">Jaipur Operations Center</h3>
            <p className="text-xs text-slate-500 leading-relaxed font-semibold">
              Our state-of-the-art office in Jaipur handles all secure document storage, Ministry of External Affairs (MEA) attestation stampings, and apostille coordinates.
            </p>
            <div className="border-t border-slate-100 pt-4 flex flex-col gap-2.5 text-xs text-slate-600 font-bold">
              <p>&middot; **Location**: Malviya Nagar, Jaipur, RJ, India</p>
              <p>&middot; **Primary Scope**: Global Document Attestation & Client Advisory</p>
              <p>&middot; **Working Hours**: Monday to Sunday, 8 AM - 8 PM</p>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-20 px-4 md:px-8 bg-[#F3F0E6]/30 border-t border-slate-200/50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-xl mx-auto mb-16">
            <span className="text-[#C9A24B] text-xs font-bold uppercase tracking-widest">Our Foundation</span>
            <h2 className="text-2xl md:text-3xl font-bold font-serif text-[#0B1F3A] mt-2">Core Principles</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white border border-slate-200/60 rounded-2xl p-6 flex flex-col gap-3 shadow-sm text-left">
              <div className="w-10 h-10 rounded-xl bg-cyan-50 text-cyan-600 flex items-center justify-center border border-cyan-100">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <h3 className="font-bold text-[#0B1F3A] font-serif">Absolute Integrity</h3>
              <p className="text-xs text-slate-500 leading-relaxed">
                Relocation paperwork involves sensitive personal details. We sign bilateral NDAs and utilize encrypted document management procedures to keep all files private.
              </p>
            </div>
            <div className="bg-white border border-slate-200/60 rounded-2xl p-6 flex flex-col gap-3 shadow-sm text-left">
              <div className="w-10 h-10 rounded-xl bg-cyan-50 text-cyan-600 flex items-center justify-center border border-cyan-100">
                <Users className="w-5 h-5" />
              </div>
              <h3 className="font-bold text-[#0B1F3A] font-serif">Expatriate Care</h3>
              <p className="text-xs text-slate-500 leading-relaxed">
                We believe relocation is not just about visas. We provide details on cost of living, top schools, healthcare pricing, and cultural expectations to make settlement smooth.
              </p>
            </div>
            <div className="bg-white border border-slate-200/60 rounded-2xl p-6 flex flex-col gap-3 shadow-sm text-left">
              <div className="w-10 h-10 rounded-xl bg-cyan-50 text-cyan-600 flex items-center justify-center border border-cyan-100">
                <Landmark className="w-5 h-5" />
              </div>
              <h3 className="font-bold text-[#0B1F3A] font-serif">Regulatory Focus</h3>
              <p className="text-xs text-slate-500 leading-relaxed">
                GCC rules change frequently. Our compliance desk tracks developments in Golden Visas, corporate partner requirements, and regional tax registrations on a daily basis.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Comprehensive Regional Destination Information: Dubai & The 6 GCC States */}
      <section className="py-24 px-4 md:px-8 bg-[#FAF9F6] border-t border-slate-200/60 text-left">
        <div className="max-w-7xl mx-auto flex flex-col gap-16">
          <div className="max-w-3xl">
            <span className="text-[#C9A24B] text-xs font-bold uppercase tracking-widest">Regional Knowledge</span>
            <h2 className="text-3xl sm:text-4xl font-serif font-bold text-[#0B1F3A] mt-2">
              Understanding Dubai &amp; The 6 GCC Destination Markets
            </h2>
            <p className="text-slate-500 text-xs sm:text-sm mt-3 leading-relaxed font-medium">
              Each Gulf Cooperation Council member state presents distinct commercial frameworks, visa regulations, tax treaties, and lifestyle profiles.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Dubai & UAE */}
            <div className="bg-white border border-slate-200/60 rounded-3xl p-8 shadow-sm hover:shadow-xl transition-all flex flex-col justify-between">
              <div>
                <div className="relative w-full h-56 rounded-2xl overflow-hidden mb-6 border border-slate-200/50">
                  <Image
                    src="/images/dubai_skyline_hero.png"
                    alt="Dubai Marina & Burj Khalifa Skyline"
                    fill
                    className="object-cover"
                  />
                  <div className="absolute top-4 left-4 bg-[#0B1F3A]/90 text-white text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded-full border border-white/20">
                    United Arab Emirates (UAE)
                  </div>
                </div>
                <h3 className="text-xl font-bold font-serif text-[#0B1F3A] mb-3">
                  Dubai — Global Business &amp; Innovation Capital
                </h3>
                <p className="text-xs text-slate-500 leading-relaxed font-medium mb-4">
                  Dubai stands as the primary trade gateway of the Middle East, offering over 40 specialized Free Zone jurisdictions (including DIFC, IFZA, DAFZA, and DMCC) alongside Mainland commercial licensing. 
                </p>
                <div className="bg-slate-50 border border-slate-200/60 p-4 rounded-xl flex flex-col gap-2 text-xs text-slate-700 font-semibold">
                  <p>&bull; **10-Year Golden Visas**: Granted to real estate investors, tech founders, and executives.</p>
                  <p>&bull; **Tax Regime**: 0% Personal Income Tax; 9% Corporate Tax with Free Zone qualifying exemptions.</p>
                  <p>&bull; **Currency**: AED (Fixed peg 1 USD = 3.6725 AED).</p>
                </div>
              </div>
            </div>

            {/* Saudi Arabia */}
            <div className="bg-white border border-slate-200/60 rounded-3xl p-8 shadow-sm hover:shadow-xl transition-all flex flex-col justify-between">
              <div>
                <div className="relative w-full h-56 rounded-2xl overflow-hidden mb-6 border border-slate-200/50">
                  <Image
                    src="/images/riyadh_business_hub.png"
                    alt="Riyadh KAFD Financial District"
                    fill
                    className="object-cover"
                  />
                  <div className="absolute top-4 left-4 bg-[#0B1F3A]/90 text-white text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded-full border border-white/20">
                    Kingdom of Saudi Arabia (KSA)
                  </div>
                </div>
                <h3 className="text-xl font-bold font-serif text-[#0B1F3A] mb-3">
                  Saudi Arabia — Vision 2030 Transformation
                </h3>
                <p className="text-xs text-slate-500 leading-relaxed font-medium mb-4">
                  The largest economy in the Arab world, Saudi Arabia is driving giga-projects across Riyadh, Jeddah, and NEOM. Multinational companies relocating regional headquarters benefit from 30-year corporate tax incentives under RHQ licensing.
                </p>
                <div className="bg-slate-50 border border-slate-200/60 p-4 rounded-xl flex flex-col gap-2 text-xs text-slate-700 font-semibold">
                  <p>&bull; **RHQ Mandate**: Regional Headquarters program in Riyadh with zero corporate tax for 30 years.</p>
                  <p>&bull; **Employment Rules**: Managed via Ministry of Human Resources Qiwa portal compliance.</p>
                  <p>&bull; **Currency**: SAR (Fixed peg 1 USD = 3.75 SAR).</p>
                </div>
              </div>
            </div>

            {/* Qatar */}
            <div className="bg-white border border-slate-200/60 rounded-3xl p-8 shadow-sm hover:shadow-xl transition-all flex flex-col justify-between">
              <div>
                <div className="relative w-full h-56 rounded-2xl overflow-hidden mb-6 border border-slate-200/50">
                  <Image
                    src="/images/qatar_doha_skyline.png"
                    alt="Doha Qatar Skyline West Bay"
                    fill
                    className="object-cover"
                  />
                  <div className="absolute top-4 left-4 bg-[#0B1F3A]/90 text-white text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded-full border border-white/20">
                    State of Qatar
                  </div>
                </div>
                <h3 className="text-xl font-bold font-serif text-[#0B1F3A] mb-3">
                  Qatar — High-Income Energy &amp; Academic Center
                </h3>
                <p className="text-xs text-slate-500 leading-relaxed font-medium mb-4">
                  Doha features world-class infrastructure in West Bay and Education City. Commercial entry is facilitated through the Qatar Financial Centre (QFC) and Qatar Free Zones Authority (QFZA).
                </p>
                <div className="bg-slate-50 border border-slate-200/60 p-4 rounded-xl flex flex-col gap-2 text-xs text-slate-700 font-semibold">
                  <p>&bull; **Residency**: Real estate permanent residency options in Lusail &amp; Pearl-Qatar.</p>
                  <p>&bull; **Education**: Branch campuses of leading global universities in Education City.</p>
                  <p>&bull; **Currency**: QAR (Fixed peg 1 USD = 3.64 QAR).</p>
                </div>
              </div>
            </div>

            {/* Kuwait, Bahrain, Oman */}
            <div className="bg-white border border-slate-200/60 rounded-3xl p-8 shadow-sm hover:shadow-xl transition-all flex flex-col justify-between">
              <div>
                <div className="relative w-full h-56 rounded-2xl overflow-hidden mb-6 border border-slate-200/50">
                  <Image
                    src="/images/gcc_corporate_boardroom.png"
                    alt="Kuwait Bahrain Oman Financial Hubs"
                    fill
                    className="object-cover"
                  />
                  <div className="absolute top-4 left-4 bg-[#0B1F3A]/90 text-white text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded-full border border-white/20">
                    Kuwait &bull; Bahrain &bull; Oman
                  </div>
                </div>
                <h3 className="text-xl font-bold font-serif text-[#0B1F3A] mb-3">
                  Kuwait, Bahrain &amp; Oman — Specialized Markets
                </h3>
                <p className="text-xs text-slate-500 leading-relaxed font-medium mb-4">
                  Kuwait holds the world&apos;s strongest currency (KWD), Bahrain serves as the long-standing FinTech &amp; banking capital with Golden Residency options, while Oman leads regional green energy investments.
                </p>
                <div className="bg-slate-50 border border-slate-200/60 p-4 rounded-xl flex flex-col gap-2 text-xs text-slate-700 font-semibold">
                  <p>&bull; **Bahrain**: FinTech Bay &amp; 10-Year Golden Residency for investors.</p>
                  <p>&bull; **Oman**: Green Hydrogen hubs in Sohar &amp; Muscat coastal trade zones.</p>
                  <p>&bull; **Kuwait**: Oil-rich economy with high purchasing power indices.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
      <StickyCTAs />
    </>
  );
}
