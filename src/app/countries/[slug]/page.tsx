import React from "react";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import StickyCTAs from "@/components/StickyCTAs";
import CostOfLivingCalculator from "@/components/CostOfLivingCalculator";
import ContactForm from "@/components/ContactForm";
import { countriesData } from "@/data/countries";
import { 
  Globe, Landmark, ShieldCheck, MapPin, Compass, Briefcase, 
  BookOpen, HeartPulse, GraduationCap, Building2, Terminal,
  Utensils, Users, Info, DollarSign, Calendar
} from "lucide-react";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return countriesData.map((c) => ({
    slug: c.id,
  }));
}

export default async function CountryDetail({ params }: PageProps) {
  const { slug } = await params;
  const country = countriesData.find((c) => c.id === slug);

  if (!country) {
    notFound();
  }

  return (
    <>
      <Navbar />

      {/* Hero Section - Warm Sand */}
      <section className="relative w-full pt-20 pb-16 bg-gradient-to-b from-[#F3F0E6] via-[#FAF9F6] to-[#FAF9F6] px-4 md:px-8 border-b border-slate-200/50 overflow-hidden text-slate-800">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,#0b1f3a03,transparent_50%)] pointer-events-none" />
        
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
          <div className="lg:col-span-8 flex flex-col items-start text-left">
            <div className="flex items-center gap-3 mb-5">
              <Image
                src={`https://flagcdn.com/w80/${country.flag}.png`}
                alt={`${country.name} flag`}
                width={36}
                height={24}
                className="rounded-sm shadow border border-slate-200"
              />
              <span className="text-[#C9A24B] text-xs font-bold uppercase tracking-widest">
                GCC Member Profile
              </span>
            </div>

            <h1 className="text-4xl md:text-5xl font-extrabold font-serif text-[#0B1F3A] tracking-tight leading-tight">
              {country.name}
            </h1>
            <p className="text-slate-500 text-sm md:text-base mt-4 leading-relaxed max-w-2xl font-medium">
              {country.hook}. Get verified operational information on setting up business, cost matrices, schooling structures, and relocation visas.
            </p>

            {/* Quick facts strip */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-10 pt-6 border-t border-slate-200/80 w-full">
              <div>
                <span className="text-[9px] uppercase tracking-wider text-slate-400 font-bold block">Capital City</span>
                <span className="text-[#0B1F3A] font-bold text-sm mt-1 block">{country.capital}</span>
              </div>
              <div>
                <span className="text-[9px] uppercase tracking-wider text-slate-400 font-bold block">Currency</span>
                <span className="text-[#0B1F3A] font-bold text-sm mt-1 block">
                  {country.currencyCode} <span className="text-[10px] text-slate-500 font-semibold">(&approx; {country.usdRate}/$)</span>
                </span>
              </div>
              <div>
                <span className="text-[9px] uppercase tracking-wider text-slate-400 font-bold block">Dial Code</span>
                <span className="text-[#0B1F3A] font-bold text-sm mt-1 block">{country.dialCode}</span>
              </div>
              <div>
                <span className="text-[9px] uppercase tracking-wider text-slate-400 font-bold block">Domain TLD</span>
                <span className="text-[#0B1F3A] font-bold text-sm mt-1 block">{country.domain}</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-4 flex flex-col gap-4.5 bg-white border border-slate-200/60 p-6 rounded-2xl shadow-sm text-left">
            <h3 className="font-bold text-[#0B1F3A] font-serif text-sm uppercase tracking-wider">Quick Metrics</h3>
            <div className="flex flex-col gap-2.5 text-xs text-slate-650 font-semibold">
              <p className="flex justify-between border-b border-slate-100 pb-2">
                <span className="text-slate-450">Population</span>
                <span className="font-bold text-slate-800">{country.population}</span>
              </p>
              <p className="flex justify-between border-b border-slate-100 pb-2">
                <span className="text-slate-450">Official Language</span>
                <span className="font-bold text-slate-800">Arabic</span>
              </p>
              <p className="flex justify-between border-b border-slate-100 pb-2">
                <span className="text-slate-450">Time Zone</span>
                <span className="font-bold text-slate-800">{country.timeZone}</span>
              </p>
              <p className="flex justify-between">
                <span className="text-slate-450">Official Religion</span>
                <span className="font-bold text-slate-800">{country.religion}</span>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Main Grid Content */}
      <section className="py-20 px-4 md:px-8 bg-[#FAF9F6] text-slate-800">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Main Content */}
          <div className="lg:col-span-8 flex flex-col gap-16">
            
            {/* Leadership & Vision */}
            <div className="flex flex-col gap-5 text-left">
              <h2 className="text-xl font-bold font-serif text-[#0B1F3A] border-b border-slate-200/50 pb-2.5 flex items-center gap-2">
                <Landmark className="w-5 h-5 text-[#C9A24B]" />
                Leadership & Strategic Vision
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-2">
                {country.leaders.map((leader, i) => (
                  <div key={i} className="bg-white border border-slate-200/60 rounded-2xl p-5 relative overflow-hidden shadow-sm">
                    <span className="text-[9px] uppercase tracking-wider font-bold text-[#8E6D24] bg-[#C9A24B]/10 px-2 py-0.5 rounded w-fit block mb-3">
                      {leader.role}
                    </span>
                    <h3 className="font-bold text-[#0B1F3A] text-sm font-serif">{leader.name}</h3>
                    <p className="text-xs text-slate-500 leading-relaxed mt-2 font-medium">{leader.description}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Regions & Industries */}
            <div className="flex flex-col gap-5 text-left">
              <h2 className="text-xl font-bold font-serif text-[#0B1F3A] border-b border-slate-200/50 pb-2.5 flex items-center gap-2">
                <Briefcase className="w-5 h-5 text-[#C9A24B]" />
                {country.regionsLabel} & Prime Industries
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-2">
                {/* Regions */}
                <div>
                  <h4 className="text-xs text-slate-450 font-bold uppercase tracking-wider mb-4 flex items-center gap-1.5">
                    <MapPin className="w-4 h-4 text-cyan-600" />
                    Key Regional Zones
                  </h4>
                  <ul className="flex flex-col gap-2.5 text-xs text-slate-700 font-semibold">
                    {country.regions.map((reg, idx) => (
                      <li key={idx} className="flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#C9A24B] shrink-0" />
                        <span>{reg}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Industries */}
                <div>
                  <h4 className="text-xs text-slate-450 font-bold uppercase tracking-wider mb-4 flex items-center gap-1.5">
                    <Building2 className="w-4 h-4 text-cyan-600" />
                    Economic Core Focus
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {country.industries.map((ind, idx) => (
                      <span key={idx} className="text-xs font-bold bg-white border border-slate-200/60 px-3 py-1.5 rounded-xl text-slate-700 shadow-sm">
                        {ind}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Cost of Living calculator */}
            <div className="flex flex-col gap-5 text-left">
              <h2 className="text-xl font-bold font-serif text-[#0B1F3A] border-b border-slate-200/50 pb-2.5 flex items-center gap-2">
                <DollarSign className="w-5 h-5 text-[#C9A24B]" />
                Cost of Living Indices
              </h2>
              <CostOfLivingCalculator defaultCountryId={country.id} />
              
              {/* Affordable vs Expensive Areas */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-4">
                <div className="bg-emerald-50 border border-emerald-100 rounded-2xl p-5">
                  <span className="text-emerald-700 text-xs font-bold uppercase tracking-wider block mb-3">
                    Affordable Suburban Options
                  </span>
                  <ul className="flex flex-col gap-2 text-xs text-slate-700 font-semibold">
                    {country.affordableAreas.map((item, idx) => (
                      <li key={idx} className="flex items-center gap-2">
                        <span className="w-1 h-1 rounded-full bg-emerald-600" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="bg-red-50 border border-red-100 rounded-2xl p-5">
                  <span className="text-red-700 text-xs font-bold uppercase tracking-wider block mb-3">
                    Premium High-Cost Districts
                  </span>
                  <ul className="flex flex-col gap-2 text-xs text-slate-700 font-semibold">
                    {country.expensiveAreas.map((item, idx) => (
                      <li key={idx} className="flex items-center gap-2">
                        <span className="w-1 h-1 rounded-full bg-red-600" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            {/* Education & Healthcare */}
            <div className="flex flex-col gap-5 text-left">
              <h2 className="text-xl font-bold font-serif text-[#0B1F3A] border-b border-slate-200/50 pb-2.5 flex items-center gap-2">
                <BookOpen className="w-5 h-5 text-[#C9A24B]" />
                Education & Healthcare
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-2">
                {/* Education */}
                <div className="flex flex-col gap-4">
                  <h4 className="text-xs text-slate-450 font-bold uppercase tracking-wider flex items-center gap-1.5">
                    <GraduationCap className="w-4.5 h-4.5 text-cyan-600" />
                    Schooling & Universities
                  </h4>
                  <div className="bg-white border border-slate-200/60 rounded-2xl p-5 flex flex-col gap-3 shadow-sm">
                    <div>
                      <span className="text-[10px] text-slate-500 font-bold block uppercase">Curriculum Frameworks</span>
                      <p className="text-xs text-[#0B1F3A] font-bold mt-1">{country.education.types.join(", ")}</p>
                    </div>
                    <div>
                      <span className="text-[10px] text-slate-500 font-bold block uppercase">Top Universities</span>
                      <ul className="flex flex-col gap-1.5 text-xs text-slate-700 font-semibold mt-1">
                        {country.education.topUnis.map((uni, idx) => (
                          <li key={idx} className="truncate" title={uni}>&middot; {uni}</li>
                        ))}
                      </ul>
                    </div>
                    <div className="border-t border-slate-100 pt-2 mt-1">
                      <span className="text-[10px] text-slate-500 font-bold block uppercase">Typical Annual Fees</span>
                      <p className="text-xs text-cyan-600 font-bold mt-0.5">{country.education.fees}</p>
                    </div>
                  </div>
                </div>

                {/* Healthcare */}
                <div className="flex flex-col gap-4">
                  <h4 className="text-xs text-slate-450 font-bold uppercase tracking-wider flex items-center gap-1.5">
                    <HeartPulse className="w-4.5 h-4.5 text-cyan-600" />
                    Medical Services & Insurance
                  </h4>
                  <div className="bg-white border border-slate-200/60 rounded-2xl p-5 flex flex-col gap-3.5 text-xs text-slate-700 font-semibold shadow-sm">
                    <div>
                      <span className="text-[10px] text-slate-500 font-bold block uppercase">System Type</span>
                      <p className="text-xs text-slate-800 mt-1 leading-normal font-bold">{country.healthcare.scheme}</p>
                    </div>
                    <div>
                      <span className="text-[10px] text-slate-500 font-bold block uppercase">Insurance Cost Indexes</span>
                      <p className="text-xs text-slate-500 mt-1 leading-relaxed font-semibold">{country.healthcare.insuranceCost}</p>
                    </div>
                    <div className="grid grid-cols-2 gap-2 border-t border-slate-100 pt-3 mt-1.5">
                      <div>
                        <span className="text-[10px] text-slate-500 font-bold block uppercase">GP Consultation</span>
                        <span className="font-bold text-[#0B1F3A]">{country.healthcare.gpCost}</span>
                      </div>
                      <div>
                        <span className="text-[10px] text-slate-500 font-bold block uppercase">Specialist Fee</span>
                        <span className="font-bold text-[#0B1F3A]">{country.healthcare.specialistCost}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Tourism & Attractions */}
            <div className="flex flex-col gap-5 text-left">
              <h2 className="text-xl font-bold font-serif text-[#0B1F3A] border-b border-slate-200/50 pb-2.5 flex items-center gap-2">
                <Compass className="w-5 h-5 text-[#C9A24B]" />
                Tourism & Top Attractions
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-2">
                {country.attractions.map((att, i) => (
                  <div key={i} className="bg-white border border-slate-200/60 rounded-2xl p-5 flex flex-col justify-between shadow-sm">
                    <div>
                      <div className="flex justify-between items-start gap-4 mb-2.5">
                        <h3 className="font-bold text-[#0B1F3A] text-sm font-serif">{att.name}</h3>
                        <span className="text-[10px] font-bold text-[#8E6D24] bg-[#C9A24B]/10 px-2 py-0.5 rounded shrink-0">
                          {att.cost}
                        </span>
                      </div>
                      <p className="text-xs text-slate-500 font-semibold leading-relaxed">{att.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Mega Projects & Tech Focus */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Mega Projects */}
              <div className="flex flex-col gap-4 text-left">
                <h3 className="text-xs text-slate-450 font-bold uppercase tracking-wider">National Mega Projects</h3>
                <ul className="flex flex-col gap-3 bg-white border border-slate-200/60 p-5 rounded-2xl text-xs text-slate-700 font-semibold shadow-sm">
                  {country.megaProjects.map((proj, idx) => (
                    <li key={idx} className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#C9A24B] shrink-0" />
                      <span>{proj}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Tech & AI Focus */}
              {country.techAiFocus && (
                <div className="flex flex-col gap-4 text-left">
                  <h3 className="text-xs text-slate-450 font-bold uppercase tracking-wider flex items-center gap-1.5">
                    <Terminal className="w-4 h-4 text-cyan-600" />
                    Digital & AI Infrastructure
                  </h3>
                  <div className="bg-white border border-slate-200/60 p-5 rounded-2xl text-xs text-slate-550 leading-relaxed font-semibold shadow-sm">
                    <p>{country.techAiFocus}</p>
                  </div>
                </div>
              )}
            </div>

            {/* Food, Hotels & Culture */}
            <div className="flex flex-col gap-5 text-left">
              <h2 className="text-xl font-bold font-serif text-[#0B1F3A] border-b border-slate-200/50 pb-2.5 flex items-center gap-2">
                <Utensils className="w-5 h-5 text-[#C9A24B]" />
                Culture, Food & Social Etiquette
              </h2>
              <div className="bg-white border border-slate-200/60 rounded-2xl p-6 md:p-8 flex flex-col gap-5 text-xs text-slate-700 leading-relaxed shadow-sm font-semibold">
                <div>
                  <span className="text-[10px] text-slate-500 font-bold uppercase block mb-1">Traditional Gastronomy & Hospitality</span>
                  <p>{country.culture.traditions}</p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 border-t border-slate-100 pt-4">
                  <div>
                    <span className="text-[10px] text-slate-500 font-bold uppercase block mb-1">Men's National Attire</span>
                    <p className="text-slate-500">{country.culture.menDress}</p>
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-500 font-bold uppercase block mb-1">Women's National Attire</span>
                    <p className="text-slate-500">{country.culture.womenDress}</p>
                  </div>
                </div>
                {country.diningHotels.length > 0 && (
                  <div className="border-t border-slate-100 pt-4">
                    <span className="text-[10px] text-slate-500 font-bold uppercase block mb-2">Renowned 5-Star Accommodations</span>
                    <div className="flex flex-wrap gap-2 text-slate-600 font-bold">
                      {country.diningHotels.map((h, i) => (
                        <span key={i} className="bg-slate-50 border border-slate-200/40 px-2.5 py-1 rounded">&middot; {h}</span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Best time to visit */}
            <div className="flex items-center gap-3 bg-cyan-50 border border-cyan-100 p-4.5 rounded-xl text-left">
              <Calendar className="w-5 h-5 text-cyan-600 shrink-0" />
              <div className="text-xs">
                <span className="font-bold text-[#0B1F3A] block">Best Period to Visit</span>
                <span className="text-slate-500 font-semibold mt-0.5 block">{country.bestTime}</span>
              </div>
            </div>

          </div>

          {/* Right Column Onboarding Form */}
          <div className="lg:col-span-4 flex flex-col gap-6 sticky top-28 h-fit">
            <div className="bg-slate-50 border border-slate-200 p-5 rounded-2xl text-left text-xs text-slate-500 font-semibold shadow-sm leading-normal">
              <span className="text-[#C9A24B] font-bold block uppercase mb-1">Visa Processing Desk</span>
              Sponsor licenses and visa filings are directed through our Jaipur operations desk and routed to GCC governmental portals.
            </div>
            <ContactForm />
          </div>

        </div>
      </section>

      <Footer />
      <StickyCTAs />
    </>
  );
}
