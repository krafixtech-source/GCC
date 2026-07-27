import React from "react";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import StickyCTAs from "@/components/StickyCTAs";
import ContactForm from "@/components/ContactForm";
import { servicesData } from "@/data/services";
import { 
  FileText, Shield, Briefcase, GraduationCap, UserCheck, 
  Check, ArrowRight, ShieldCheck, HelpCircle, Lock, Calendar
} from "lucide-react";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return servicesData.map((svc) => ({
    slug: svc.id,
  }));
}

export default async function ServiceDetail({ params }: PageProps) {
  const { slug } = await params;
  const service = servicesData.find((s) => s.id === slug);

  if (!service) {
    notFound();
  }

  const serviceIconMap = {
    FileText: FileText,
    Shield: Shield,
    Briefcase: Briefcase,
    GraduationCap: GraduationCap,
    UserCheck: UserCheck
  };

  const IconComponent = serviceIconMap[service.iconName];

  return (
    <>
      <Navbar />

      {/* Hero Header - Warm Sand */}
      <section className="bg-gradient-to-b from-[#F3F0E6] to-[#FAF9F6] py-20 px-4 md:px-8 border-b border-slate-200/50 relative">
        <div className="max-w-5xl mx-auto flex flex-col items-center text-center relative z-10 text-slate-800">
          <div className="p-3 bg-cyan-50 text-cyan-600 rounded-xl mb-4 border border-cyan-100">
            <IconComponent className="w-6 h-6" />
          </div>
          <span className="text-[#C9A24B] text-xs font-bold uppercase tracking-widest">Requirements & Process Guide</span>
          <h1 className="text-3xl md:text-5xl font-bold font-serif text-[#0B1F3A] mt-2">
            {service.title}
          </h1>
          <p className="text-slate-500 text-sm md:text-base mt-4 leading-relaxed max-w-2xl mx-auto font-medium">
            {service.tagline}
          </p>
        </div>
      </section>

      {/* Page Content */}
      <section className="py-20 px-4 md:px-8 bg-[#FAF9F6] text-slate-800">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Main Info Columns */}
          <div className="lg:col-span-7 flex flex-col gap-10">
            {/* Overview */}
            <div className="flex flex-col gap-4 text-left">
              <h2 className="text-xl font-bold font-serif text-[#0B1F3A] border-b border-slate-200/50 pb-2">
                Service Overview
              </h2>
              <p className="text-xs text-slate-500 leading-relaxed font-semibold">
                {service.overview}
              </p>
            </div>

            {/* Who is it for */}
            <div className="flex flex-col gap-4 text-left">
              <h2 className="text-xl font-bold font-serif text-[#0B1F3A] border-b border-slate-200/50 pb-2">
                Eligible Categories
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {service.whoItsFor.map((item, idx) => (
                  <div key={idx} className="flex items-start gap-2.5 bg-white p-4 rounded-xl border border-slate-200/60 shadow-sm">
                    <Check className="w-4 h-4 text-cyan-600 mt-0.5 shrink-0" />
                    <span className="text-xs text-slate-700 font-bold leading-normal">{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Process / Steps */}
            <div className="flex flex-col gap-4 text-left">
              <h2 className="text-xl font-bold font-serif text-[#0B1F3A] border-b border-slate-200/50 pb-2">
                Filing Process Timeline
              </h2>
              <div className="flex flex-col gap-5">
                {service.process.map((stepStr, idx) => {
                  const parts = stepStr.split(":");
                  const title = parts[0];
                  const desc = parts.slice(1).join(":");
                  return (
                    <div key={idx} className="flex items-start gap-4">
                      <div className="w-8 h-8 rounded-lg bg-white border border-slate-200 flex items-center justify-center text-xs font-bold text-[#0B1F3A] shrink-0 shadow-sm">
                        {idx + 1}
                      </div>
                      <div>
                        <span className="font-bold text-[#0B1F3A] text-sm block">{title}</span>
                        {desc && <span className="text-xs text-slate-500 leading-relaxed block mt-1 font-medium">{desc}</span>}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Document Checklist */}
            <div className="flex flex-col gap-4 text-left bg-white border border-slate-200/60 rounded-2xl p-6 md:p-8 shadow-md">
              <h2 className="text-lg font-bold font-serif text-[#0B1F3A] flex items-center gap-2">
                <Lock className="w-4.5 h-4.5 text-[#C9A24B]" />
                Required Checklist Documents
              </h2>
              <p className="text-xs text-slate-500 mb-2 leading-relaxed font-semibold">
                Please prepare the following documents. Attestation stamps can be processed by our Jaipur desk.
              </p>
              <ul className="flex flex-col gap-3 text-xs text-slate-700 font-semibold">
                {service.documents.map((doc, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#C9A24B] mt-2 shrink-0" />
                    <span>{doc}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* FAQs */}
            <div className="flex flex-col gap-4 text-left">
              <h2 className="text-xl font-bold font-serif text-[#0B1F3A] border-b border-slate-200/50 pb-2">
                Frequently Asked Questions
              </h2>
              <div className="flex flex-col gap-4">
                {service.faqs.map((faq, idx) => (
                  <div key={idx} className="bg-white border border-slate-200/60 rounded-xl p-5 flex flex-col gap-2 shadow-sm">
                    <div className="flex items-start gap-2.5 font-bold text-xs uppercase tracking-wider text-[#C9A24B]">
                      <HelpCircle className="w-4 h-4 shrink-0 text-[#C9A24B]" />
                      <span>{faq.question}</span>
                    </div>
                    <p className="text-xs text-slate-500 leading-relaxed pl-6.5 font-medium">
                      {faq.answer}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column Enquiry Form */}
          <div className="lg:col-span-5 flex flex-col gap-6 sticky top-28 h-fit">
            <ContactForm />
          </div>
        </div>
      </section>

      <Footer />
      <StickyCTAs />
    </>
  );
}
