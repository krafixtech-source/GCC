export interface CostOfLivingItem {
  single: {
    rent: string;
    utilities: string;
    groceries: string;
    transport: string;
    budgetTotal: number; // in local currency
    comfortableTotal: number; // in local currency
  };
  family: {
    rent: string;
    utilities: string;
    groceries: string;
    transport: string;
    schoolFees: string;
    comfortableTotal: number; // in local currency
  };
}

export interface CountryData {
  id: string;
  name: string;
  capital: string;
  currency: string;
  currencyCode: string;
  usdRate: number; // 1 currencyCode = X USD (or 1 USD = X currencyCode)
  flag: string; // flagcdn png code
  population: string;
  language: string;
  religion: string;
  timeZone: string;
  dialCode: string;
  domain: string;
  leaders: {
    role: string;
    name: string;
    description: string;
  }[];
  regionsLabel: string; // "Emirates" or "Major Cities"
  regions: string[];
  industries: string[];
  costOfLiving: CostOfLivingItem;
  affordableAreas: string[];
  expensiveAreas: string[];
  education: {
    stages: { age: string; name: string }[];
    types: string[];
    topUnis: string[];
    fees: string;
  };
  healthcare: {
    scheme: string;
    insuranceCost: string;
    gpCost: string;
    specialistCost: string;
    mriCost: string;
    dentalCost: string;
  };
  attractions: {
    name: string;
    cost: string;
    description: string;
  }[];
  diningHotels: string[];
  culture: {
    religionDetail: string;
    menDress: string;
    womenDress: string;
    traditions: string;
  };
  bestTime: string;
  megaProjects: string[];
  techAiFocus?: string;
  hook: string;
}

export const countriesData: CountryData[] = [
  {
    id: "uae",
    name: "United Arab Emirates",
    capital: "Abu Dhabi",
    currency: "UAE Dirham",
    currencyCode: "AED",
    usdRate: 3.6725,
    flag: "ae",
    population: "~10 million",
    language: "Arabic (Official); English, Hindi, Urdu widely spoken",
    religion: "Islam",
    timeZone: "GMT+4",
    dialCode: "+971",
    domain: ".ae",
    hook: "The region's global business & lifestyle hub",
    leaders: [
      {
        role: "President",
        name: "Mohamed bin Zayed Al Nahyan (MBZ)",
        description: "Leading the UAE's modern strategic, economic, and diplomatic vision since 2022."
      },
      {
        role: "Vice President & PM",
        name: "Sheikh Mohammed bin Rashid Al Maktoum (MBR)",
        description: "Ruler of Dubai, architect of the Burj Khalifa, Dubai Metro, and Palm Jumeirah."
      }
    ],
    regionsLabel: "Emirates",
    regions: ["Abu Dhabi", "Dubai", "Sharjah", "Ajman", "Ras Al Khaimah", "Fujairah", "Umm Al Quwain"],
    industries: ["Oil & Gas", "Tourism & Hospitality", "Real Estate", "Financial Services", "Aviation & Logistics", "Technology"],
    costOfLiving: {
      single: {
        rent: "AED 4,000–10,000",
        utilities: "AED 400–1,000",
        groceries: "AED 800–1,500",
        transport: "AED 300–800",
        budgetTotal: 7000,
        comfortableTotal: 14000
      },
      family: {
        rent: "AED 7,000–20,000",
        utilities: "AED 1,000–3,000",
        groceries: "AED 2,000–4,000",
        transport: "AED 1,000–3,000",
        schoolFees: "AED 15,000–120,000/child/year",
        comfortableTotal: 25000
      }
    },
    affordableAreas: ["Sharjah", "Ajman", "Ras Al Khaimah"],
    expensiveAreas: ["Dubai (Downtown, Marina)", "Abu Dhabi (Saadiyat Island)"],
    education: {
      stages: [
        { age: "4–5 yrs", name: "Kindergarten" },
        { age: "6–11 yrs", name: "Primary School" },
        { age: "12–14 yrs", name: "Middle School" },
        { age: "15–18 yrs", name: "Secondary School" }
      ],
      types: ["British", "American", "IB", "CBSE", "ICSE", "French", "Pakistani"],
      topUnis: ["UAE University", "Khalifa University", "American University of Sharjah", "University of Dubai"],
      fees: "AED 30,000–100,000+ per year"
    },
    healthcare: {
      scheme: "Dubai Health Card (AED 320–500/yr) & mandatory private employer insurance",
      insuranceCost: "Basic: AED 700–2,500/yr | Standard: AED 2,500–8,000/yr | Premium: AED 8,000–25,000/yr",
      gpCost: "AED 150–500",
      specialistCost: "AED 250–800",
      mriCost: "AED 1,500–5,000",
      dentalCost: "AED 200–700 (Cleaning)"
    },
    attractions: [
      { name: "Burj Khalifa", cost: "AED 169–399+ (Observation deck)", description: "The world's tallest building." },
      { name: "Dubai Mall", cost: "Free entry", description: "One of the world's largest retail and entertainment centers." },
      { name: "Palm Jumeirah", cost: "Free entry", description: "Iconic tree-shaped artificial island." },
      { name: "Ferrari World Abu Dhabi", cost: "AED 295–400+", description: "World's first Ferrari-branded theme park." }
    ],
    diningHotels: ["Burj Al Arab", "Atlantis The Palm", "Emirates Palace Mandarin Oriental (Abu Dhabi)", "Armani Hotel Dubai"],
    culture: {
      religionDetail: "Islam is the official religion. Tolerance of other faiths with various churches, temples, and gurdwaras.",
      menDress: "Kandura (white ankle-length robe), Ghutra (headscarf), and Agal (black cord).",
      womenDress: "Abaya (flowing black robe) worn over regular clothing, paired with a Shayla (hijab).",
      traditions: "Known for generosity, greeting guests with Arabic coffee (Gahwa) and dates."
    },
    bestTime: "October to April (Cool winter season)",
    megaProjects: ["Dubai Reefs", "Etihad Rail Expansion", "Mohammed bin Rashid Al Maktoum Solar Park", "Ciel Tower Dubai"]
  },
  {
    id: "saudi-arabia",
    name: "Saudi Arabia",
    capital: "Riyadh",
    currency: "Saudi Riyal",
    currencyCode: "SAR",
    usdRate: 3.75,
    flag: "sa",
    population: "~37–38 million",
    language: "Arabic (Official); English, Urdu, Hindi widely understood",
    religion: "Islam",
    timeZone: "GMT+3",
    dialCode: "+966",
    domain: ".sa",
    hook: "Vision 2030 — the fastest-growing Gulf economy",
    leaders: [
      {
        role: "King",
        name: "Salman bin Abdulaziz Al Saud",
        description: "Custodian of the Two Holy Mosques, reigning since 2015."
      },
      {
        role: "Crown Prince & PM",
        name: "Mohammed bin Salman (MBS)",
        description: "Architect of Vision 2030, driving sweeping social, economic, and cultural transformations."
      }
    ],
    regionsLabel: "Major Cities",
    regions: ["Riyadh (Admin/Finance)", "Jeddah (Red Sea Port & Gateway)", "Mecca", "Medina", "Dammam", "Khobar"],
    industries: ["Oil & Petrochemicals", "Mining & Minerals", "Construction & Real Estate", "Tourism (Religious & Leisure)", "Tech Startups"],
    costOfLiving: {
      single: {
        rent: "SAR 2,000–5,000",
        utilities: "SAR 250–600",
        groceries: "SAR 800–1,500",
        transport: "SAR 200–800",
        budgetTotal: 4500,
        comfortableTotal: 8000
      },
      family: {
        rent: "SAR 4,000–10,000",
        utilities: "SAR 500–1,200",
        groceries: "SAR 2,000–4,000",
        transport: "SAR 500–1,500",
        schoolFees: "SAR 15,000–60,000/child/year",
        comfortableTotal: 15000
      }
    },
    affordableAreas: ["Abha", "Hail", "Tabuk"],
    expensiveAreas: ["Riyadh (Al Olaya, Hittin)", "Jeddah (Al Hamra)", "Khobar"],
    education: {
      stages: [
        { age: "3–5 yrs", name: "Kindergarten" },
        { age: "6–11 yrs", name: "Primary School" },
        { age: "12–14 yrs", name: "Middle School" },
        { age: "15–18 yrs", name: "Secondary School" }
      ],
      types: ["British", "American", "IB", "CBSE", "Pakistani"],
      topUnis: ["King Saud University", "King Abdulaziz University", "King Fahd University of Petroleum and Minerals (KFUPM)"],
      fees: "SAR 20,000–80,000+ per year"
    },
    healthcare: {
      scheme: "Mandatory employer-sponsored insurance for all expat residents",
      insuranceCost: "Basic: SAR 1,000–3,000/yr | Standard: SAR 3,000–7,000/yr | Premium: SAR 8,000–20,000+/yr",
      gpCost: "SAR 100–300",
      specialistCost: "SAR 200–600",
      mriCost: "SAR 1,000–3,500",
      dentalCost: "SAR 150–500 (Basic care)"
    },
    attractions: [
      { name: "AlUla & Hegra", cost: "SAR 95–150 (Tours)", description: "UNESCO Heritage site with 2,000-year-old Nabataean tombs." },
      { name: "Kingdom Centre Sky Bridge", cost: "SAR 60–80", description: "Riyadh's iconic suspension bridge looking over the skyline." },
      { name: "Red Sea Project", cost: "Luxury pricing", description: "Elite sustainable island and coastal destination." },
      { name: "Holy Sites (Mecca & Medina)", cost: "Free/Authorized entry", description: "Grand Mosque of Mecca and Prophet's Mosque of Medina." }
    ],
    diningHotels: ["Nujuma (Ritz-Carlton Reserve Red Sea)", "The St. Regis Red Sea", "Shebara Resort", "Four Seasons Riyadh"],
    culture: {
      religionDetail: "Islam is the official religion; home to the two holiest Islamic sanctuaries.",
      menDress: "Thobe (ankle-length robe), Shemagh or Ghutra (red-and-white or white headscarf), and Agal.",
      womenDress: "Abaya and Hijab. Dressing guidelines are now relaxed for foreigners, but modesty is legally required in public.",
      traditions: "Deeply rooted in tribal hospitality, Arabic coffee served from a 'Dallah' pot."
    },
    bestTime: "October to March (Mild weather)",
    megaProjects: ["NEOM (The Line, Oxagon, Trojena)", "The Red Sea Project", "Qiddiya Entertainment City", "Diriyah Gate"]
  },
  {
    id: "qatar",
    name: "Qatar",
    capital: "Doha",
    currency: "Qatari Riyal",
    currencyCode: "QAR",
    usdRate: 3.64,
    flag: "qa",
    population: "~3 million",
    language: "Arabic; English, Hindi, Urdu, Tagalog widely spoken",
    religion: "Islam",
    timeZone: "GMT+3",
    dialCode: "+974",
    domain: ".qa",
    hook: "World-class infrastructure, high income, low tax",
    leaders: [
      {
        role: "Emir",
        name: "Sheikh Tamim bin Hamad Al Thani",
        description: "Reigning since 2013, delivered the FIFA World Cup 2022, championing Qatar National Vision 2030."
      }
    ],
    regionsLabel: "Major Municipalities",
    regions: ["Doha", "Al Rayyan", "Al Wakrah", "Lusail", "Al Khor", "Umm Salal"],
    industries: ["Liquefied Natural Gas (LNG)", "Petrochemicals", "Aviation & Logistics", "International Finance", "Sports Tourism"],
    costOfLiving: {
      single: {
        rent: "QAR 3,000–7,000",
        utilities: "QAR 200–600",
        groceries: "QAR 800–1,500",
        transport: "QAR 150–500",
        budgetTotal: 5500,
        comfortableTotal: 10500
      },
      family: {
        rent: "QAR 6,000–15,000",
        utilities: "QAR 500–1,000",
        groceries: "QAR 2,000–4,000",
        transport: "QAR 1,000–2,500",
        schoolFees: "QAR 15,000–80,000/child/year",
        comfortableTotal: 22000
      }
    },
    affordableAreas: ["Al Wakrah", "Al Khor", "Umm Salal"],
    expensiveAreas: ["West Bay", "The Pearl-Qatar", "Lusail Marina"],
    education: {
      stages: [
        { age: "3–5 yrs", name: "Kindergarten" },
        { age: "6–11 yrs", name: "Primary School" },
        { age: "12–14 yrs", name: "Middle School" },
        { age: "15–18 yrs", name: "Secondary School" }
      ],
      types: ["British", "American", "IB", "CBSE", "Pakistani", "Philippine"],
      topUnis: ["Qatar University", "Hamad Bin Khalifa University", "Georgetown University in Qatar", "Carnegie Mellon Qatar"],
      fees: "QAR 20,000–100,000+ per year"
    },
    healthcare: {
      scheme: "Hamad Medical Corporation (HMC) subsidized health card (~QAR 100/yr) & private cover",
      insuranceCost: "Basic: QAR 1,000–3,000/yr | Standard: QAR 3,000–8,000/yr | Premium: QAR 8,000–20,000+/yr",
      gpCost: "QAR 100–300",
      specialistCost: "QAR 200–600",
      mriCost: "QAR 1,000–3,000",
      dentalCost: "QAR 150–500"
    },
    attractions: [
      { name: "Museum of Islamic Art", cost: "Free entry", description: "Masterpiece of design housing 1,400 years of Islamic art." },
      { name: "Souq Waqif", cost: "Free entry", description: "Historic market featuring traditional crafts, spices, and cafes." },
      { name: "The Pearl-Qatar", cost: "Free entry", description: "Glamorous man-made residential and marina district." },
      { name: "Khor Al Adaid (Inland Sea)", cost: "QAR 150–500 (Desert tour)", description: "UNESCO site where desert dunes meet the ocean." }
    ],
    diningHotels: ["Raffles Doha", "The Ritz-Carlton Doha", "Four Seasons Hotel Doha", "Mandarin Oriental Doha", "The St. Regis Doha"],
    culture: {
      religionDetail: "Islam is the official religion; Sunni majority. Other denominations practice freely in designated zones.",
      menDress: "Thobe (long white shirt), Ghutra, and Agal.",
      womenDress: "Abaya and Shayla. Modesty in public places is highly appreciated.",
      traditions: "Rich maritime history (pearling), high cultural emphasis on poetry, falconry, and camel racing."
    },
    bestTime: "November to March (Pleasant weather)",
    megaProjects: ["Lusail Smart City", "Hamad International Airport Expansion", "North Field LNG Expansion", "Msheireb Downtown Doha"]
  },
  {
    id: "kuwait",
    name: "Kuwait",
    capital: "Kuwait City",
    currency: "Kuwaiti Dinar",
    currencyCode: "KWD",
    usdRate: 0.307, // 1 USD ≈ 0.307 KWD, i.e., 1 KWD ≈ 3.25 USD
    flag: "kw",
    population: "~4.9 million",
    language: "Arabic (Official); English, Hindi, Urdu widely spoken",
    religion: "Islam",
    timeZone: "GMT+3",
    dialCode: "+965",
    domain: ".kw",
    hook: "Stable, oil-rich country with the world's strongest currency",
    leaders: [
      {
        role: "Emir",
        name: "Sheikh Mishal Al-Ahmad Al-Jaber Al-Sabah",
        description: "Reigning since December 2023, driving government transparency reforms and the New Kuwait 2035 vision."
      }
    ],
    regionsLabel: "Governorates",
    regions: ["Kuwait City (Financial)", "Hawalli (Commerce)", "Salmiya (Residential)", "Farwaniya", "Ahmadi", "Jahra"],
    industries: ["Crude Oil & Refining", "Petrochemicals", "Banking & Finance", "Construction & Engineering", "Logistics & Transport"],
    costOfLiving: {
      single: {
        rent: "KWD 250–600",
        utilities: "KWD 20–50",
        groceries: "KWD 80–150",
        transport: "KWD 20–80",
        budgetTotal: 500,
        comfortableTotal: 1000
      },
      family: {
        rent: "KWD 500–1,200",
        utilities: "KWD 40–100",
        groceries: "KWD 250–500",
        transport: "KWD 100–300",
        schoolFees: "KWD 1,500–8,000/child/year",
        comfortableTotal: 2000
      }
    },
    affordableAreas: ["Farwaniya", "Jahra", "Fahaheel"],
    expensiveAreas: ["Salmiya", "Kuwait City (Sharq)", "Sabah Al Salem"],
    education: {
      stages: [
        { age: "4–5 yrs", name: "Kindergarten" },
        { age: "6–10 yrs", name: "Primary School" },
        { age: "11–14 yrs", name: "Intermediate School" },
        { age: "15–18 yrs", name: "Secondary School" }
      ],
      types: ["British", "American", "IB", "CBSE", "Pakistani"],
      topUnis: ["Kuwait University", "Gulf University for Science and Technology (GUST)", "American University of Kuwait (AUK)"],
      fees: "KWD 2,000–8,000+ per year"
    },
    healthcare: {
      scheme: "Subsidized public care for nationals; mandatory health card for residents (~KWD 50–100/yr)",
      insuranceCost: "Basic: KWD 50–150/yr | Standard: KWD 150–400/yr | Premium: KWD 500–1,500+/yr",
      gpCost: "KWD 10–25",
      specialistCost: "KWD 20–50",
      mriCost: "KWD 80–250",
      dentalCost: "KWD 15–40"
    },
    attractions: [
      { name: "Kuwait Towers", cost: "KWD 3 (Deck)", description: "Three iconic blue-green globe towers with a revolving deck." },
      { name: "Grand Mosque", cost: "Free tours", description: "Kuwait's official state mosque, architectural masterpiece." },
      { name: "Sheikh Jaber Al-Ahmad Cultural Centre", cost: "Ticket-dependent", description: "Stunning titanium-clad national opera house." },
      { name: "Al Shaheed Park", cost: "Free entry", description: "Kuwait's largest urban park featuring botanical gardens and museums." }
    ],
    diningHotels: ["Four Seasons Kuwait at Burj Alshaya", "Waldorf Astoria Kuwait", "Jumeirah Messilah Beach Resort", "Grand Hyatt Kuwait"],
    culture: {
      religionDetail: "Islam is the official religion; parliamentary framework with constitutional freedoms.",
      menDress: "Dishdasha (white or dark robe), Ghutra, and Agal.",
      womenDress: "Abaya and Hijab are common, though western wear is also popular and respected.",
      traditions: "Famous for the 'Diwaniya' — a traditional forum for social and political gatherings."
    },
    bestTime: "November to April (Cool breeze, occasional rain)",
    megaProjects: ["Silk City (Madinat Al Hareer)", "Mubarak Al Kabeer Port", "Kuwait International Airport Terminal 2", "Saad Al Abdullah Smart City"],
    techAiFocus: "Digital government acceleration, AI implementations, and cybersecurity hubs (Kuwait Silicon Valley initiatives)."
  },
  {
    id: "bahrain",
    name: "Bahrain",
    capital: "Manama",
    currency: "Bahraini Dinar",
    currencyCode: "BHD",
    usdRate: 0.376, // 1 USD ≈ 0.376 BHD, i.e., 1 BHD ≈ 2.65 USD
    flag: "bh",
    population: "~1.6 million",
    language: "Arabic (Official); English, Hindi, Urdu widely used in business",
    religion: "Islam",
    timeZone: "GMT+3",
    dialCode: "+973",
    domain: ".bh",
    hook: "The GCC's long-standing FinTech & banking capital",
    leaders: [
      {
        role: "King",
        name: "Hamad bin Isa Al Khalifa",
        description: "Spearheaded economic liberalization, banking expansion, and infrastructure modernization."
      },
      {
        role: "Crown Prince & PM",
        name: "Salman bin Hamad Al Khalifa",
        description: "Driving the Bahrain Economic Vision 2030 focusing on sustainability and high-tech sectors."
      }
    ],
    regionsLabel: "Major Cities",
    regions: ["Manama (Financial Hub)", "Muharraq (Heritage)", "Riffa", "Isa Town", "Hamad Town", "Sitra"],
    industries: ["Offshore Banking & FinTech", "Oil Refining", "Aluminium Production", "Tourism & Leisure", "Logistics"],
    costOfLiving: {
      single: {
        rent: "BHD 250–600",
        utilities: "BHD 30–80",
        groceries: "BHD 80–180",
        transport: "BHD 30–100",
        budgetTotal: 500,
        comfortableTotal: 1000
      },
      family: {
        rent: "BHD 500–1,200",
        utilities: "BHD 50–120",
        groceries: "BHD 250–500",
        transport: "BHD 100–300",
        schoolFees: "BHD 1,500–8,000/child/year",
        comfortableTotal: 1900
      }
    },
    affordableAreas: ["Isa Town", "Hamad Town", "Sitra"],
    expensiveAreas: ["Seef", "Amwaj Islands", "Juffair"],
    education: {
      stages: [
        { age: "4–5 yrs", name: "Kindergarten" },
        { age: "6–11 yrs", name: "Primary School" },
        { age: "12–14 yrs", name: "Intermediate School" },
        { age: "15–18 yrs", name: "Secondary School" }
      ],
      types: ["British", "American", "IB", "CBSE", "Pakistani"],
      topUnis: ["University of Bahrain", "Arabian Gulf University", "Royal University for Women"],
      fees: "BHD 1,500–8,000+ per year"
    },
    healthcare: {
      scheme: "Free/subsidized public care for nationals; private insurance required for expats",
      insuranceCost: "Basic: BHD 80–250/yr | Standard: BHD 250–800/yr | Premium: BHD 800–2,500+/yr",
      gpCost: "BHD 10–25",
      specialistCost: "BHD 20–50",
      mriCost: "BHD 80–250",
      dentalCost: "BHD 15–40"
    },
    attractions: [
      { name: "Bahrain Fort (Qal'at al-Bahrain)", cost: "Free entry", description: "UNESCO site and historic capital of the ancient Dilmun civilization." },
      { name: "Bahrain National Museum", cost: "BHD 1", description: "Houses 6,000 years of archaeological history." },
      { name: "Al Fateh Grand Mosque", cost: "Free entry", description: "One of the largest mosques in the world, holding up to 7,000 worshippers." },
      { name: "Tree of Life", cost: "Free entry", description: "A 400-year-old green tree growing alone in the dry desert." }
    ],
    diningHotels: ["Four Seasons Bahrain Bay", "The Ritz-Carlton Bahrain", "The Gulf Hotel Bahrain", "Sofitel Bahrain Zallaq Thalassa"],
    culture: {
      religionDetail: "Islam is the official religion. Highly liberal society with a mixed local and expat cultural blend.",
      menDress: "Thobe (Dishdasha), Ghutra, and Agal.",
      womenDress: "Abaya and Shayla. Traditional dresses with gold embroidery are worn for celebrations.",
      traditions: "Renowned for warm friendliness, pottery crafts, and traditional music."
    },
    bestTime: "October to April",
    megaProjects: ["Bahrain Metro Project", "Airport Modernization Programme", "Bilaj Al Jazayer Coastal Development", "Financial Harbour Expansion"],
    techAiFocus: "Pioneering regional FinTech hub, AI startup incubators, and regulatory sandboxes for cryptocurrency."
  },
  {
    id: "oman",
    name: "Oman",
    capital: "Muscat",
    currency: "Omani Rial",
    currencyCode: "OMR",
    usdRate: 0.384, // 1 USD ≈ 0.384 OMR, i.e., 1 OMR ≈ 2.60 USD
    flag: "om",
    population: "~5.3 million",
    language: "Arabic (Official); English, Hindi, Bengali, Swahili spoken",
    religion: "Islam (Ibadi Islam is the largest denomination)",
    timeZone: "GMT+4",
    dialCode: "+968",
    domain: ".om",
    hook: "Scenic, safe, and culturally rich Sultanate with a focus on green energy",
    leaders: [
      {
        role: "Sultan",
        name: "Haitham bin Tariq",
        description: "Succeeded Sultan Qaboos in 2020, leading the 'Oman Vision 2040' for green diversification and global tourism."
      }
    ],
    regionsLabel: "Major Cities",
    regions: ["Muscat (Capital)", "Salalah (Southern Hub)", "Sohar (Port/Industrial)", "Nizwa (Historic Capital)", "Sur", "Duqm"],
    industries: ["Oil & Natural Gas", "Maritime Logistics & Shipping", "Ecotourism", "Fisheries & Agriculture", "Mining & Green Hydrogen"],
    costOfLiving: {
      single: {
        rent: "OMR 180–450",
        utilities: "OMR 20–50",
        groceries: "OMR 80–150",
        transport: "OMR 20–80",
        budgetTotal: 400,
        comfortableTotal: 850
      },
      family: {
        rent: "OMR 350–900",
        utilities: "OMR 40–100",
        groceries: "OMR 250–500",
        transport: "OMR 80–250",
        schoolFees: "OMR 1,500–8,000/child/year",
        comfortableTotal: 1600
      }
    },
    affordableAreas: ["Nizwa", "Sur", "Ibri"],
    expensiveAreas: ["Muscat (Al Mouj, Qurum)", "Salalah (during Khareef peak)"],
    education: {
      stages: [
        { age: "4–5 yrs", name: "Kindergarten" },
        { age: "6–10 yrs", name: "Primary School" },
        { age: "11–15 yrs", name: "Middle School" },
        { age: "16–18 yrs", name: "Secondary School" }
      ],
      types: ["British", "American", "IB", "CBSE", "Pakistani"],
      topUnis: ["Sultan Qaboos University", "University of Technology & Applied Sciences", "Middle East College"],
      fees: "OMR 1,500–6,000+ per year"
    },
    healthcare: {
      scheme: "Subsidized public care for citizens; private health insurance is standard for expat workforce",
      insuranceCost: "Basic: OMR 50–200/yr | Standard: OMR 200–500/yr | Premium: OMR 500–1,500+/yr",
      gpCost: "OMR 10–15",
      specialistCost: "OMR 20–50",
      mriCost: "OMR 100–300",
      dentalCost: "OMR 15–50"
    },
    attractions: [
      { name: "Sultan Qaboos Grand Mosque", cost: "Free entry", description: "Features a massive 21-tonne hand-woven carpet and Swarovski crystal chandelier." },
      { name: "Mutrah Souq", cost: "Free entry", description: "One of the oldest marketplaces in the Arab world, famous for frankincense and silver." },
      { name: "Jebel Shams (Grand Canyon of Arabia)", cost: "Free entry", description: "Oman's tallest peak, offering dramatic canyon views and hiking." },
      { name: "Wadi Shab", cost: "Free (small boat fee)", description: "Emerald pools, caves, and hidden waterfalls in a narrow gorge." }
    ],
    diningHotels: ["Al Bustan Palace (Ritz-Carlton) Muscat", "The Chedi Muscat", "Six Senses Zighy Bay", "Anantara Al Jabal Al Akhdar Resort", "The St. Regis Al Mouj Muscat"],
    culture: {
      religionDetail: "Ibadi Islam is the major school of thought, emphasizing modesty, peace, and tolerance.",
      menDress: "Dishdasha, paired with a Kumma (embroidered cap) or Mussar (turban).",
      womenDress: "Abaya and beautiful colorful traditional dresses with elaborate embroidery in regional styles.",
      traditions: "Legendary Arabian hospitality, serving guests 'Kahwa' coffee and dates; rich seafaring traditions."
    },
    bestTime: "October to April (winter), or June to September (Salalah monsoon/Khareef)",
    megaProjects: ["Oman Green Hydrogen Hub", "Duqm Special Economic Zone", "Yiti Sustainable City", "Sultan Haitham City Muscat"]
  }
];
