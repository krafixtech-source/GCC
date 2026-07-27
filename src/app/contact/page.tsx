import React from "react";
import Image from "next/image";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import StickyCTAs from "@/components/StickyCTAs";
import ContactForm from "@/components/ContactForm";
import { Phone, Mail, Clock, MapPin, Landmark } from "lucide-react";

export default function Contact() {
  return (
    <>
      <Navbar />

      {/* Hero Header - Warm Sand */}
      <section className="bg-gradient-to-b from-[#F3F0E6] to-[#FAF9F6] pt-36 md:pt-40 pb-20 px-4 md:px-8 border-b border-slate-200/50 relative">
        <div className="max-w-4xl mx-auto text-center relative z-10 text-slate-800">
          <span className="text-[#C9A24B] text-xs font-bold uppercase tracking-widest">Connect With Us</span>
          <h1 className="text-4xl md:text-5xl font-bold font-serif text-[#0B1F3A] mt-2">
            Contact Our Desk
          </h1>
          <p className="text-slate-500 text-sm md:text-base mt-4 leading-relaxed max-w-2xl mx-auto font-medium font-semibold">
            Submit a secure, NDA-compliant consulting enquiry. All document compilations, attestations, and advisory operations are centered at our Jaipur administrative headquarters.
          </p>
        </div>
      </section>

      {/* Main Form & Map */}
      <section className="py-20 px-4 md:px-8 bg-[#FAF9F6]">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Column Contacts & Map */}
          <div className="lg:col-span-5 flex flex-col gap-8 text-left">
            <div className="flex flex-col gap-6 bg-white p-6 rounded-3xl border border-slate-200/60 shadow-md">
              <div className="relative w-full h-52 rounded-2xl overflow-hidden border border-slate-200/50 shadow-inner">
                <Image
                  src="/images/jaipur_hq_operations.png"
                  alt="Jaipur HQ Operations Desk"
                  fill
                  className="object-cover"
                />
              </div>
              <h2 className="text-2xl font-bold font-serif text-[#0B1F3A]">Jaipur HQ Office</h2>
              <p className="text-xs text-slate-500 leading-relaxed font-semibold">
                Our main operations center is located in Jaipur. We manage global MEA stampings, Embassy coordinates, and credential evaluations here.
              </p>

              <div className="flex flex-col gap-5 text-sm text-[#0B1F3A]">
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-[#C9A24B] shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold block text-slate-800">Address</span>
                    <span className="text-xs text-slate-500 leading-relaxed block mt-1 font-semibold">
                      Malviya Nagar, Jaipur, Rajasthan, India
                    </span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="w-5 h-5 text-[#C9A24B] shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold block text-slate-800">Phone Support</span>
                    <a href="tel:+917599912345" className="text-xs text-cyan-600 hover:underline block mt-1 font-bold">
                      +91 75999 12345
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Mail className="w-5 h-5 text-[#C9A24B] shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold block text-slate-800">Email Desk</span>
                    <a href="mailto:info@allgcc.com" className="text-xs text-cyan-600 hover:underline block mt-1 font-bold">
                      info@allgcc.com
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="w-5 h-5 text-[#C9A24B] shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold block text-slate-800">Operational Hours</span>
                    <span className="text-xs text-slate-500 leading-relaxed block mt-1 font-semibold">
                      8:00 AM – 8:00 PM, Monday to Sunday
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Google Map Embed (Jaipur) */}
            <div className="w-full h-80 rounded-2xl overflow-hidden border border-slate-200/60 relative bg-white shadow-xl">
              <iframe
                title="GCC Jaipur Office Location"
                src="https://maps.google.com/maps?q=Malviya%20Nagar,%20Jaipur,%20Rajasthan&t=&z=14&ie=UTF8&iwloc=&output=embed"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen={true}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="opacity-95 hover:opacity-100 transition-opacity"
              />
            </div>
          </div>

          {/* Right Column Enquiry Form */}
          <div className="lg:col-span-7">
            <ContactForm />
          </div>
        </div>
      </section>

      <Footer />
      <StickyCTAs />
    </>
  );
}
