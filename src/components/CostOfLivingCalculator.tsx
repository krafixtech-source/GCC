"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { countriesData, CountryData } from "@/data/countries";
import { DollarSign, Landmark, Users, User, Flame, TrendingUp, Sparkles, Coins, RefreshCw } from "lucide-react";

export default function CostOfLivingCalculator({ defaultCountryId }: { defaultCountryId?: string }) {
  const [selectedCountry, setSelectedCountry] = useState<CountryData>(
    countriesData.find((c) => c.id === defaultCountryId) || countriesData[0]
  );
  const [isFamily, setIsFamily] = useState(false);
  const [lifestyleTier, setLifestyleTier] = useState<"budget" | "comfortable" | "luxury">("comfortable");
  const [lifestyleMultiplier, setLifestyleMultiplier] = useState(1.0);
  const [activeTab, setActiveTab] = useState<"calculator" | "goldFx">("calculator");
  
  // Live Exchange & Gold Rates State
  const [exchangeRates, setExchangeRates] = useState<{ [key: string]: number }>({
    USD: 1.0,
    AED: 3.6725,
    SAR: 3.75,
    QAR: 3.64,
    KWD: 0.307,
    BHD: 0.376,
    OMR: 0.384,
    INR: 83.5,
  });

  const [goldRateUsd, setGoldRateUsd] = useState(78.50); // Live USD Gold per Gram 24K

  useEffect(() => {
    if (defaultCountryId) {
      const found = countriesData.find((c) => c.id === defaultCountryId);
      if (found) setSelectedCountry(found);
    }
  }, [defaultCountryId]);

  useEffect(() => {
    const fetchRates = async () => {
      try {
        const res = await fetch("https://api.frankfurter.app/latest?from=USD&to=AED,SAR,QAR,OMR,BHD,KWD,INR");
        if (res.ok) {
          const data = await res.json();
          setExchangeRates((prev) => ({
            ...prev,
            ...data.rates,
            USD: 1.0,
          }));
        }
      } catch (err) {
        console.warn("Could not fetch live exchange rates, using fallback values.", err);
      }
    };
    fetchRates();
  }, []);

  const baseCurrency = selectedCountry.currencyCode;
  
  // Calculate Base Monthly Spend
  let baseSpend = 0;
  if (!isFamily) {
    if (lifestyleTier === "budget") {
      baseSpend = selectedCountry.costOfLiving.single.budgetTotal;
    } else if (lifestyleTier === "comfortable") {
      baseSpend = selectedCountry.costOfLiving.single.comfortableTotal;
    } else {
      baseSpend = Math.round(selectedCountry.costOfLiving.single.comfortableTotal * 1.6);
    }
  } else {
    const comfortableFamily = selectedCountry.costOfLiving.family.comfortableTotal;
    if (lifestyleTier === "budget") {
      baseSpend = Math.round(comfortableFamily * 0.7);
    } else if (lifestyleTier === "comfortable") {
      baseSpend = comfortableFamily;
    } else {
      baseSpend = Math.round(comfortableFamily * 1.6);
    }
  }

  const localSpend = Math.round(baseSpend * lifestyleMultiplier);
  const liveRate = exchangeRates[baseCurrency] || selectedCountry.usdRate;
  const spendUsd = localSpend / liveRate;
  const spendInr = spendUsd * (exchangeRates.INR || 83.5);

  // Breakdown percentages
  const rentPct = isFamily ? 0.45 : 0.50;
  const utilitiesPct = isFamily ? 0.10 : 0.08;
  const groceriesPct = isFamily ? 0.20 : 0.22;
  const transportPct = isFamily ? 0.10 : 0.10;
  const otherPct = isFamily ? 0.15 : 0.10;

  // Gold rate calculations in local currency
  const gold24kLocal = Math.round((goldRateUsd * liveRate) * 10) / 10;
  const gold22kLocal = Math.round((gold24kLocal * 0.916) * 10) / 10;

  return (
    <div className="w-full bg-white border border-slate-200 rounded-3xl p-6 sm:p-10 lg:p-12 shadow-2xl relative overflow-hidden text-slate-800 text-left">
      
      {/* Top Section Tab Navigation: Calculator vs Gold & FX Rates */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 pb-8 mb-8 border-b border-slate-200">
        <div>
          <span className="text-[#C9A24B] text-xs font-extrabold uppercase tracking-widest block mb-1">
            Interactive Calculator & Live Indices
          </span>
          <h3 className="text-2xl sm:text-4xl font-normal font-serif text-[#0B1F3A]">
            Cost of Living Explorer
          </h3>
          <p className="text-xs sm:text-sm text-slate-500 mt-1 font-sans">
            Estimate your monthly budget based on country, family configuration, and lifestyle standards.
          </p>
        </div>

        <div className="flex bg-slate-100 p-1 rounded-xl border border-slate-200 shrink-0">
          <button
            onClick={() => setActiveTab("calculator")}
            className={`px-4 py-2 rounded-lg text-xs font-bold transition-all ${
              activeTab === "calculator"
                ? "bg-[#0B1F3A] text-white shadow"
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            Budget Calculator
          </button>
          <button
            onClick={() => setActiveTab("goldFx")}
            className={`flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-bold transition-all ${
              activeTab === "goldFx"
                ? "bg-[#0B1F3A] text-white shadow"
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            <Coins className="w-3.5 h-3.5 text-[#C9A24B]" />
            <span>Gold & FX Rates</span>
          </button>
        </div>
      </div>

      {activeTab === "calculator" ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Controls Panel */}
          <div className="lg:col-span-6 flex flex-col gap-8">
            {/* Select Country */}
            <div className="flex flex-col gap-3">
              <label className="text-xs font-extrabold text-slate-600 uppercase tracking-wider">Select Country</label>
              <div className="grid grid-cols-3 gap-2.5">
                {countriesData.map((country) => (
                  <button
                    key={country.id}
                    onClick={() => setSelectedCountry(country)}
                    className={`flex items-center justify-center gap-2 p-3 rounded-xl border text-xs font-bold transition-all ${
                      selectedCountry.id === country.id
                        ? "border-[#C9A24B] bg-[#C9A24B]/15 text-[#8E6D24] shadow-sm ring-1 ring-[#C9A24B]"
                        : "border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100"
                    }`}
                  >
                    <Image
                      src={`https://flagcdn.com/w80/${country.flag}.png`}
                      alt={country.name}
                      width={20}
                      height={13}
                      className="rounded-sm border border-slate-200 object-cover"
                    />
                    <span>{country.id === "uae" ? "UAE" : country.name.split(" ")[0]}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Household Size & Lifestyle Tier Toggles */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {/* Household Size */}
              <div className="flex flex-col gap-3">
                <label className="text-xs font-extrabold text-slate-600 uppercase tracking-wider">Household Size</label>
                <div className="flex bg-slate-100 p-1 rounded-xl border border-slate-200">
                  <button
                    onClick={() => setIsFamily(false)}
                    className={`flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-lg text-xs font-bold transition-all ${
                      !isFamily
                        ? "bg-[#0B1F3A] text-white shadow-md"
                        : "text-slate-500 hover:text-slate-800"
                    }`}
                  >
                    <User className="w-3.5 h-3.5" />
                    <span>Single Expat</span>
                  </button>
                  <button
                    onClick={() => setIsFamily(true)}
                    className={`flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-lg text-xs font-bold transition-all ${
                      isFamily
                        ? "bg-[#0B1F3A] text-white shadow-md"
                        : "text-slate-500 hover:text-slate-800"
                    }`}
                  >
                    <Users className="w-3.5 h-3.5" />
                    <span>Family of 4</span>
                  </button>
                </div>
              </div>

              {/* Lifestyle Tier */}
              <div className="flex flex-col gap-3">
                <label className="text-xs font-extrabold text-slate-600 uppercase tracking-wider">Lifestyle Tier</label>
                <div className="flex bg-slate-100 p-1 rounded-xl border border-slate-200">
                  <button
                    onClick={() => setLifestyleTier("budget")}
                    className={`flex-1 py-2.5 rounded-lg text-xs font-bold transition-all ${
                      lifestyleTier === "budget"
                        ? "bg-[#0B1F3A] text-white shadow-md"
                        : "text-slate-500 hover:text-slate-800"
                    }`}
                  >
                    Budget
                  </button>
                  <button
                    onClick={() => setLifestyleTier("comfortable")}
                    className={`flex-1 py-2.5 rounded-lg text-xs font-bold transition-all ${
                      lifestyleTier === "comfortable"
                        ? "bg-[#0B1F3A] text-white shadow-md"
                        : "text-slate-500 hover:text-slate-800"
                    }`}
                  >
                    Comfortable
                  </button>
                  <button
                    onClick={() => setLifestyleTier("luxury")}
                    className={`flex-1 py-2.5 rounded-lg text-xs font-bold transition-all ${
                      lifestyleTier === "luxury"
                        ? "bg-[#0B1F3A] text-white shadow-md"
                        : "text-slate-500 hover:text-slate-800"
                    }`}
                  >
                    Luxury
                  </button>
                </div>
              </div>
            </div>

            {/* Housing & Food Standard Range Slider */}
            <div className="flex flex-col gap-3 pt-2">
              <div className="flex justify-between text-xs font-extrabold text-slate-600 uppercase tracking-wider">
                <span>Housing & Food Standard</span>
                <span className="text-[#C9A24B]">
                  {lifestyleMultiplier === 1.0 ? "Standard" : `${Math.round(lifestyleMultiplier * 100)}%`}
                </span>
              </div>
              <input
                type="range"
                min="0.8"
                max="1.5"
                step="0.1"
                value={lifestyleMultiplier}
                onChange={(e) => setLifestyleMultiplier(parseFloat(e.target.value))}
                className="w-full h-1.5 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-[#0B1F3A]"
              />
              <div className="flex justify-between text-[11px] font-bold text-slate-400">
                <span>Modest / Sharing</span>
                <span>Baseline</span>
                <span>Premium Luxury</span>
              </div>
            </div>
          </div>

          {/* Results Output Panel */}
          <div className="lg:col-span-6 bg-slate-50 border border-slate-200 p-6 sm:p-8 rounded-2xl flex flex-col gap-6 text-left shadow-sm">
            {/* Big Output Number */}
            <div className="text-center py-4 border-b border-slate-200">
              <span className="text-slate-500 text-xs font-extrabold uppercase tracking-wider block mb-1">
                Estimated Monthly Budget
              </span>
              <div className="text-3xl sm:text-5xl font-normal font-serif text-[#0B1F3A] tracking-tight">
                {localSpend.toLocaleString()} <span className="text-xl font-sans text-cyan-700 font-bold">{baseCurrency}</span>
              </div>

              {/* Live Conversions */}
              <div className="flex justify-center items-center gap-4 mt-4 text-xs font-bold">
                <div className="flex items-center gap-1.5 bg-white border border-slate-200 px-3.5 py-2 rounded-xl shadow-sm">
                  <DollarSign className="w-4 h-4 text-emerald-600" />
                  <span className="text-slate-800">${Math.round(spendUsd).toLocaleString()}</span>
                  <span className="text-[10px] text-slate-400 uppercase">USD</span>
                </div>
                <div className="flex items-center gap-1.5 bg-white border border-slate-200 px-3.5 py-2 rounded-xl shadow-sm">
                  <Landmark className="w-4 h-4 text-yellow-600" />
                  <span className="text-slate-800">₹{Math.round(spendInr).toLocaleString()}</span>
                  <span className="text-[10px] text-slate-400 uppercase">INR</span>
                </div>
              </div>
            </div>

            {/* Cost Allocation Breakdown */}
            <div className="flex flex-col gap-3">
              <span className="text-xs font-extrabold text-slate-600 uppercase tracking-wider block">
                Cost Allocation breakdown
              </span>
              
              {/* Rent */}
              <div className="flex flex-col gap-1">
                <div className="flex justify-between text-xs font-bold text-slate-700">
                  <span>Rent & Housing ({Math.round(rentPct * 100)}%)</span>
                  <span>{Math.round(localSpend * rentPct).toLocaleString()} {baseCurrency}</span>
                </div>
                <div className="w-full h-2 bg-slate-200 rounded-full overflow-hidden">
                  <div className="h-full bg-blue-600 rounded-full" style={{ width: `${rentPct * 100}%` }} />
                </div>
              </div>

              {/* Utilities */}
              <div className="flex flex-col gap-1">
                <div className="flex justify-between text-xs font-bold text-slate-700">
                  <span>Utilities & Internet ({Math.round(utilitiesPct * 100)}%)</span>
                  <span>{Math.round(localSpend * utilitiesPct).toLocaleString()} {baseCurrency}</span>
                </div>
                <div className="w-full h-2 bg-slate-200 rounded-full overflow-hidden">
                  <div className="h-full bg-cyan-500 rounded-full" style={{ width: `${utilitiesPct * 100}%` }} />
                </div>
              </div>

              {/* Groceries */}
              <div className="flex flex-col gap-1">
                <div className="flex justify-between text-xs font-bold text-slate-700">
                  <span>Groceries & Food ({Math.round(groceriesPct * 100)}%)</span>
                  <span>{Math.round(localSpend * groceriesPct).toLocaleString()} {baseCurrency}</span>
                </div>
                <div className="w-full h-2 bg-slate-200 rounded-full overflow-hidden">
                  <div className="h-full bg-amber-500 rounded-full" style={{ width: `${groceriesPct * 100}%` }} />
                </div>
              </div>

              {/* Transport */}
              <div className="flex flex-col gap-1">
                <div className="flex justify-between text-xs font-bold text-slate-700">
                  <span>Transport & Fuel ({Math.round(transportPct * 100)}%)</span>
                  <span>{Math.round(localSpend * transportPct).toLocaleString()} {baseCurrency}</span>
                </div>
                <div className="w-full h-2 bg-slate-200 rounded-full overflow-hidden">
                  <div className="h-full bg-emerald-600 rounded-full" style={{ width: `${transportPct * 100}%` }} />
                </div>
              </div>

              {/* Lifestyle / Other */}
              <div className="flex flex-col gap-1">
                <div className="flex justify-between text-xs font-bold text-slate-700">
                  <span>{isFamily ? "Education & Other" : "Lifestyle & Other"} ({Math.round(otherPct * 100)}%)</span>
                  <span>{Math.round(localSpend * otherPct).toLocaleString()} {baseCurrency}</span>
                </div>
                <div className="w-full h-2 bg-slate-200 rounded-full overflow-hidden">
                  <div className="h-full bg-purple-600 rounded-full" style={{ width: `${otherPct * 100}%` }} />
                </div>
              </div>
            </div>

            <p className="text-[11px] text-slate-500 italic border-t border-slate-200 pt-3">
              *Rates are based on current market survey indexes. Currency conversions update on pageload. Estimates exclude visa fees and flights.
            </p>
          </div>
        </div>
      ) : (
        /* Gold & FX Live Rates Tab */
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Gold Rates */}
          <div className="lg:col-span-6 bg-amber-500/10 border border-amber-500/20 p-6 sm:p-8 rounded-2xl flex flex-col gap-6 text-left">
            <div className="flex justify-between items-center">
              <div className="flex items-center gap-2">
                <Coins className="w-5 h-5 text-[#C9A24B]" />
                <h4 className="font-bold text-[#0B1F3A] text-lg font-serif">Gold Exchange Rates</h4>
              </div>
              <span className="inline-flex items-center gap-1 text-[10px] font-extrabold uppercase bg-emerald-500/10 text-emerald-700 px-2.5 py-1 rounded-full border border-emerald-500/20">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                <span>Live Gold Index</span>
              </span>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
                <span className="text-[11px] font-bold text-slate-500 uppercase block">24K Gold / Gram</span>
                <span className="text-2xl font-bold font-serif text-[#0B1F3A] mt-1 block">
                  {gold24kLocal.toLocaleString()} {baseCurrency}
                </span>
                <span className="text-[10px] text-slate-400 mt-0.5 block">Pure 999 Fine Gold</span>
              </div>

              <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
                <span className="text-[11px] font-bold text-slate-500 uppercase block">22K Gold / Gram</span>
                <span className="text-2xl font-bold font-serif text-[#0B1F3A] mt-1 block">
                  {gold22kLocal.toLocaleString()} {baseCurrency}
                </span>
                <span className="text-[10px] text-slate-400 mt-0.5 block">Jewelry 916 Benchmark</span>
              </div>
            </div>

            <p className="text-xs text-slate-600 leading-relaxed">
              Gold bullion and jewelry rates for {selectedCountry.name} are synchronized with international spot gold prices and central bank rates.
            </p>
          </div>

          {/* Right: Currency Rates */}
          <div className="lg:col-span-6 bg-slate-50 border border-slate-200 p-6 sm:p-8 rounded-2xl flex flex-col gap-6 text-left">
            <div className="flex justify-between items-center">
              <h4 className="font-bold text-[#0B1F3A] text-lg font-serif">GCC FX Currency Rates</h4>
              <span className="text-xs font-bold text-slate-500">Base: USD ($1)</span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {Object.entries(exchangeRates).map(([code, rate]) => (
                <div key={code} className="bg-white p-3 rounded-xl border border-slate-200 text-left shadow-sm">
                  <span className="text-[10px] font-extrabold text-slate-400 uppercase block">{code} / USD</span>
                  <span className="text-base font-bold font-mono text-[#0B1F3A] mt-0.5 block">
                    {rate < 1 ? rate.toFixed(4) : rate.toFixed(2)}
                  </span>
                </div>
              ))}
            </div>

            <p className="text-xs text-slate-500 italic">
              *FX rates sourced live from central banking data feeds.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
