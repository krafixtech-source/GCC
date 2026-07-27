import React from "react";
import Link from "next/link";
import Image from "next/image";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import StickyCTAs from "@/components/StickyCTAs";
import { Briefcase, Landmark, CheckCircle2, ArrowRight } from "lucide-react";

export default function Projects() {
  const caseStudies = [
    {
      title: "Dubai Tech Startup Setup",
      country: "United Arab Emirates",
      service: "Business Solutions & Visas",
      image: "/images/gcc_corporate_boardroom.png",
      challenge: "An Indian SaaS startup needed to establish a holding company in Dubai (mainland) and secure Golden Visas for their 3 co-founders and employment visas for 12 engineers in under a month.",
      solution: "ALL GCC managed the name approvals, trade license registry, and corporate bank introduction, while filing ICP residency approvals concurrently. Attestations were completed at our Jaipur operations center.",
      result: "Company incorporated in 9 days. Founders secured 10-year Golden Visas, and staff visas were stamped within 22 days of onboarding."
    },
    {
      title: "Riyadh Logistics Expansion",
      country: "Saudi Arabia",
      service: "Legal Services & Jobs Onboarding",
      image: "/images/riyadh_business_hub.png",
      challenge: "A European logistics company opening a branch in Dammam and Riyadh needed custom employment contract drafts matching the Saudi Qiwa portal regulations and local labor codes.",
      solution: "Our legal desk drafted the compliance protocols and set up the corporate Qiwa profile. We managed the CV localization and matching of 18 logistics personnel.",
      result: "Complete compliance certification granted by the Ministry of Human Resources. Zero delays in hiring cycles."
    },
    {
      title: "Doha University Onboarding",
      country: "Qatar",
      service: "Education & Family Visas",
      image: "/images/degree_attestation_doc.png",
      challenge: "A senior academic relocating to a Qatar Foundation university needed immediate degree equivalency stamps from the Ministry of Education in Doha and family visas for 4 dependents.",
      solution: "ALL GCC ran the verification stamps through the Indian Ministry of External Affairs in Jaipur, followed by Qatar Embassy attestations, coordinating the HMC medical card filing.",
      result: "Equivalency issued in 15 days, allowing immediate contract execution. Family residency permits stamped 5 days after arrival."
    }
  ];

  return (
    <>
      <Navbar />

      {/* Hero Header - Warm Sand */}
      <section className="bg-gradient-to-b from-[#F3F0E6] to-[#FAF9F6] pt-36 md:pt-40 pb-20 px-4 md:px-8 border-b border-slate-200/50 relative">
        <div className="max-w-4xl mx-auto text-center relative z-10 text-slate-800">
          <span className="text-[#C9A24B] text-xs font-bold uppercase tracking-widest">Our Record</span>
          <h1 className="text-4xl md:text-5xl font-bold font-serif text-[#0B1F3A] mt-2">
            Case Studies
          </h1>
          <p className="text-slate-500 text-sm md:text-base mt-4 leading-relaxed max-w-2xl mx-auto font-medium font-semibold">
            Review how our Jaipur-managed administrative workflow successfully relocates lives and deploys corporate structures across the Gulf.
          </p>
        </div>
      </section>

      {/* Case Studies List */}
      <section className="py-20 px-4 md:px-8 bg-[#FAF9F6] text-slate-800">
        <div className="max-w-6xl mx-auto flex flex-col gap-12 text-left">
          {caseStudies.map((cs, i) => (
            <div
              key={i}
              className="bg-white border border-slate-200/60 rounded-3xl p-6 md:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start hover:border-[#C9A24B]/30 hover:shadow-xl transition-all group shadow-sm overflow-hidden"
            >
              {/* Left meta & Image */}
              <div className="lg:col-span-5 flex flex-col gap-4">
                <div className="relative w-full h-56 rounded-2xl overflow-hidden border border-slate-200/50 shadow-inner">
                  <Image
                    src={cs.image}
                    alt={cs.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                </div>
                <span className="text-[10px] font-bold text-[#8E6D24] bg-[#C9A24B]/10 px-3 py-1 rounded w-fit uppercase tracking-wider">
                  {cs.country}
                </span>
                <h3 className="text-xl font-bold font-serif text-[#0B1F3A] group-hover:text-[#C9A24B] transition-colors leading-tight">
                  {cs.title}
                </h3>
                <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">
                  Scope: {cs.service}
                </p>
              </div>

              {/* Right details */}
              <div className="lg:col-span-7 flex flex-col gap-4 text-xs text-slate-500 leading-relaxed font-semibold">
                <div>
                  <strong className="text-slate-700 block font-bold mb-1 text-[#0B1F3A]">The Challenge:</strong>
                  <p>{cs.challenge}</p>
                </div>
                <div>
                  <strong className="text-slate-700 block font-bold mb-1 text-[#0B1F3A]">Our Solution:</strong>
                  <p>{cs.solution}</p>
                </div>
                <div className="bg-cyan-50 border border-cyan-100 p-4 rounded-xl flex items-start gap-2.5 shadow-sm">
                  <CheckCircle2 className="w-5 h-5 text-cyan-600 shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-slate-800 block font-bold mb-0.5">Proven Outcome:</strong>
                    <p className="text-slate-700 font-medium">{cs.result}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Start Project Banner */}
      <section className="py-20 px-4 md:px-8 bg-[#F3F0E6]/30 border-t border-slate-200/50 text-center">
        <div className="max-w-xl mx-auto flex flex-col items-center">
          <h2 className="text-2xl font-bold font-serif text-[#0B1F3A]">Ready to write your success story?</h2>
          <p className="text-xs text-slate-500 mt-3 leading-relaxed font-semibold">
            Get in touch with our Jaipur compliance desk to evaluate feasibility, timelines, and procedural structures.
          </p>
          <Link
            href="/contact"
            className="mt-6 inline-flex items-center justify-center px-6 py-2.5 bg-[#0B1F3A] hover:bg-[#0B1F3A]/90 text-white rounded-xl text-xs font-bold transition-all shadow-md active:scale-95"
          >
            <span>Initiate Assessment Query</span>
          </Link>
        </div>
      </section>

      <Footer />
      <StickyCTAs />
    </>
  );
}
