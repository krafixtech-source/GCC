import React from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import StickyCTAs from "@/components/StickyCTAs";

export default function PrivacyPolicy() {
  return (
    <>
      <Navbar />

      <section className="py-20 px-4 md:px-8 bg-[#FAF9F6] text-slate-800 text-left">
        <div className="max-w-3xl mx-auto">
          <h1 className="text-3xl font-bold font-serif text-[#0B1F3A] border-b border-slate-200/60 pb-4 mb-6">
            Privacy Policy
          </h1>
          <div className="flex flex-col gap-6 text-xs text-slate-500 leading-relaxed font-semibold">
            <p className="text-slate-400">
              Last Updated: July 20, 2026
            </p>
            <p>
              GCC (&ldquo;we,&rdquo; &ldquo;our,&rdquo; or &ldquo;us&rdquo;) is committed to protecting the privacy of our clients and users of our relocation services website. This Privacy Policy details how we collect, use, store, and safeguard personal credentials, documents, and inquiry submissions.
            </p>

            <h3 className="text-sm font-bold text-[#0B1F3A] uppercase tracking-wider mt-4">
              1. Information Collection
            </h3>
            <p>
              We collect personal data that you provide voluntarily through contact forms, eligibility assessments, or email correspondence. This includes your name, email address, phone number, destination of interest, and uploaded files (such as CVs, certificates, and passport copies).
            </p>

            <h3 className="text-sm font-bold text-[#0B1F3A] uppercase tracking-wider mt-4">
              2. Document Handling and NDA Compliance
            </h3>
            <p>
              All files submitted for relocation and attestation services are treated with absolute confidentiality. In accordance with our bilateral Non-Disclosure Agreement (NDA) policy, your credentials are never shared with unauthorized third parties and are only submitted to official government portal databases (such as ministries of foreign affairs and labor departments) for processing purposes.
            </p>

            <h3 className="text-sm font-bold text-[#0B1F3A] uppercase tracking-wider mt-4">
              3. Data Retention
            </h3>
            <p>
              We retain personal data and submitted files only as long as necessary to complete the consultancy services or as mandated by law. Attested documents are securely purged from our local databases within 30 days of case completion and distribution, unless otherwise requested in writing.
            </p>

            <h3 className="text-sm font-bold text-[#0B1F3A] uppercase tracking-wider mt-4">
              4. Contact Details
            </h3>
            <p>
              For inquiries regarding your personal data records or to request database removal, please contact our Jaipur HQ operations desk at: <a href="mailto:info@allgcc.com" className="text-cyan-600 hover:underline">info@allgcc.com</a>.
            </p>
          </div>
        </div>
      </section>

      <Footer />
      <StickyCTAs />
    </>
  );
}
