"use client";

import React, { useState } from "react";
import Image from "next/image";
import { countriesData } from "@/data/countries";
import { servicesData } from "@/data/services";
import { ChevronRight, ChevronLeft, Check, HelpCircle, MessageSquare } from "lucide-react";

export default function EligibilityCheck() {
  const [step, setStep] = useState(1);
  const [destination, setDestination] = useState("uae");
  const [service, setService] = useState("visa-services");
  const [citizenship, setCitizenship] = useState("India");
  const [qualification, setQualification] = useState("Bachelor's Degree");
  const [timeline, setTimeline] = useState("Immediate (Within 3 months)");

  const handleNext = () => setStep((prev) => prev + 1);
  const handlePrev = () => setStep((prev) => prev - 1);

  const getWhatsAppLink = () => {
    const countryName = countriesData.find((c) => c.id === destination)?.name || destination;
    const serviceName = servicesData.find((s) => s.id === service)?.title || service;
    const text = `Hi, I checked my eligibility on your site.
- Destination: ${countryName}
- Service: ${serviceName}
- Citizenship: ${citizenship}
- Qualification: ${qualification}
- Timeline: ${timeline}
Please guide me on the next steps!`;
    return `https://wa.me/917599912345?text=${encodeURIComponent(text)}`;
  };

  return (
    <div className="w-full bg-white border border-slate-200/60 rounded-2xl p-6 md:p-8 shadow-xl relative text-slate-800 text-left">
      {/* Step Indicators */}
      <div className="flex items-center gap-2 mb-6">
        {[1, 2, 3].map((s) => (
          <div key={s} className="flex-1 flex items-center gap-2">
            <div
              className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold transition-colors ${
                step >= s
                  ? "bg-[#0B1F3A] text-white"
                  : "bg-slate-100 text-slate-400"
              }`}
            >
              {step > s ? <Check className="w-3.5 h-3.5" /> : s}
            </div>
            {s < 3 && <div className={`flex-1 h-0.5 ${step > s ? "bg-[#0B1F3A]" : "bg-slate-100"}`} />}
          </div>
        ))}
      </div>

      {step === 1 && (
        <div className="flex flex-col gap-5">
          <div>
            <span className="text-[#C9A24B] text-xs font-bold uppercase tracking-widest">Step 1 of 3</span>
            <h4 className="text-lg font-bold text-[#0B1F3A] mt-1 font-serif">Select Destination & Service</h4>
          </div>

          <div className="flex flex-col gap-2">
            <label className="text-xs text-slate-500 font-bold uppercase">Target GCC Country</label>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
              {countriesData.map((c) => (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => setDestination(c.id)}
                  className={`flex items-center gap-2.5 p-3 rounded-xl border text-xs font-bold transition-all ${
                    destination === c.id
                      ? "border-[#C9A24B] bg-[#C9A24B]/10 text-[#8E6D24]"
                      : "border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100"
                  }`}
                >
                  <Image
                    src={`https://flagcdn.com/w80/${c.flag}.png`}
                    alt={c.name}
                    width={18}
                    height={12}
                    className="rounded-sm border border-slate-200"
                  />
                  <span>{c.id === "uae" ? "UAE" : c.name.split(" ")[0]}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <label className="text-xs text-slate-500 font-bold uppercase">Core Consultancy Needed</label>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
              {servicesData.map((s) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setService(s.id)}
                  className={`flex items-start gap-2.5 p-3 rounded-xl border text-xs font-bold text-left transition-all ${
                    service === s.id
                      ? "border-[#C9A24B] bg-[#C9A24B]/10 text-[#8E6D24]"
                      : "border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100"
                  }`}
                >
                  <span className="w-2 h-2 rounded-full bg-[#C9A24B] mt-1.5 shrink-0" />
                  <div>
                    <span className="block font-bold text-[#0B1F3A]">{s.title}</span>
                    <span className="block text-[10px] text-slate-500 mt-0.5 line-clamp-1 font-medium">{s.tagline}</span>
                  </div>
                </button>
              ))}
            </div>
          </div>

          <button
            onClick={handleNext}
            className="w-full flex items-center justify-center gap-1.5 py-3 bg-slate-100 hover:bg-slate-200 text-[#0B1F3A] rounded-xl text-xs font-bold transition-all mt-4"
          >
            <span>Proceed to Qualifications</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      )}

      {step === 2 && (
        <div className="flex flex-col gap-5">
          <div>
            <span className="text-[#C9A24B] text-xs font-bold uppercase tracking-widest">Step 2 of 3</span>
            <h4 className="text-lg font-bold text-[#0B1F3A] mt-1 font-serif">Sponsorship & Background Details</h4>
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="citizenship" className="text-xs text-slate-500 font-bold uppercase">
              Your Citizenship (Passport Country)
            </label>
            <input
              type="text"
              id="citizenship"
              value={citizenship}
              onChange={(e) => setCitizenship(e.target.value)}
              placeholder="e.g. India, United Kingdom, USA"
              className="w-full bg-slate-50 border border-slate-200/80 hover:border-slate-300 focus:border-[#C9A24B] focus:bg-white rounded-xl px-4 py-3 text-xs text-slate-800 focus:outline-none placeholder-slate-400 font-semibold"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="qualification" className="text-xs text-slate-500 font-bold uppercase">
              Highest Educational / Professional Qualification
            </label>
            <select
              id="qualification"
              value={qualification}
              onChange={(e) => setQualification(e.target.value)}
              className="w-full bg-slate-50 border border-slate-200/80 focus:border-[#C9A24B] focus:bg-white rounded-xl px-4 py-3 text-xs text-slate-850 focus:outline-none cursor-pointer font-semibold"
            >
              <option value="High School / Diploma">High School / Diploma</option>
              <option value="Bachelor's Degree">Bachelor's Degree (Standard Work Visa Base)</option>
              <option value="Master's / PhD">Master's / PhD (Highly Skilled Visa Base)</option>
              <option value="Corporate Executive / Director">Corporate Executive / Director</option>
              <option value="Investor / Business Owner">Investor / Business Owner</option>
            </select>
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="timeline" className="text-xs text-slate-500 font-bold uppercase">
              Relocation / Implementation Timeline
            </label>
            <select
              id="timeline"
              value={timeline}
              onChange={(e) => setTimeline(e.target.value)}
              className="w-full bg-slate-50 border border-slate-200/80 focus:border-[#C9A24B] focus:bg-white rounded-xl px-4 py-3 text-xs text-slate-850 focus:outline-none cursor-pointer font-semibold"
            >
              <option value="Immediate (Within 3 months)">Immediate (Within 3 months)</option>
              <option value="Medium term (3–6 months)">Medium term (3–6 months)</option>
              <option value="Planning (6+ months)">Planning (6+ months)</option>
            </select>
          </div>

          <div className="grid grid-cols-2 gap-3 mt-4">
            <button
              onClick={handlePrev}
              className="flex items-center justify-center gap-1 py-3 bg-slate-50 hover:bg-slate-100 border border-slate-200 text-slate-600 rounded-xl text-xs font-bold transition-all"
            >
              <ChevronLeft className="w-4 h-4" />
              <span>Back</span>
            </button>
            <button
              onClick={handleNext}
              className="flex items-center justify-center gap-1.5 py-3 bg-[#0B1F3A] hover:bg-[#0B1F3A]/90 text-white rounded-xl text-xs font-bold transition-all"
            >
              <span>Verify Status</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {step === 3 && (
        <div className="flex flex-col gap-6 text-center py-4">
          <div className="flex flex-col items-center">
            <div className="w-12 h-12 bg-cyan-50 text-cyan-600 rounded-full flex items-center justify-center mb-3 border border-cyan-100">
              <HelpCircle className="w-6 h-6" />
            </div>
            <span className="text-[#C9A24B] text-xs font-bold uppercase tracking-widest">Step 3 of 3</span>
            <h4 className="text-lg font-bold text-[#0B1F3A] mt-1 font-serif">Eligibility Evaluation Complete</h4>
          </div>

          <div className="bg-slate-50 border border-slate-200/60 p-4 rounded-xl text-left text-xs text-slate-700 flex flex-col gap-2 font-semibold">
            <p className="text-[#C9A24B] font-bold">Your Evaluation Profile Summary:</p>
            <p>&middot; Destination: <span className="font-bold text-[#0B1F3A]">{countriesData.find((c) => c.id === destination)?.name}</span></p>
            <p>&middot; Category: <span className="font-bold text-[#0B1F3A]">{servicesData.find((s) => s.id === service)?.title}</span></p>
            <p>&middot; Passport Country: <span className="font-bold text-[#0B1F3A]">{citizenship}</span></p>
            <p>&middot; Qualification: <span className="font-bold text-[#0B1F3A]">{qualification}</span></p>
            <p>&middot; Timeline: <span className="font-bold text-[#0B1F3A]">{timeline}</span></p>
          </div>

          <p className="text-xs text-slate-500 leading-normal px-2">
            Your profile looks matching for GCC relocation requirements. To verify full criteria approvals, consult live with our visa & corporate onboarding officers.
          </p>

          <div className="flex flex-col gap-2.5">
            <a
              href={getWhatsAppLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 py-3.5 bg-emerald-500 hover:bg-emerald-600 text-white rounded-xl text-xs font-bold transition-all shadow-md active:scale-[0.98]"
            >
              <MessageSquare className="w-4 h-4 fill-white" />
              <span>Verify Instantly via WhatsApp (24/7 Support)</span>
            </a>

            <button
              onClick={() => setStep(1)}
              className="text-xs text-slate-400 hover:text-slate-600 font-bold py-2 transition-colors"
            >
              Reset Assessment
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
