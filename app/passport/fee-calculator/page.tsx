import React from 'react';
import type { Metadata } from 'next';
import dynamic from 'next/dynamic';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { SchemaInjector } from '@/components/SchemaInjector';

const PassportFeeCalculator = dynamic(
  () => import('@/components/PassportFeeCalculator').then((mod) => mod.PassportFeeCalculator),
  { ssr: false }
);
import { VerifiedBadge } from '@/components/VerifiedBadge';
import { InteractiveToolBadge } from '@/components/InteractiveToolBadge';
import { DirectAnswerBox } from '@/components/DirectAnswerBox';
import { GeoTrustBadge } from '@/components/GeoTrustBadge';
import { FAQAccordion } from '@/components/FAQAccordion';
import { Plane, ShieldCheck, Clock, FileText, ArrowRight, HelpCircle, CheckCircle2, AlertCircle } from 'lucide-react';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Pakistan e-Passport Fee Calculator 2026 (DGIP Rates)',
  description: 'Calculate official Pakistan e-Passport fees (36 & 72 pages, 5 & 10 years, Normal & Urgent). MRP discontinued Oct 2026. Verified DGIP rates.',
  alternates: {
    canonical: 'https://www.pakistaninfohub.com/passport/fee-calculator',
  },
  openGraph: {
    title: 'Pakistan e-Passport Fee Calculator 2026 (DGIP Rates)',
    description: 'Calculate official Pakistan e-Passport fees (36 & 72 pages, 5 & 10 years, Normal & Urgent). MRP discontinued Oct 2026.',
    images: [{ url: 'https://www.pakistaninfohub.com/og-default.jpg', width: 1200, height: 630 }],
    url: 'https://www.pakistaninfohub.com/passport/fee-calculator',
  },
};

export default function PassportFeeCalculatorPage() {
  const breadcrumbs = [
    { nameEn: 'Passport & Travel', nameUr: 'پاسپورٹ اور ٹریول', url: '/passport' },
    { nameEn: 'Passport Fee Calculator', nameUr: 'پاسپورٹ فیس کیلکولیٹر' },
  ];

  const author = {
    name: 'Editorial Team',
    role: 'Passport & Immigration Desk',
  };

  const officialSource = {
    name: 'Directorate General of Immigration & Passports (DGIP)',
    url: 'https://dgip.gov.pk/passport/ordinary-passport.php',
  };

  const faqs = [
    {
      questionEn: 'How much is the 36-page 5-year e-Passport fee in Pakistan?',
      questionUr: 'پاکستان میں 36 صفحات کے 5 سالہ ای پاسپورٹ کی فیس کتنی ہے؟',
      answerEn: 'According to the official DGIP Ordinary e-Passport schedule (verified December 2026), a 36-page 5-year e-Passport costs PKR 9,000 for Normal (14 working days) and PKR 15,000 for Urgent (5 working days).',
      answerUr: 'ڈی جی آئی پی کے سرکاری شیڈول (دسمبر 2026) کے مطابق 36 صفحات 5 سالہ ای پاسپورٹ کی نارمل فیس 9,000 روپے (14 ورکنگ ڈیز) اور ارجنٹ فیس 15,000 روپے (5 ورکنگ ڈیز) ہے۔',
    },
    {
      questionEn: 'Can I still apply for the old Rs. 4,500 Machine-Readable Passport (MRP)?',
      questionUr: 'کیا اب بھی 4,500 روپے والا پرانا ایم آر پی پاسپورٹ بنوایا جا سکتا ہے؟',
      answerEn: 'No. DGIP discontinued new MRP applications in October 2026 (cutoff October 23, 2026; initial reports cited October 15). All new and renewal applications are now e-Passport only. If you already hold a valid MRP or applied before the cutoff, your passport remains valid until expiry.',
      answerUr: 'نہیں۔ ڈی جی آئی پی نے اکتوبر 2026 (حتمی تاریخ 23 اکتوبر 2026) سے نئے ایم آر پی پاسپورٹ بند کر دیے ہیں۔ اب تمام نئی درخواستیں صرف ای پاسپورٹ پر ہوتی ہیں۔ پرانا کارآمد ایم آر پی میعاد ختم ہونے تک چلتا رہے گا۔',
    },
    {
      questionEn: 'Can children under 18 apply for a 10-year validity e-Passport?',
      questionUr: 'کیا 18 سال سے کم عمر بچوں کا 10 سالہ ای پاسپورٹ بن سکتا ہے؟',
      answerEn: 'No. Under DGIP regulations, minors under 18 are strictly issued 5-year validity passports only (PKR 9,000 Normal or PKR 15,000 Urgent for 36 pages) due to rapid facial changes.',
      answerUr: 'نہیں، حکومتی قواعد کے تحت 18 سال سے کم عمر بچوں کو صرف 5 سالہ پاسپورٹ (9,000 نارمل یا 15,000 ارجنٹ) جاری کیا جاتا ہے۔',
    },
    {
      questionEn: 'What are the 72-page and 10-year e-Passport fees?',
      questionUr: '72 صفحات اور 10 سالہ ای پاسپورٹ کی سرکاری فیس کتنی ہے؟',
      answerEn: 'On DGIP’s official schedule (December 2026), a 36-page 10-year e-Passport is PKR 13,500 (Normal) / PKR 22,500 (Urgent). A 72-page 5-year e-Passport is PKR 16,500 (Normal) / PKR 27,000 (Urgent), and 72-page 10-year is PKR 24,750 (Normal) / PKR 40,500 (Urgent).',
      answerUr: 'سرکاری شیڈول کے مطابق 36 صفحات 10 سالہ ای پاسپورٹ 13,500 (نارمل) / 22,500 (ارجنٹ)، 72 صفحات 5 سالہ 16,500 / 27,000 روپے اور 72 صفحات 10 سالہ 24,750 / 40,500 روپے ہے۔',
    },
    {
      questionEn: 'How can I pay my e-Passport fee online using 1Bill PSID?',
      questionUr: 'ای پاسپورٹ فیس آن لائن PSID سے کیسے ادا کریں؟',
      answerEn: 'Generate a 17-digit PSID via the official "Passport Fee Asaan" app or fee.dgip.gov.pk. Pay via Easypaisa, JazzCash, or any 1Link bank app under 1Bill (a Rs. 10–30 bank fee may apply), or pay at an NBP counter. Never pay agents.',
      answerUr: 'پاسپورٹ فیس آسان ایپ یا fee.dgip.gov.pk سے 17 ہندسوں کا PSID چالان بنائیں اور جاز کیش، ایزی پیسہ یا بینک ایپ سے 1Bill کے ذریعے ادا کریں۔ کسی ایجنٹ کو نقد رقم نہ دیں۔',
    },
  ];

  // WebApplication JSON-LD Schema
  const webAppSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: 'Pakistan e-Passport Fee Calculator 2026',
    url: 'https://www.pakistaninfohub.com/passport/fee-calculator',
    description: 'Official fee calculator for Pakistani chip-embedded e-Passports (36 & 72 pages, 5 & 10 years, Normal & Urgent) per DGIP schedule.',
    applicationCategory: 'CivicUtilityApplication',
    operatingSystem: 'All',
    offers: {
      '@type': 'AggregateOffer',
      priceCurrency: 'PKR',
      lowPrice: '9000',
      highPrice: '40500',
      offerCount: '8',
    },
    provider: {
      '@type': 'Organization',
      name: 'Pakistan Info Hub',
      url: 'https://www.pakistaninfohub.com',
    },
  };

  return (
    <div className="space-y-8 md:space-y-12 animate-fadeIn max-w-5xl mx-auto">
      {/* Schema Injection */}
      <SchemaInjector breadcrumbs={breadcrumbs} faqs={faqs} customSchema={webAppSchema} />

      {/* Breadcrumbs */}
      <Breadcrumbs items={breadcrumbs} />

      {/* Header */}
      <header className="rounded-3xl doc-card border-2 border-doc-brass/40 p-6 sm:p-8 md:p-10 space-y-4 relative overflow-hidden bg-doc-ink text-white shadow-2xl">
        <div className="flex flex-wrap items-center gap-2">
          <InteractiveToolBadge labelEn="INTERACTIVE PASSPORT CALCULATOR" labelUr="آن لائن فیس کیلکولیٹر" variant="gold" />
          <span className="text-xs text-slate-400 font-bold">•</span>
          <VerifiedBadge variant="header" textEn="OFFICIAL 2026 DGIP RATES" textUr="آفیشل پاسپورٹ ریٹ کارڈ" />
        </div>

        <h1 className="text-2xl sm:text-3xl md:text-4xl font-serif font-extrabold tracking-tight leading-tight">
          Pakistan e-Passport Fee Calculator (2026)
        </h1>

        <p className="text-sm md:text-base text-slate-300 max-w-3xl leading-relaxed font-sans">
          Calculate the exact DGIP e-Passport fee for your new application or renewal. Select age group (Minor/Adult), booklet size (36 or 72 pages), validity (5 or 10 years), and Normal or Urgent processing.
        </p>

        {/* GEO Trust Badge */}
        <GeoTrustBadge
          lastVerified="December 17, 2026"
          officialSource={officialSource}
          author={author}
        />
      </header>

      {/* AEO Direct Answer Box */}
      <DirectAnswerBox
        topicTitleEn="Official Pakistan e-Passport Fees (December 2026)"
        topicTitleUr="پاکستان ای پاسپورٹ فیس کا خلاصہ (دسمبر 2026)"
        answerEn="DGIP discontinued Machine-Readable Passports (MRPs) in October 2026 and now issues e-passports only. A 36-page 5-year e-Passport costs PKR 9,000 (Normal, 14 working days) and PKR 15,000 (Urgent, 5 working days). A 10-year 36-page e-Passport costs PKR 13,500 (Normal) and PKR 22,500 (Urgent). Minors under 18 get 5-year validity only."
        answerUr="ڈی جی آئی پی نے اکتوبر 2026 سے پرانے ایم آر پی پاسپورٹ بند کر دیے ہیں اور اب صرف ای پاسپورٹ جاری ہوتے ہیں۔ 36 صفحات 5 سالہ ای پاسپورٹ کی نارمل فیس 9,000 روپے (14 دن) اور ارجنٹ 15,000 روپے (5 دن) ہے۔ 10 سالہ فیس 13,500 (نارمل) اور 22,500 (ارجنٹ) ہے۔ بچوں کا صرف 5 سالہ پاسپورٹ بنتا ہے۔"
      />

      {/* Standalone Numeric Highlights */}
      <section className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <div className="p-3.5 rounded-xl doc-card border border-doc-brass/30 bg-white dark:bg-doc-dark-card text-center">
          <span className="text-[10px] font-mono uppercase text-slate-500 font-bold block">36 Pgs (5-Yr Normal)</span>
          <div className="text-lg font-mono font-extrabold text-doc-ink dark:text-white mt-0.5">PKR 9,000</div>
          <span className="text-[10px] text-slate-500">14 Working Days</span>
        </div>
        <div className="p-3.5 rounded-xl doc-card border border-doc-brass/30 bg-white dark:bg-doc-dark-card text-center">
          <span className="text-[10px] font-mono uppercase text-slate-500 font-bold block">36 Pgs (5-Yr Urgent)</span>
          <div className="text-lg font-mono font-extrabold text-doc-seal dark:text-red-400 mt-0.5">PKR 15,000</div>
          <span className="text-[10px] text-slate-500">5 Working Days</span>
        </div>
        <div className="p-3.5 rounded-xl doc-card border border-doc-brass/30 bg-white dark:bg-doc-dark-card text-center">
          <span className="text-[10px] font-mono uppercase text-slate-500 font-bold block">36 Pgs (10-Yr Normal)</span>
          <div className="text-lg font-mono font-extrabold text-doc-ink dark:text-white mt-0.5">PKR 13,500</div>
          <span className="text-[10px] text-slate-500">14 Working Days</span>
        </div>
        <div className="p-3.5 rounded-xl doc-card border border-doc-brass/30 bg-white dark:bg-doc-dark-card text-center">
          <span className="text-[10px] font-mono uppercase text-slate-500 font-bold block">72 Pgs (5-Yr Normal)</span>
          <div className="text-lg font-mono font-extrabold text-doc-brass mt-0.5">PKR 16,500</div>
          <span className="text-[10px] text-emerald-600 dark:text-emerald-400 font-semibold">Frequent Travelers</span>
        </div>
      </section>

      {/* What Changed Box + Scam Warning */}
      <section className="rounded-2xl border border-amber-400/50 bg-amber-50/70 dark:bg-amber-950/30 p-5 space-y-2 text-xs sm:text-sm text-slate-800 dark:text-slate-200 font-sans">
        <p className="font-bold text-amber-950 dark:text-amber-200">
          What Changed (October 2026 Cut-Off):
        </p>
        <p>
          DGIP ended traditional Machine-Readable Passport (MRP) issuance in October 2026 (nationwide cutoff October 23, 2026; initial reports cited October 15). Old MRP rates (PKR 4,500 Normal / PKR 7,500 Urgent / PKR 12,500 Fast Track) are closed for new applications. <strong>Applied before the cut-off?</strong> Your pending MRP application is processed under the old receipt, and existing valid MRPs remain valid until expiry. Overseas fees are charged in local currency by each Pakistani Mission (<a href="https://dgip.gov.pk/contactus/offices.php" target="_blank" rel="noopener noreferrer" className="underline font-semibold">DGIP Foreign Missions</a>).
        </p>
        <p className="text-xs text-red-700 dark:text-red-300 font-semibold">
          Scam Warning: Pay only via a 17-digit 1Bill PSID generated on fee.dgip.gov.pk or the official Passport Fee Asaan app—never hand cash or your CNIC to touts outside passport offices.
        </p>
      </section>

      {/* Primary Tool Mount */}
      <section className="py-2 flex justify-center">
        <PassportFeeCalculator />
      </section>

      {/* FAQs Section */}
      <FAQAccordion faqs={faqs} />

      {/* Related Guide Links */}
      <section className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="p-6 rounded-2xl doc-card border border-doc-brass/30 flex flex-col justify-between space-y-3">
          <div>
            <span className="font-mono text-[10px] uppercase font-bold text-doc-seal">URGENT TIMELINES &amp; RATES</span>
            <h3 className="font-serif font-bold text-base text-doc-ink dark:text-white mt-1">
              Urgent Passport Fee &amp; Time
            </h3>
            <p className="text-xs text-slate-600 dark:text-slate-300 mt-1">
              Compare official 5-day timelines against real-world 10–15 day delivery and urgent fee schedules.
            </p>
          </div>
          <Link
            href="/passport/urgent-passport-fee-and-time-in-pakistan-2026"
            className="text-xs font-mono font-bold text-doc-seal dark:text-red-400 hover:underline flex items-center gap-1 pt-2"
          >
            <span>VIEW URGENT GUIDE</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="p-6 rounded-2xl doc-card border border-doc-brass/30 flex flex-col justify-between space-y-3">
          <div>
            <span className="font-mono text-[10px] uppercase font-bold text-doc-seal">OFFICIAL RATE TABLES</span>
            <h3 className="font-serif font-bold text-base text-doc-ink dark:text-white mt-1">
              Complete Passport Fee Structure 2026
            </h3>
            <p className="text-xs text-slate-600 dark:text-slate-300 mt-1">
              Read comprehensive tables for 36, 72, and 100 pages with step-by-step 1Link PSID payment guides.
            </p>
          </div>
          <Link
            href="/passport/fee-calculator"
            className="text-xs font-mono font-bold text-doc-seal dark:text-red-400 hover:underline flex items-center gap-1 pt-2"
          >
            <span>VIEW FULL RATE TABLES</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="p-6 rounded-2xl doc-card border border-doc-brass/30 flex flex-col justify-between space-y-3">
          <div>
            <span className="font-mono text-[10px] uppercase font-bold text-doc-seal">APPLICATION TRACKING</span>
            <h3 className="font-serif font-bold text-base text-doc-ink dark:text-white mt-1">
              Passport Status Tracking Tool
            </h3>
            <p className="text-xs text-slate-600 dark:text-slate-300 mt-1">
              Track the printing and delivery status of your passport application via 11-digit token or SMS 9988.
            </p>
          </div>
          <Link
            href="/passport/tracking-status"
            className="text-xs font-mono font-bold text-doc-seal dark:text-red-400 hover:underline flex items-center gap-1 pt-2"
          >
            <span>TRACK PASSPORT STATUS</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </section>
    </div>
  );
}
