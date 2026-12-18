import { ARTICLES, Article } from './articles';

export interface RegistryGuide {
  slug: string;
  fullPath: string;
  categoryId: string;
  titleEn: string;
  titleUr: string;
  lastVerified: string;
  directAnswerEn?: string;
  directAnswerUr?: string;
  isStandalone?: boolean;
}

/**
 * Standalone custom App Router guides (app/<category>/<slug>/page.tsx)
 * that are not stored inside ARTICLES in lib/data/articles.ts.
 */
export const STANDALONE_GUIDES: RegistryGuide[] = [
  {
    "slug": "winter-vacations-pakistan",
    "fullPath": "/education/winter-vacations-pakistan",
    "categoryId": "education",
    "titleEn": "Winter Vacations 2026–27 in Pakistan: Punjab, Sindh, KP & Islamabad Schedule",
    "titleUr": "موسم سرما کی تعطیلات 2026-27 شیڈول",
    "lastVerified": "December 2026",
    "isStandalone": true
  },
  {
    "slug": "matric-inter-exam-schedule",
    "fullPath": "/education/matric-inter-exam-schedule",
    "categoryId": "education",
    "titleEn": "Matric & Inter Annual Exams 2027 Admission Schedule & Date Sheet Guide",
    "titleUr": "میٹرک و انٹر سالانہ امتحانات 2027 شیڈول",
    "lastVerified": "December 2026",
    "isStandalone": true
  },
  {
    "slug": "bisp-8171-fake-sms-scam-alert",
    "fullPath": "/welfare/bisp-8171-fake-sms-scam-alert",
    "categoryId": "welfare",
    "titleEn": "BISP 8171 Fake SMS & Scam Alert: How to Verify Real Messages",
    "titleUr": "بی آئی ایس پی 8171 جعلی میسجز سے بچاؤ گائیڈ",
    "lastVerified": "December 2026",
    "isStandalone": true
  },
  {
    "slug": "pta-sim-check-how-many-sims-on-cnic-2026",
    "fullPath": "/nadra/pta-sim-check-how-many-sims-on-cnic-2026",
    "categoryId": "nadra",
    "titleEn": "PTA SIM Check 2026: How Many SIMs on My CNIC (668 & cnic.sims.pk)",
    "titleUr": "PTA SIM Check 2026: How Many SIMs on My CNIC (668 & cnic.sims.pk)",
    "lastVerified": "December 2026",
    "isStandalone": true
  },
  {
    "slug": "senior-citizen-card-pakistan-explained-2026",
    "fullPath": "/nadra/senior-citizen-card-pakistan-explained-2026",
    "categoryId": "nadra",
    "titleEn": "Senior Citizen Card in Pakistan Explained (2026): NADRA CNIC Status vs Islamabad Bill vs Ehsaas",
    "titleUr": "Senior Citizen Card in Pakistan Explained (2026): NADRA CNIC Status vs Islamabad Bill vs Ehsaas",
    "lastVerified": "December 2026",
    "isStandalone": true
  },
  {
    "slug": "voter-registration-check-cnic-ecp-2026",
    "fullPath": "/nadra/voter-registration-check-cnic-ecp-2026",
    "categoryId": "nadra",
    "titleEn": "Voter List Check Online 2026: Free 8300 SMS & ECP Status",
    "titleUr": "Voter List Check Online 2026: Free 8300 SMS & ECP Status",
    "lastVerified": "December 2026",
    "isStandalone": true
  },
  {
    "slug": "urgent-passport-fee-and-time-in-pakistan-2026",
    "fullPath": "/passport/urgent-passport-fee-and-time-in-pakistan-2026",
    "categoryId": "passport",
    "titleEn": "Urgent e-Passport Fee & Time Pakistan 2026 (DGIP)",
    "titleUr": "Urgent e-Passport Fee & Time Pakistan 2026 (DGIP)",
    "lastVerified": "December 2026",
    "isStandalone": true
  },
  {
    "slug": "bbise-quetta-result",
    "fullPath": "/education/bbise-quetta-result",
    "categoryId": "education",
    "titleEn": "bbise-quetta-result",
    "titleUr": "bbise-quetta-result",
    "lastVerified": "December 2026",
    "isStandalone": true
  },
  {
    "slug": "bise-abbottabad-result",
    "fullPath": "/education/bise-abbottabad-result",
    "categoryId": "education",
    "titleEn": "bise-abbottabad-result",
    "titleUr": "bise-abbottabad-result",
    "lastVerified": "December 2026",
    "isStandalone": true
  },
  {
    "slug": "bise-dikhan-result",
    "fullPath": "/education/bise-dikhan-result",
    "categoryId": "education",
    "titleEn": "bise-dikhan-result",
    "titleUr": "bise-dikhan-result",
    "lastVerified": "December 2026",
    "isStandalone": true
  },
  {
    "slug": "bise-faisalabad-result",
    "fullPath": "/education/bise-faisalabad-result",
    "categoryId": "education",
    "titleEn": "bise-faisalabad-result",
    "titleUr": "bise-faisalabad-result",
    "lastVerified": "December 2026",
    "isStandalone": true
  },
  {
    "slug": "bise-hyderabad-result",
    "fullPath": "/education/bise-hyderabad-result",
    "categoryId": "education",
    "titleEn": "bise-hyderabad-result",
    "titleUr": "bise-hyderabad-result",
    "lastVerified": "December 2026",
    "isStandalone": true
  },
  {
    "slug": "bise-lahore-result",
    "fullPath": "/education/bise-lahore-result",
    "categoryId": "education",
    "titleEn": "bise-lahore-result",
    "titleUr": "bise-lahore-result",
    "lastVerified": "December 2026",
    "isStandalone": true
  },
  {
    "slug": "bise-multan-result",
    "fullPath": "/education/bise-multan-result",
    "categoryId": "education",
    "titleEn": "bise-multan-result",
    "titleUr": "bise-multan-result",
    "lastVerified": "December 2026",
    "isStandalone": true
  },
  {
    "slug": "bise-peshawar-result",
    "fullPath": "/education/bise-peshawar-result",
    "categoryId": "education",
    "titleEn": "bise-peshawar-result",
    "titleUr": "bise-peshawar-result",
    "lastVerified": "December 2026",
    "isStandalone": true
  },
  {
    "slug": "bise-rawalpindi-result",
    "fullPath": "/education/bise-rawalpindi-result",
    "categoryId": "education",
    "titleEn": "bise-rawalpindi-result",
    "titleUr": "bise-rawalpindi-result",
    "lastVerified": "December 2026",
    "isStandalone": true
  },
  {
    "slug": "bise-result-check",
    "fullPath": "/education/bise-result-check",
    "categoryId": "education",
    "titleEn": "BISE Result Check Online (9th, 10th, 11th & 12th) — All Pakistan Boards",
    "titleUr": "BISE Result Check Online (9th, 10th, 11th & 12th) — All Pakistan Boards",
    "lastVerified": "December 2026",
    "isStandalone": true
  },
  {
    "slug": "bise-sahiwal-result",
    "fullPath": "/education/bise-sahiwal-result",
    "categoryId": "education",
    "titleEn": "bise-sahiwal-result",
    "titleUr": "bise-sahiwal-result",
    "lastVerified": "December 2026",
    "isStandalone": true
  },
  {
    "slug": "bise-sargodha-result",
    "fullPath": "/education/bise-sargodha-result",
    "categoryId": "education",
    "titleEn": "bise-sargodha-result",
    "titleUr": "bise-sargodha-result",
    "lastVerified": "December 2026",
    "isStandalone": true
  },
  {
    "slug": "fbise-federal-board-result",
    "fullPath": "/education/fbise-federal-board-result",
    "categoryId": "education",
    "titleEn": "fbise-federal-board-result",
    "titleUr": "fbise-federal-board-result",
    "lastVerified": "December 2026",
    "isStandalone": true
  },
  {
    "slug": "hec-degree-attestation-new-blockchain-system-2026",
    "fullPath": "/education/hec-degree-attestation-new-blockchain-system-2026",
    "categoryId": "education",
    "titleEn": "HEC Degree Attestation 2026: New Blockchain e-Attestation System Guide",
    "titleUr": "HEC Degree Attestation 2026: New Blockchain e-Attestation System Guide",
    "lastVerified": "December 2026",
    "isStandalone": true
  },
  {
    "slug": "ibcc-matric-intermediate-attestation-guide-2026",
    "fullPath": "/education/ibcc-matric-intermediate-attestation-guide-2026",
    "categoryId": "education",
    "titleEn": "IBCC Matric & Intermediate Attestation Guide 2026: SSC, HSSC & O/A-Levels",
    "titleUr": "IBCC Matric & Intermediate Attestation Guide 2026: SSC, HSSC & O/A-Levels",
    "lastVerified": "December 2026",
    "isStandalone": true
  },
  {
    "slug": "pm-laptop-scheme-2026-eligibility-status-check",
    "fullPath": "/education/pm-laptop-scheme-2026-eligibility-status-check",
    "categoryId": "education",
    "titleEn": "PM Laptop Scheme 2026: Eligibility, Quota Merit & Status Check (laptop.pmyp.gov.pk)",
    "titleUr": "PM Laptop Scheme 2026: Eligibility, Quota Merit & Status Check (laptop.pmyp.gov.pk)",
    "lastVerified": "December 2026",
    "isStandalone": true
  },
  {
    "slug": "fbr-jobs-syllabus-past-papers-test-prep-2026",
    "fullPath": "/jobs/fbr-jobs-syllabus-past-papers-test-prep-2026",
    "categoryId": "jobs",
    "titleEn": "FBR Jobs Syllabus, Sepoy Criteria & Past Papers Guide 2026",
    "titleUr": "FBR Jobs Syllabus, Sepoy Criteria & Past Papers Guide 2026",
    "lastVerified": "December 2026",
    "isStandalone": true
  },
  {
    "slug": "verified-govt-jobs-sources-avoid-scams-2026",
    "fullPath": "/jobs/verified-govt-jobs-sources-avoid-scams-2026",
    "categoryId": "jobs",
    "titleEn": "Verified Govt Jobs Sources in Pakistan 2026 – Official Portals & Avoid Scams",
    "titleUr": "Verified Govt Jobs Sources in Pakistan 2026 – Official Portals & Avoid Scams",
    "lastVerified": "December 2026",
    "isStandalone": true
  },
  {
    "slug": "ehsaas-rashan-riayat-program-8123-2026",
    "fullPath": "/welfare/ehsaas-rashan-riayat-program-8123-2026",
    "categoryId": "welfare",
    "titleEn": "Ehsaas Rashan Riayat 8123 Guide 2026: Grocery Subsidy, Eligibility & Scam Warnings",
    "titleUr": "Ehsaas Rashan Riayat 8123 Guide 2026: Grocery Subsidy, Eligibility & Scam Warnings",
    "lastVerified": "December 2026",
    "isStandalone": true
  },
  {
    "slug": "pessi-sessi-vs-eobi-difference-registration-2026",
    "fullPath": "/welfare/pessi-sessi-vs-eobi-difference-registration-2026",
    "categoryId": "welfare",
    "titleEn": "PESSI & SESSI vs EOBI Difference 2026: Coverage, Rates & Registration Guide",
    "titleUr": "PESSI & SESSI vs EOBI Difference 2026: Coverage, Rates & Registration Guide",
    "lastVerified": "December 2026",
    "isStandalone": true
  },
  {
    "slug": "arms-license-renewal-punjab-online-2026",
    "fullPath": "/traffic/arms-license-renewal-punjab-online-2026",
    "categoryId": "traffic",
    "titleEn": "Arms License Renewal Punjab Online (2026): PALS NADRA & e-Khidmat Markaz",
    "titleUr": "Arms License Renewal Punjab Online (2026): PALS NADRA & e-Khidmat Markaz",
    "lastVerified": "December 2026",
    "isStandalone": true
  },
  {
    "slug": "driving-license-status-check-online-2026",
    "fullPath": "/traffic/driving-license-status-check-online-2026",
    "categoryId": "traffic",
    "titleEn": "Driving License Status Check Online 2026: Track DLIMS Punjab, Sindh, KP & Islamabad",
    "titleUr": "Driving License Status Check Online 2026: Track DLIMS Punjab, Sindh, KP & Islamabad",
    "lastVerified": "December 2026",
    "isStandalone": true
  },
  {
    "slug": "international-driving-permit-pakistan-2026",
    "fullPath": "/traffic/international-driving-permit-pakistan-2026",
    "categoryId": "traffic",
    "titleEn": "International Driving Permit Pakistan (2026): Apply Online, Requirements & Fees",
    "titleUr": "International Driving Permit Pakistan (2026): Apply Online, Requirements & Fees",
    "lastVerified": "December 2026",
    "isStandalone": true
  },
  {
    "slug": "islamabad-vehicle-verification-2026",
    "fullPath": "/traffic/islamabad-vehicle-verification-2026",
    "categoryId": "traffic",
    "titleEn": "Islamabad Vehicle Verification Online 2026 – ICT Excise Car & Bike Registration Check",
    "titleUr": "Islamabad Vehicle Verification Online 2026 – ICT Excise Car & Bike Registration Check",
    "lastVerified": "December 2026",
    "isStandalone": true
  },
  {
    "slug": "mtmis-token-tax-check-online-punjab-karachi-islamabad-2026",
    "fullPath": "/traffic/mtmis-token-tax-check-online-punjab-karachi-islamabad-2026",
    "categoryId": "traffic",
    "titleEn": "MTMIS Token Tax Check Online 2026: Punjab, Karachi & Islamabad Guide",
    "titleUr": "MTMIS Token Tax Check Online 2026: Punjab, Karachi & Islamabad Guide",
    "lastVerified": "December 2026",
    "isStandalone": true
  },
  {
    "slug": "punjab-excise-vehicle-verification-2026",
    "fullPath": "/traffic/punjab-excise-vehicle-verification-2026",
    "categoryId": "traffic",
    "titleEn": "Punjab Excise Vehicle Verification Online 2026 – MTMIS Car & Bike Registration Check",
    "titleUr": "Punjab Excise Vehicle Verification Online 2026 – MTMIS Car & Bike Registration Check",
    "lastVerified": "December 2026",
    "isStandalone": true
  },
  {
    "slug": "sindh-excise-vehicle-verification-2026",
    "fullPath": "/traffic/sindh-excise-vehicle-verification-2026",
    "categoryId": "traffic",
    "titleEn": "Sindh Excise Vehicle Verification Online 2026 – Karachi & Sindh Registration Check",
    "titleUr": "Sindh Excise Vehicle Verification Online 2026 – Karachi & Sindh Registration Check",
    "lastVerified": "December 2026",
    "isStandalone": true
  },
  {
    "slug": "vehicle-ownership-transfer-online-punjab-2026",
    "fullPath": "/traffic/vehicle-ownership-transfer-online-punjab-2026",
    "categoryId": "traffic",
    "titleEn": "Vehicle Ownership Transfer Online Punjab 2026: Biometric Pak ID & ePay Guide",
    "titleUr": "Vehicle Ownership Transfer Online Punjab 2026: Biometric Pak ID & ePay Guide",
    "lastVerified": "December 2026",
    "isStandalone": true
  },
  {
    "slug": "foreign-remittance-tax-pakistan-overseas-2026",
    "fullPath": "/tax/foreign-remittance-tax-pakistan-overseas-2026",
    "categoryId": "tax",
    "titleEn": "Foreign Remittance Tax in Pakistan 2026: Section 111(4), Rs. 5M Limit & FBR Rules",
    "titleUr": "Foreign Remittance Tax in Pakistan 2026: Section 111(4), Rs. 5M Limit & FBR Rules",
    "lastVerified": "December 2026",
    "isStandalone": true
  },
  {
    "slug": "overseas-pakistanis-voting-rights-current-status-2026",
    "fullPath": "/overseas/overseas-pakistanis-voting-rights-current-status-2026",
    "categoryId": "overseas",
    "titleEn": "Overseas Pakistanis Voting Rights Current Status 2026: Online & Postal Vote Reality",
    "titleUr": "Overseas Pakistanis Voting Rights Current Status 2026: Online & Postal Vote Reality",
    "lastVerified": "December 2026",
    "isStandalone": true
  },
  {
    "slug": "government-employee-housing-schemes-pakistan-2026",
    "fullPath": "/property/government-employee-housing-schemes-pakistan-2026",
    "categoryId": "property",
    "titleEn": "Government Employee Housing Schemes in Pakistan (2026): PGSHF, PWWB & Federal Comparison",
    "titleUr": "Government Employee Housing Schemes in Pakistan (2026): PGSHF, PWWB & Federal Comparison",
    "lastVerified": "December 2026",
    "isStandalone": true
  },
  {
    "slug": "property-tax-online-check-pay-2026",
    "fullPath": "/property/property-tax-online-check-pay-2026",
    "categoryId": "property",
    "titleEn": "Property Tax Online Check & Payment in Pakistan 2026: Punjab, Sindh & KP Portals",
    "titleUr": "Property Tax Online Check & Payment in Pakistan 2026: Punjab, Sindh & KP Portals",
    "lastVerified": "December 2026",
    "isStandalone": true
  },
  {
    "slug": "sehat-card-hospital-list-lahore-2026",
    "fullPath": "/health/sehat-card-hospital-list-lahore-2026",
    "categoryId": "health",
    "titleEn": "Sehat Card Hospital List Lahore 2026: Panel Hospitals",
    "titleUr": "Sehat Card Hospital List Lahore 2026: Panel Hospitals",
    "lastVerified": "December 2026",
    "isStandalone": true
  },
  {
    "slug": "anti-encroachment-complaint-tribunal-pakistan-2026",
    "fullPath": "/legal/anti-encroachment-complaint-tribunal-pakistan-2026",
    "categoryId": "legal",
    "titleEn": "Anti-Encroachment Complaints & Tribunals in Pakistan 2026: Provincial Laws, Filing Process & False Accusations",
    "titleUr": "Anti-Encroachment Complaints & Tribunals in Pakistan 2026: Provincial Laws, Filing Process & False Accusations",
    "lastVerified": "December 2026",
    "isStandalone": true
  },
  {
    "slug": "consumer-court-complaint-how-to-file-pakistan-2026",
    "fullPath": "/legal/consumer-court-complaint-how-to-file-pakistan-2026",
    "categoryId": "legal",
    "titleEn": "How to File Consumer Court Complaint in Pakistan (2026): Legal Notice & DCPA",
    "titleUr": "How to File Consumer Court Complaint in Pakistan (2026): Legal Notice & DCPA",
    "lastVerified": "December 2026",
    "isStandalone": true
  },
  {
    "slug": "cybercrime-complaint-nccia-guide-2026",
    "fullPath": "/legal/cybercrime-complaint-nccia-guide-2026",
    "categoryId": "legal",
    "titleEn": "How to File Cybercrime Complaint in Pakistan (2026): NCCIA Portal & 1799 Helpline",
    "titleUr": "How to File Cybercrime Complaint in Pakistan (2026): NCCIA Portal & 1799 Helpline",
    "lastVerified": "December 2026",
    "isStandalone": true
  },
  {
    "slug": "how-to-get-fir-copy-online-pakistan-2026",
    "fullPath": "/legal/how-to-get-fir-copy-online-pakistan-2026",
    "categoryId": "legal",
    "titleEn": "How to Get FIR Copy Online in Pakistan 2026: Certified Copy & PKM Guide",
    "titleUr": "How to Get FIR Copy Online in Pakistan 2026: Certified Copy & PKM Guide",
    "lastVerified": "December 2026",
    "isStandalone": true
  },
  {
    "slug": "pakistan-court-case-status-check-online-2026",
    "fullPath": "/legal/pakistan-court-case-status-check-online-2026",
    "categoryId": "legal",
    "titleEn": "Pakistan Court Case Status Check Online 2026: Official Portals Directory",
    "titleUr": "Pakistan Court Case Status Check Online 2026: Official Portals Directory",
    "lastVerified": "December 2026",
    "isStandalone": true
  },
  {
    "slug": "right-to-information-act-pakistan-how-to-file-2026",
    "fullPath": "/legal/right-to-information-act-pakistan-how-to-file-2026",
    "categoryId": "legal",
    "titleEn": "Right to Information (RTI) Act Pakistan 2026: How to File & Appeal Guide",
    "titleUr": "Right to Information (RTI) Act Pakistan 2026: How to File & Appeal Guide",
    "lastVerified": "December 2026",
    "isStandalone": true
  },
  {
    "slug": "suthra-punjab-anti-littering-squad-fines-explained-2026",
    "fullPath": "/legal/suthra-punjab-anti-littering-squad-fines-explained-2026",
    "categoryId": "legal",
    "titleEn": "Suthra Punjab Anti-Littering Squad Fines Explained (2026): Rules, E-Challan Grace Period & City Rates",
    "titleUr": "Suthra Punjab Anti-Littering Squad Fines Explained (2026): Rules, E-Challan Grace Period & City Rates",
    "lastVerified": "December 2026",
    "isStandalone": true
  },
  {
    "slug": "tenant-police-verification-online-2026",
    "fullPath": "/legal/tenant-police-verification-online-2026",
    "categoryId": "legal",
    "titleEn": "Tenant Police Verification Online Pakistan 2026: Landlord Registration & PKM Guide",
    "titleUr": "Tenant Police Verification Online Pakistan 2026: Landlord Registration & PKM Guide",
    "lastVerified": "December 2026",
    "isStandalone": true
  },
  {
    "slug": "women-protection-domestic-violence-helplines-pakistan-2026",
    "fullPath": "/legal/women-protection-domestic-violence-helplines-pakistan-2026",
    "categoryId": "legal",
    "titleEn": "Women",
    "titleUr": "Women",
    "lastVerified": "December 2026",
    "isStandalone": true
  },
  {
    "slug": "manage",
    "fullPath": "/alerts/manage",
    "categoryId": "alerts",
    "titleEn": "Manage Emergency & Civic Alerts",
    "titleUr": "Manage Emergency & Civic Alerts",
    "lastVerified": "December 2026",
    "isStandalone": true
  },
  {
    "slug": "subscribe",
    "fullPath": "/alerts/subscribe",
    "categoryId": "alerts",
    "titleEn": "Official WhatsApp & SMS Alert Subscription 2026",
    "titleUr": "Official WhatsApp & SMS Alert Subscription 2026",
    "lastVerified": "December 2026",
    "isStandalone": true
  },
  {
    "slug": "currency-exchange-rate-pakistan-open-market-interbank-2026",
    "fullPath": "/finance/currency-exchange-rate-pakistan-open-market-interbank-2026",
    "categoryId": "finance",
    "titleEn": "Currency Exchange Rate Converter Pakistan 2026 – Live Interbank & Open Market Rates",
    "titleUr": "Currency Exchange Rate Converter Pakistan 2026 – Live Interbank & Open Market Rates",
    "lastVerified": "December 2026",
    "isStandalone": true
  },
  {
    "slug": "roshan-digital-account-2026-eligibility-apply",
    "fullPath": "/finance/roshan-digital-account-2026-eligibility-apply",
    "categoryId": "finance",
    "titleEn": "Roshan Digital Account (RDA) 2026: SBP Rules, Eligibility & Apply",
    "titleUr": "Roshan Digital Account (RDA) 2026: SBP Rules, Eligibility & Apply",
    "lastVerified": "December 2026",
    "isStandalone": true
  },
  {
    "slug": "cm-punjab-kissan-card-registration-eligibility-2026",
    "fullPath": "/agriculture/cm-punjab-kissan-card-registration-eligibility-2026",
    "categoryId": "agriculture",
    "titleEn": "CM Punjab Kissan Card 2026: Registration, Eligibility, 8070 SMS & BOP Guide",
    "titleUr": "CM Punjab Kissan Card 2026: Registration, Eligibility, 8070 SMS & BOP Guide",
    "lastVerified": "December 2026",
    "isStandalone": true
  }
];

function buildDeduplicatedRegistry(): RegistryGuide[] {
  const seen: Record<string, boolean> = {};
  const list: RegistryGuide[] = [];

  const articleValues: Article[] = Object.values(ARTICLES);
  for (let i = 0; i < articleValues.length; i++) {
    const art = articleValues[i];
    if (!art || !art.fullPath || seen[art.fullPath]) continue;
    seen[art.fullPath] = true;
    list.push({
      slug: art.slug,
      fullPath: art.fullPath,
      categoryId: art.categoryId,
      titleEn: art.titleEn,
      titleUr: art.titleUr,
      lastVerified: art.lastVerified,
      directAnswerEn: art.directAnswerEn,
      directAnswerUr: art.directAnswerUr,
      isStandalone: false,
    });
  }

  for (let i = 0; i < STANDALONE_GUIDES.length; i++) {
    const guide = STANDALONE_GUIDES[i];
    if (!guide || !guide.fullPath || seen[guide.fullPath]) continue;
    seen[guide.fullPath] = true;
    list.push(guide);
  }

  return list;
}

export const ALL_LIVE_GUIDES: RegistryGuide[] = buildDeduplicatedRegistry();

export const TOTAL_LIVE_GUIDES: number = ALL_LIVE_GUIDES.length;

export function getGuidesByCategory(categoryId: string): RegistryGuide[] {
  return ALL_LIVE_GUIDES.filter((g) => g.categoryId === categoryId);
}

export function getCategoryGuideCount(categoryId: string): number {
  let count = 0;
  for (let i = 0; i < ALL_LIVE_GUIDES.length; i++) {
    if (ALL_LIVE_GUIDES[i].categoryId === categoryId) count++;
  }
  return count;
}
