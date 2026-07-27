"use client";

import React, { useState } from "react";
import Image from "next/image";
import { countriesData, CountryData } from "@/data/countries";
import { Scale, Plus, Trash2 } from "lucide-react";

export default function CountryComparison() {
  const [selectedCountryIds, setSelectedCountryIds] = useState<string[]>(["uae", "saudi-arabia"]);

  const handleAddCountry = (id: string) => {
    if (selectedCountryIds.length < 3 && !selectedCountryIds.includes(id)) {
      setSelectedCountryIds([...selectedCountryIds, id]);
    }
  };

  const handleRemoveCountry = (id: string) => {
    if (selectedCountryIds.length > 1) {
      setSelectedCountryIds(selectedCountryIds.filter((cId) => cId !== id));
    }
  };

  const activeCountries = selectedCountryIds.map(
    (id) => countriesData.find((c) => c.id === id)!
  );

  const availableCountries = countriesData.filter(
    (c) => !selectedCountryIds.includes(c.id)
  );

  return (
    <div className="w-full bg-white border border-slate-200/60 rounded-2xl p-6 md:p-8 shadow-xl relative text-slate-800">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
        <div className="text-left">
          <span className="text-[#C9A24B] text-xs font-bold uppercase tracking-widest flex items-center gap-1.5">
            <Scale className="w-3.5 h-3.5" />
            Decision Helper
          </span>
          <h3 className="text-2xl font-bold font-serif text-[#0B1F3A] mt-1">Compare GCC Countries</h3>
          <p className="text-xs text-slate-500 mt-1">
            Compare key parameters side-by-side (select up to 3 countries).
          </p>
        </div>

        {/* Add Country Selectors */}
        {selectedCountryIds.length < 3 && availableCountries.length > 0 && (
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-xs text-slate-400 font-bold uppercase">Add to comparison:</span>
            {availableCountries.map((c) => (
              <button
                key={c.id}
                onClick={() => handleAddCountry(c.id)}
                className="flex items-center gap-1.5 bg-slate-50 border border-slate-200 hover:border-[#C9A24B]/30 hover:bg-[#C9A24B]/10 text-xs font-semibold px-3 py-1.5 rounded-lg text-slate-700 transition-all"
              >
                <Plus className="w-3.5 h-3.5 text-[#C9A24B]" />
                <span>{c.id === "uae" ? "UAE" : c.name.split(" ")[0]}</span>
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Comparison Grid */}
      <div className="overflow-x-auto no-scrollbar">
        <table className="w-full text-left border-collapse min-w-[700px]">
          <thead>
            <tr className="border-b border-slate-100">
              <th className="py-4 text-xs font-bold text-slate-400 uppercase w-1/4">Parameter</th>
              {activeCountries.map((country) => (
                <th key={country.id} className="py-4 px-4 text-[#0B1F3A] w-1/4">
                  <div className="flex justify-between items-center gap-3">
                    <div className="flex items-center gap-2.5">
                      <Image
                        src={`https://flagcdn.com/w80/${country.flag}.png`}
                        alt={country.name}
                        width={24}
                        height={16}
                        className="rounded-sm border border-slate-100"
                      />
                      <span className="font-bold text-sm tracking-wide text-[#0B1F3A]">
                        {country.name}
                      </span>
                    </div>
                    {selectedCountryIds.length > 1 && (
                      <button
                        onClick={() => handleRemoveCountry(country.id)}
                        className="text-slate-400 hover:text-red-500 p-1.5 hover:bg-red-50 rounded-lg transition-colors"
                        title="Remove"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 text-xs text-slate-700 font-semibold">
            {/* Capital */}
            <tr>
              <td className="py-4 text-slate-500 text-xs uppercase tracking-wider font-bold">Capital City</td>
              {activeCountries.map((c) => (
                <td key={c.id} className="py-4 px-4 font-bold text-[#0B1F3A]">{c.capital}</td>
              ))}
            </tr>
            {/* Currency */}
            <tr>
              <td className="py-4 text-slate-500 text-xs uppercase tracking-wider font-bold">Currency</td>
              {activeCountries.map((c) => (
                <td key={c.id} className="py-4 px-4 text-[#0B1F3A]">
                  {c.currency} ({c.currencyCode})
                  <span className="block text-[10px] text-slate-400 mt-0.5 font-medium">
                    1 USD &approx; {c.usdRate} {c.currencyCode}
                  </span>
                </td>
              ))}
            </tr>
            {/* Population */}
            <tr>
              <td className="py-4 text-slate-500 text-xs uppercase tracking-wider font-bold">Population</td>
              {activeCountries.map((c) => (
                <td key={c.id} className="py-4 px-4 text-[#0B1F3A]">{c.population}</td>
              ))}
            </tr>
            {/* Cost of Living baseline */}
            <tr>
              <td className="py-4 text-slate-500 text-xs uppercase tracking-wider font-bold">Cost of Living (Single)</td>
              {activeCountries.map((c) => (
                <td key={c.id} className="py-4 px-4">
                  <span className="block text-[#0B1F3A] font-bold">
                    {c.costOfLiving.single.comfortableTotal.toLocaleString()} {c.currencyCode}/mo
                  </span>
                  <span className="text-[10px] text-slate-400 font-medium">Comfortable lifestyle</span>
                </td>
              ))}
            </tr>
            {/* Top Industries */}
            <tr>
              <td className="py-4 text-slate-500 text-xs uppercase tracking-wider font-bold">Major Industries</td>
              {activeCountries.map((c) => (
                <td key={c.id} className="py-4 px-4">
                  <div className="flex flex-wrap gap-1">
                    {c.industries.slice(0, 3).map((ind, i) => (
                      <span key={i} className="text-[10px] font-bold bg-slate-50 border border-slate-200/60 px-2.5 py-0.5 rounded text-slate-600">
                        {ind}
                      </span>
                    ))}
                  </div>
                </td>
              ))}
            </tr>
            {/* Healthcare */}
            <tr>
              <td className="py-4 text-slate-500 text-xs uppercase tracking-wider font-bold">Healthcare Costs</td>
              {activeCountries.map((c) => (
                <td key={c.id} className="py-4 px-4">
                  <span className="block font-bold text-xs text-[#0B1F3A] truncate max-w-[200px]" title={c.healthcare.scheme}>
                    {c.healthcare.scheme}
                  </span>
                  <span className="block text-[10px] text-slate-400 font-medium mt-1">
                    GP visit: {c.healthcare.gpCost}
                  </span>
                </td>
              ))}
            </tr>
            {/* Dial Code & Domain */}
            <tr>
              <td className="py-4 text-slate-500 text-xs uppercase tracking-wider font-bold">Dial Code & TLD</td>
              {activeCountries.map((c) => (
                <td key={c.id} className="py-4 px-4">
                  <span className="text-[#0B1F3A] font-bold">{c.dialCode}</span>
                  <span className="text-[10px] text-slate-400 ml-2">({c.domain})</span>
                </td>
              ))}
            </tr>
            {/* Time zone */}
            <tr>
              <td className="py-4 text-slate-500 text-xs uppercase tracking-wider font-bold">Time Zone</td>
              {activeCountries.map((c) => (
                <td key={c.id} className="py-4 px-4 text-[#0B1F3A]">{c.timeZone}</td>
              ))}
            </tr>
            {/* Leaders */}
            <tr>
              <td className="py-4 text-slate-500 text-xs uppercase tracking-wider font-bold">Governance</td>
              {activeCountries.map((c) => (
                <td key={c.id} className="py-4 px-4 text-xs text-slate-700">
                  <span className="font-bold text-[#0B1F3A] block truncate max-w-[200px]" title={c.leaders[0].name}>
                    {c.leaders[0].role}: {c.leaders[0].name}
                  </span>
                  {c.leaders[1] && (
                    <span className="text-slate-500 block truncate max-w-[200px] mt-1 font-semibold" title={c.leaders[1].name}>
                      {c.leaders[1].role}: {c.leaders[1].name}
                    </span>
                  )}
                </td>
              ))}
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}
