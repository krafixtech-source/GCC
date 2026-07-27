export interface ServiceData {
  id: string;
  title: string;
  tagline: string;
  description: string;
  overview: string;
  iconName: "FileText" | "Shield" | "Briefcase" | "GraduationCap" | "UserCheck";
  whoItsFor: string[];
  process: string[];
  documents: string[];
  faqs: { question: string; answer: string }[];
}

export const servicesData: ServiceData[] = [
  {
    id: "visa-services",
    title: "Visa Services",
    tagline: "Tourist, residency, work, and investor visas made simple.",
    description: "Navigate GCC visa regulations with ease. We handle everything from document authentication to final visa issuance across all 6 countries.",
    overview: "Relocating, working, or visiting the GCC requires precise visa selection and processing. Our Visa Services cover all categories of visas for UAE, Saudi Arabia, Qatar, Kuwait, Bahrain, and Oman. We stay updated on the latest regulatory shifts, such as Golden Visas, green visas, and corporate sponsorship changes, to deliver a friction-free experience.",
    iconName: "FileText",
    whoItsFor: [
      "Expats relocating for new job opportunities",
      "High-net-worth investors looking for long-term Golden/Residency Visas",
      "Families seeking to reunite with sponsors in the Gulf",
      "Tourists and business visitors requiring fast entry permits"
    ],
    process: [
      "Initial Eligibility Assessment: Analyzing your nationality, destination, and purpose of travel.",
      "Document Compilation & Legalization: Assisting with attestation, translation, and forms.",
      "Application Submission: Uploading details through official government portals (e.g., ICP, MOI, Qiwa).",
      "Processing & Follow-up: Monitoring state updates and resolving queries.",
      "Stamping & Delivery: Coordinating passport collection and digital visa distribution."
    ],
    documents: [
      "Valid Passport (minimum 6 months validity)",
      "Recent passport-sized photographs with white backdrop",
      "Attested educational certificates/degrees (if applying for work/residency)",
      "Medical fitness certificate from an accredited center",
      "Police clearance certificate (required for certain countries)",
      "Sponsor's NOC (No Objection Certificate) or contract copy"
    ],
    faqs: [
      {
        question: "How long does a GCC work visa take to process?",
        answer: "Work visa processing times vary by country. In the UAE and Qatar, it typically takes 2–4 weeks. In Saudi Arabia and Kuwait, due to strict attestation requirements, it can take 4–6 weeks."
      },
      {
        question: "What is a Golden Visa and who qualifies?",
        answer: "The Golden Visa is a long-term residency program (typically 5 or 10 years) offered by the UAE, Saudi Arabia, and Bahrain. Qualifying criteria include real estate investment, scientific talent, outstanding student status, or corporate investment."
      },
      {
        question: "Can I sponsor my family members?",
        answer: "Yes, if you meet the minimum salary requirements as an expat worker in the destination country. Usually, a salary of AED 4,000 in UAE or QAR 10,000 in Qatar is required."
      }
    ]
  },
  {
    id: "legal-services",
    title: "Legal Services",
    tagline: "Labor law, contracts, and dispute resolution counseling.",
    description: "Protect your personal and business interests in the Gulf. Access advice on labor laws, contract drafting, and dispute management.",
    overview: "Operating in the GCC requires a solid understanding of local civil, corporate, and labor codes, which differ significantly from Western systems. Our legal consultancy provides expert oversight on personal and commercial affairs, ensuring compliance and safeguarding your rights under local jurisdictions.",
    iconName: "Shield",
    whoItsFor: [
      "Corporate entities operating cross-border inside the GCC",
      "Employees seeking advice on contract disputes and termination benefits",
      "Entrepreneurs drafting partnership or shareholder agreements",
      "Individuals requiring notarization and document legalizations"
    ],
    process: [
      "Consultation: Understanding the legal challenge or requirement.",
      "Case Review & Analysis: Interpreting relevant articles of local labor or civil code.",
      "Drafting & Negotiation: Developing contracts or resolution agreements.",
      "Mediation & Representation: Resolving disputes prior to court litigation.",
      "Compliance Audit: Periodic audit of corporate practices."
    ],
    documents: [
      "Original signed employment or commercial contract",
      "Official Emirates ID / Resident ID cards",
      "Correspondence log (emails, messages, notices relevant to the case)",
      "Company trade license (if commercial dispute)",
      "Power of Attorney (POA) for representation"
    ],
    faqs: [
      {
        question: "Are labor laws similar across all 6 GCC countries?",
        answer: "While they share principles (like sponsorship rules and end-of-service gratuities), specific articles differ. For instance, Saudi Arabia uses the Qiwa portal for contract registration, while the UAE follows MOHRE guidelines."
      },
      {
        question: "How is end-of-service gratuity calculated?",
        answer: "Gratuity is calculated based on your basic salary and length of service. Typically, it is 15 to 21 days of basic pay per year for the first 5 years, and 30 days of basic pay for each year thereafter."
      }
    ]
  },
  {
    id: "business-solutions",
    title: "Business Solutions",
    tagline: "Company formation, licensing, and local PRO services.",
    description: "Launch your business in the world's most dynamic hubs. Free zone vs mainland setups, local sponsorship, and trade licensing.",
    overview: "The GCC is a hotbed of global enterprise, but setting up a company requires navigating free zone regulations, mainland licenses, and local partner mandates. We offer end-to-end setup solutions, trade licensing, tax registration, and professional PRO services to make your business launch effortless.",
    iconName: "Briefcase",
    whoItsFor: [
      "International startups expanding into Gulf markets",
      "Individual freelancers setting up independent licenses",
      "Established enterprises establishing regional branches in Dubai, Riyadh, or Doha",
      "Businesses seeking ongoing corporate PRO services for employee visas"
    ],
    process: [
      "Structure Advisory: Selecting between Mainland, Free Zone, or Offshore settings.",
      "Name & Activity Approval: Registering the corporate name and defining commercial activities.",
      "Corporate Drafting: Creating Memorandum of Association (MOA) and securing local agents if needed.",
      "License Issuance: Obtaining the trade license from the Department of Economy/Commerce.",
      "Bank Account & Tax Setup: Assisting with corporate banking introductions and VAT registration."
    ],
    documents: [
      "Proposed company names (3 options)",
      "Passport copies of all shareholders and directors",
      "Proof of address for shareholders (utility bills)",
      "Resume/CV of directors",
      "Parent company documents (if establishing a branch office)"
    ],
    faqs: [
      {
        question: "What is the difference between Mainland and Free Zone companies?",
        answer: "Mainland companies can trade anywhere inside the local country and internationally, but may require a local agent or specific local shareholding structures. Free Zone companies offer 100% foreign ownership and tax exemptions, but can only trade within the zone or internationally, not directly in the mainland without an agent."
      },
      {
        question: "What are PRO services?",
        answer: "Public Relations Officer (PRO) services involve managing government-related paperwork, visa processing, license renewals, and compliance requirements for companies and their staff."
      }
    ]
  },
  {
    id: "education-services",
    title: "Education Services",
    tagline: "School admissions, university placement, and equivalency.",
    description: "Access top schools and universities in the GCC. Document equivalency, curriculum advisory, and admissions support.",
    overview: "With expat families forming a massive share of the GCC population, finding the right school or university is critical. We provide curriculum advisory (IB, British, American, CBSE) and handle certificate equivalency processing with Ministries of Education (MOE) across the Gulf.",
    iconName: "GraduationCap",
    whoItsFor: [
      "Expat families relocating with school-age children",
      "Students applying to premier Gulf branch universities (e.g., NYU Abu Dhabi, Texas A&M Qatar)",
      "Professionals needing to equate foreign degrees with local ministries"
    ],
    process: [
      "Needs Mapping: Evaluating student performance, curriculum preferences, and budget.",
      "Institution Shortlisting: Recommending matching schools or colleges.",
      "Attestation & Equivalency: Routing certificates through global and regional Ministries.",
      "Admissions Management: Coordinating entrance tests, interviews, and portfolio reviews.",
      "Enrollment: Confirming seat allocations and visa sponsorship."
    ],
    documents: [
      "Student passport and birth certificate",
      "Report cards/transcripts for the last 2-3 academic years",
      "Transfer Certificate (TC) from the previous school (attested)",
      "Vaccination card and medical records",
      "Parent's sponsor ID/residency visa"
    ],
    faqs: [
      {
        question: "What is certificate equivalency?",
        answer: "It is an official verification process by the Ministry of Education confirming that your foreign high school diploma or university degree is equal to local national standards. This is required for government jobs and university admissions."
      },
      {
        question: "How do tuition fees compare across the GCC?",
        answer: "Dubai and Doha generally have the highest international school fees (ranging from $8,000 to $30,000/yr). Saudi Arabia, Kuwait, Bahrain, and Oman offer more affordable private schooling options ($3,000 to $15,000/yr)."
      }
    ]
  },
  {
    id: "jobs-services",
    title: "Jobs Services",
    tagline: "CV localization, employer matching, and sponsorship support.",
    description: "Secure your dream job in the Gulf. Resume formatting for ATS, interview coaching, and sponsorship coordination.",
    overview: "The GCC job market is highly competitive and operates on local recruiting dynamics. We help candidates format their resumes for Gulf ATS systems, optimize LinkedIn profiles, and navigate local work sponsorship regulations to ensure a smooth employment transition.",
    iconName: "UserCheck",
    whoItsFor: [
      "Job seekers outside the GCC looking to relocate",
      "Local expat professionals seeking career transitions inside the Gulf",
      "New graduates seeking internships and entry-level placements"
    ],
    process: [
      "Profile Audit: Reviewing resume, portfolio, and career goals.",
      "Gulf ATS Formatting: Optimizing CV and cover letter for regional keywords.",
      "Networking & Strategy: Guiding on hidden job markets and local job portals.",
      "Interview Coaching: Simulating typical Gulf interview scenarios.",
      "Offer & Contract Review: Ensuring salary details align with cost of living."
    ],
    documents: [
      "Current resume or curriculum vitae (editable format)",
      "LinkedIn profile link",
      "Reference letters from past employers",
      "Portfolio of works (for creative/tech roles)"
    ],
    faqs: [
      {
        question: "Do I need a job offer to get a work visa?",
        answer: "Yes, in GCC countries, standard work visas require a local corporate sponsor who files the application on your behalf. Freelancer licenses and Job Seeker visas are exceptions."
      },
      {
        question: "What is ATS and why does it matter?",
        answer: "Applicant Tracking Systems (ATS) are software tools used by HR departments to filter resumes based on keywords. We format your CV to ensure it ranks high on Gulf-specific databases."
      }
    ]
  }
];
