import React from "react";

export default function ServiceTicker() {
  const marqueePhrases = [
    "Visa Services",
    "Legal Services",
    "Business Solutions",
    "Education Services",
    "Jobs Services",
    "GCC Support"
  ];

  const doublePhrases = [...marqueePhrases, ...marqueePhrases, ...marqueePhrases, ...marqueePhrases];

  return (
    <div className="w-full bg-white border-y border-slate-200/60 py-12 md:py-16 overflow-hidden relative select-none">
      <div className="animate-marquee whitespace-nowrap flex items-center gap-12 text-3xl sm:text-5xl lg:text-6xl font-normal font-serif text-[#0B1F3A] tracking-tight">
        {doublePhrases.map((phrase, idx) => (
          <div key={idx} className="flex items-center gap-12">
            <span>{phrase}</span>
            <span className="text-[#C9A24B] font-sans font-bold">—</span>
          </div>
        ))}
      </div>
    </div>
  );
}
