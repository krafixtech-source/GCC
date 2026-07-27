import React from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import StickyCTAs from "@/components/StickyCTAs";

export default function TermsConditions() {
  return (
    <>
      <Navbar />

      <section className="py-20 px-4 md:px-8 bg-[#FAF9F6] text-slate-800 text-left">
        <div className="max-w-3xl mx-auto">
          <h1 className="text-3xl font-bold font-serif text-[#0B1F3A] border-b border-slate-200/60 pb-4 mb-6">
            Terms & Conditions
          </h1>
          <div className="flex flex-col gap-6 text-xs text-slate-550 leading-relaxed font-semibold">
            <p className="text-slate-400">
              Last Updated: July 20, 2526
            </p>
            <p>
              By accessing and using the GCC website and consultancy services, you agree to comply with and be bound by these Terms & Conditions. If you disagree with any part of these terms, please do not use our services.
            </p>

            <h3 className="text-sm font-bold text-[#0B1F3A] uppercase tracking-wider mt-4">
              1. Consultancy Scope
            </h3>
            <p>
              GCC provides specialized administrative support, document attestation coordination, and relocation advisory for UAE, Saudi Arabia, Qatar, Kuwait, Bahrain, and Oman. We do not issue visas or guarantee government approvals, which remain under the sole authority of the respective GCC sovereign states.
            </p>

            <h3 className="text-[#0B1F3A] text-sm font-bold uppercase tracking-wider mt-4">
              2. Accuracy of Submitted Data
            </h3>
            <p>
              Clients are responsible for ensuring that all documents, certificates, and identities uploaded or provided to our Jaipur HQ operations desk are authentic and legally valid. Submission of forged or fraudulent credentials will result in immediate termination of service without refund.
            </p>

            <h3 className="text-[#0B1F3A] text-sm font-bold uppercase tracking-wider mt-4">
              3. Service Limitations
            </h3>
            <p>
              In alignment with our core-service focus, we do not provide financial asset management, electricity billing configurations, direct cargo freight services, or digital payment processing. Any external links or third-party service descriptions are informational only.
            </p>

            <h3 className="text-[#0B1F3A] text-sm font-bold uppercase tracking-wider mt-4">
              4. Governing Law
            </h3>
            <p>
              These Terms & Conditions are governed by and construed in accordance with the laws of Rajasthan, India, and any disputes relating to these terms shall be subject to the exclusive jurisdiction of the courts in Jaipur.
            </p>
          </div>
        </div>
      </section>

      <Footer />
      <StickyCTAs />
    </>
  );
}
