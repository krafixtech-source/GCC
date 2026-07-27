import React from "react";
import Link from "next/link";
import Image from "next/image";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import StickyCTAs from "@/components/StickyCTAs";
import { servicesData } from "@/data/services";
import {
  FileText, Shield, Briefcase, GraduationCap, UserCheck,
  ArrowRight, ShieldAlert, Check, HelpCircle
} from "lucide-react";

export default function Services() {
  const serviceIconMap = {
    FileText: FileText,
    Shield: Shield,
    Briefcase: Briefcase,
    GraduationCap: GraduationCap,
    UserCheck: UserCheck
  };

  const serviceImageMap: Record<string, string> = {
    "visa-services": "/images/golden_visa_card.png",
    "legal-services": "/images/jaipur_hq_operations.png",
    "business-solutions": "/images/gcc_corporate_boardroom.png",
    "education-services": "/images/degree_attestation_doc.png",
    "jobs-services": "/images/luxury_gcc_lifestyle.png"
  };

  const comparisonData = [
    { country: "UAE", visa: "High (Golden/Green)", business: "Strongest (Freezone/Mainland)", legal: "High", education: "High (Expat Schools)", jobs: "High" },
    { country: "Saudi Arabia", visa: "High (Vision 2030)", business: "Strongest (Riyadh HQ focus)", legal: "High (Labor law shifts)", education: "Medium", jobs: "High (Saudi Nationalization)" },
    { country: "Qatar", visa: "High (Residency)", business: "High (Gas/Infrastructure)", legal: "Medium", education: "High (Branch Unis)", jobs: "High" },
    { country: "Kuwait", visa: "Medium", business: "Medium", legal: "High", education: "Medium", jobs: "Medium" },
    { country: "Bahrain", visa: "Medium (Golden Residency)", business: "High (FinTech Setup)", legal: "Medium", education: "Medium", jobs: "Medium" },
    { country: "Oman", visa: "Medium", business: "Medium (Green energy focus)", legal: "Medium", education: "Medium", jobs: "Medium" }
  ];

  return (
    <>
      <Navbar />

      {/* Hero Header - Warm Sand */}
      <section className="bg-gradient-to-b from-[#F3F0E6] to-[#FAF9F6] pt-36 md:pt-40 pb-20 px-4 md:px-8 border-b border-slate-200/50 relative">
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <span className="text-[#C9A24B] text-xs font-bold uppercase tracking-widest">Our Competence</span>
          <h1 className="text-4xl md:text-5xl font-bold font-serif text-[#0B1F3A] mt-2">
            Consultancy Services
          </h1>
          <p className="text-slate-500 text-sm md:text-base mt-4 leading-relaxed max-w-2xl mx-auto font-medium">
            ALL GCC focuses on exactly five core services, ensuring depth of knowledge and direct liaison channels with ministries.
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 px-4 md:px-8 bg-[#FAF9F6]">
        <div className="max-w-7xl mx-auto flex flex-col gap-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
            {servicesData.map((svc) => {
              const IconComponent = serviceIconMap[svc.iconName];
              const imgSrc = serviceImageMap[svc.id] || "/images/gcc_advisory_desk.png";

              return (
                <div
                  key={svc.id}
                  className="bg-white border border-slate-200/60 rounded-3xl p-6 md:p-8 flex flex-col items-start hover:border-[#C9A24B]/30 hover:shadow-xl transition-all shadow-sm group text-left overflow-hidden"
                >
                  {/* Photorealistic Image Card Header */}
                  <div className="relative w-full h-52 sm:h-60 rounded-2xl overflow-hidden mb-6 border border-slate-200/50 shadow-inner">
                    <Image
                      src={imgSrc}
                      alt={svc.title}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                  </div>

                  <div className="p-3 bg-cyan-50 text-cyan-600 rounded-xl mb-4 group-hover:bg-cyan-100 transition-colors">
                    <IconComponent className="w-5 h-5" />
                  </div>
                  <h3 className="text-xl font-bold text-[#0B1F3A] group-hover:text-[#C9A24B] transition-colors font-serif">
                    {svc.title}
                  </h3>
                  <p className="text-xs text-slate-500 leading-relaxed mt-2.5 mb-6">
                    {svc.overview}
                  </p>

                  <div className="w-full border-t border-slate-100 pt-5 mb-6">
                    <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block mb-3">
                      Target Expatriate Categories
                    </span>
                    <ul className="grid grid-cols-1 md:grid-cols-2 gap-2 text-[11px] text-slate-600 font-semibold">
                      {svc.whoItsFor.map((item, idx) => (
                        <li key={idx} className="flex items-center gap-1.5">
                          <Check className="w-3.5 h-3.5 text-cyan-600 shrink-0" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <Link
                    href={`/services/${svc.id}`}
                    className="flex items-center gap-1.5 text-xs font-bold text-cyan-650 hover:text-cyan-700 mt-auto"
                  >
                    <span>Read Full Processing Guide &amp; Checklist</span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                  </Link>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Services Comparison Table */}
      <section className="py-20 px-4 md:px-8 bg-[#F3F0E6]/30 border-t border-slate-200/50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-xl mx-auto mb-16">
            <span className="text-[#C9A24B] text-xs font-bold uppercase tracking-widest">Decision Index</span>
            <h2 className="text-2xl md:text-3xl font-bold font-serif text-[#0B1F3A] mt-2">Country Service Matrix</h2>
            <p className="text-slate-500 text-xs mt-3 leading-relaxed font-semibold">
              Analyze where specific services represent the highest demand or strict processing procedures across the region.
            </p>
          </div>

          <div className="overflow-x-auto no-scrollbar">
            <table className="w-full text-left border-collapse min-w-[700px]">
              <thead>
                <tr className="border-b border-slate-200 text-xs font-bold text-slate-400 uppercase">
                  <th className="py-4">Country</th>
                  <th className="py-4">Visa Services</th>
                  <th className="py-4">Business Solutions</th>
                  <th className="py-4">Legal Services</th>
                  <th className="py-4">Education Services</th>
                  <th className="py-4">Jobs Services</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-xs text-slate-700 font-semibold">
                {comparisonData.map((row, i) => (
                  <tr key={i}>
                    <td className="py-4 font-bold text-[#0B1F3A]">{row.country}</td>
                    <td className="py-4">{row.visa}</td>
                    <td className="py-4 text-cyan-600 font-bold">{row.business}</td>
                    <td className="py-4">{row.legal}</td>
                    <td className="py-4">{row.education}</td>
                    <td className="py-4">{row.jobs}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Services Scrub Verification note */}
      <section className="py-8 px-4 md:px-8 bg-[#FAF9F6] border-t border-slate-200/50">
        <div className="max-w-4xl mx-auto bg-cyan-50 border border-cyan-100 p-4.5 rounded-xl flex items-start gap-3 text-left">
          <ShieldAlert className="w-5 h-5 text-cyan-650 shrink-0 mt-0.5" />
          <div className="text-xs text-slate-500 leading-relaxed font-semibold">
            <span className="font-bold text-[#0B1F3A]">Regulatory Compliance Notice:</span> In alignment with our strict core-service guidelines, our services have been consolidated to 5 segments. We do not provide asset management, digital payments, electricity utility setups, or direct cargo shipping.
          </div>
        </div>
      </section>

      <Footer />
      <StickyCTAs />
    </>
  );
}
