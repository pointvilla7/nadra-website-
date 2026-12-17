import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { DirectAnswerBox } from '@/components/DirectAnswerBox';
import { VerifiedBadge } from '@/components/VerifiedBadge';
import { AdPlacementZone } from '@/components/AdPlacementZone';
import { ProcessStepsDiagram, FAQAccordionVisual } from '@/components/visuals';
import {
  Globe,
  Smartphone,
  ShieldAlert,
  Calendar,
  Clock,
  Building2,
  CheckCircle2,
  HelpCircle,
  ExternalLink,
  ArrowRight,
  Plane,
  Fingerprint,
} from 'lucide-react';

export const metadata: Metadata = {
  title: 'Overseas NADRA & Passport Move to Pak ID (Jan 2027)',
  description:
    'Planned for Jan 1, 2027: overseas NADRA, passport & visa services move to Pak ID. What changes, emergency counters, local-currency fees & scam warning.',
  keywords: [
    'overseas nadra passport services pak id jan 1 2027',
    'pak id overseas pakistanis passport nicop poc',
    'nadra embassy counter closing jan 2027',
    'pak id fingerprint verification passport',
    'overseas nadra appointment scam warning',
  ],
  openGraph: {
    title: 'Overseas NADRA & Passport Move to Pak ID (Jan 2027)',
    description:
      'Planned for Jan 1, 2027: overseas NADRA, passport & visa services move to Pak ID. Confirmed details, what is still unclarified, and scam warnings.',
    images: [{ url: 'https://www.pakistaninfohub.com/og-default.jpg', width: 1200, height: 630 }],
    url: 'https://www.pakistaninfohub.com/overseas/overseas-nadra-passport-services-pak-id-online',
  },
  alternates: {
    canonical: 'https://www.pakistaninfohub.com/overseas/overseas-nadra-passport-services-pak-id-online',
  },
};

const faqs = [
  {
    questionEn: 'What changes for overseas Pakistanis on January 1, 2027?',
    questionUr: 'یکم جنوری 2027 سے بیرون ملک مقیم پاکستانیوں کے لیے کیا تبدیلی متوقع ہے؟',
    answerEn:
      'According to Interior Minister Mohsin Naqvi’s December 12, 2026 announcement, routine public services at NADRA and passport offices abroad are planned to stop from January 1, 2027, shifting passport, identity card (NICOP/POC), and visa applications onto the Pak ID platform.',
    answerUr:
      'وزیر داخلہ محسن نقوی کے 12 دسمبر 2026 کے اعلان کے مطابق یکم جنوری 2027 سے بیرون ملک نادرا اور پاسپورٹ دفاتر میں معمول کی عوامی سروسز بند کر کے پاسپورٹ، نائیکوپ/پی او سی اور ویزا کی خدمات پاک آئی ڈی (Pak ID) پلیٹ فارم پر منتقل کرنے کا منصوبہ ہے۔',
  },
  {
    questionEn: 'Who can still visit embassy or mission counters after January 1, 2027?',
    questionUr: 'یکم جنوری 2027 کے بعد کون سے لوگ سفارتخانے کے کاؤنٹر پر جا سکیں گے؟',
    answerEn:
      'Officials stated that overseas offices will remain open for emergency cases and two designated categories, but as of December 17, 2026, those two designated categories have not yet been formally named on interior.gov.pk, nadra.gov.pk, or mofa.gov.pk.',
    answerUr:
      'اعلان کے مطابق بیرون ملک دفاتر ہنگامی کیسز اور دو مخصوص کیٹیگریز کے لیے کھلے رہیں گے، تاہم 17 دسمبر 2026 تک ان دو کیٹیگریز کا باضابطہ سرکاری نوٹیفکیشن جاری نہیں ہوا۔',
  },
  {
    questionEn: 'How do I fix fingerprint verification errors on the Pak ID app?',
    questionUr: 'پاک آئی ڈی ایپ پر فنگر پرنٹ تصدیق کا مسئلہ کیسے حل کریں؟',
    answerEn:
      'Grant camera permissions, use bright even lighting, place your fingers flat over a plain white sheet, and keep fingers slightly spaced. Reports also note an update for online fingerprint verification of passport applicants, while NADRA supports facial and iris verification where fingerprints fail.',
    answerUr:
      'کیمرہ کی اجازت دیں، اچھی روشنی میں سفید کاغذ کے اوپر انگلیاں سیدھی رکھیں۔ رپورٹس کے مطابق پاسپورٹ درخواست دہندگان کے لیے آن لائن فنگر پرنٹ تصدیق میں بہتری لائی جا رہی ہے اور فنگر پرنٹ نہ آنے پر چہرے یا آنکھ کی تصدیق کا آپشن بھی موجود ہے۔',
  },
  {
    questionEn: 'Are overseas passport and NICOP fees paid in PKR or local currency?',
    questionUr: 'بیرون ملک پاسپورٹ اور نائیکوپ کی فیس پاکستانی روپے میں ہوتی ہے یا مقامی کرنسی میں؟',
    answerEn:
      'Overseas fees are charged in local or foreign currency (such as USD, GBP, EUR, SAR, or AED) based on your country zone and Pakistani Mission schedule, while inland applications in Pakistan are paid in PKR.',
    answerUr:
      'بیرون ملک مقیم پاکستانیوں سے فیس متعلقہ ملک کی کرنسی یا زون (امریکی ڈالر، پاؤنڈ، ریال، درہم وغیرہ) کے مطابق وصول کی جاتی ہے، جبکہ پاکستان کے اندر فیس پاکستانی روپے میں ادا کی جاتی ہے۔',
  },
  {
    questionEn: 'What if I am visiting Pakistan for a short trip and need a NICOP or passport?',
    questionUr: 'اگر میں مختصر دورے پر پاکستان آیا ہوں تو کیا یہاں سے پاسپورٹ یا نائیکوپ بنوا سکتا ہوں؟',
    answerEn:
      'Yes. While in Pakistan, you can apply in person at a NADRA Registration Center / Mega Center for NICOP/CNIC or a Regional Passport Office (RPO) for an e-Passport using Urgent processing (5 working days target for e-Passport), carrying your original CNIC/NICOP and old passport.',
    answerUr:
      'جی ہاں! پاکستان میں موجودگی کے دوران آپ قریبی نادرا میگا سنٹر یا ریجنل پاسپورٹ آفس جا کر ارجنٹ کیٹیگری میں خود درخواست جمع کروا سکتے ہیں۔ اصل شناختی کارڈ اور پرانا پاسپورٹ ساتھ لے جائیں۔',
  },
  {
    questionEn: 'Are private companies allowed to sell priority NADRA or passport appointments?',
    questionUr: 'کیا پرائیویٹ کمپنیاں ترجیحی اپائنٹمنٹ فروخت کر سکتی ہیں؟',
    answerEn:
      'No. NADRA has warned overseas Pakistanis against private companies displaying government insignia and charging extra fees for "priority" appointments. Book and apply only on official .gov.pk portals or the Pak ID app.',
    answerUr:
      'ہرگز نہیں۔ نادرا نے خبردار کیا ہے کہ سرکاری لوگو دکھا کر ترجیحی اپائنٹمنٹ کے نام پر اضافی پیسے لینے والی نجی کمپنیاں غیر مجاز ہیں۔ صرف آفیشل .gov.pk پورٹل یا پاک آئی ڈی ایپ استعمال کریں۔',
  },
];

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.pakistaninfohub.com/' },
        { '@type': 'ListItem', position: 2, name: 'Overseas Pakistanis', item: 'https://www.pakistaninfohub.com/overseas' },
        {
          '@type': 'ListItem',
          position: 3,
          name: 'Overseas NADRA & Passport Services Move to Pak ID',
          item: 'https://www.pakistaninfohub.com/overseas/overseas-nadra-passport-services-pak-id-online',
        },
      ],
    },
    {
      '@type': 'Article',
      headline: 'Overseas NADRA & Passport Move to Pak ID (Jan 2027)',
      description:
        'Planned for January 1, 2027: overseas NADRA, passport, and visa services shift to the Pak ID platform. Covers what changes, unclarified counter exceptions, steps, and scam warnings.',
      author: { '@type': 'Organization', name: 'Pakistan Info Hub', url: 'https://www.pakistaninfohub.com' },
      publisher: { '@type': 'Organization', name: 'Pakistan Info Hub', url: 'https://www.pakistaninfohub.com' },
      datePublished: '2026-12-17',
      dateModified: '2026-12-17',
      mainEntityOfPage: 'https://www.pakistaninfohub.com/overseas/overseas-nadra-passport-services-pak-id-online',
    },
    {
      '@type': 'HowTo',
      name: 'How to Apply for Overseas NADRA or Passport Services on Pak ID',
      description: 'Step-by-step guide to submitting NICOP, POC, passport, or visa applications via Pak ID.',
      step: [
        {
          '@type': 'HowToStep',
          position: 1,
          name: 'Install Official Pak ID App or Open id.nadra.gov.pk',
          text: 'Download the official Pak ID app from Google Play or Apple App Store, or open id.nadra.gov.pk (.gov.pk domain only).',
        },
        {
          '@type': 'HowToStep',
          position: 2,
          name: 'Select Your Service (NICOP, POC, Passport, or Visa)',
          text: 'Log in, choose your document category, and enter your existing CNIC/NICOP or passport number.',
        },
        {
          '@type': 'HowToStep',
          position: 3,
          name: 'Complete Photo & Fingerprint Verification',
          text: 'Take a white-background photo and capture fingerprints over a plain white sheet in bright lighting.',
        },
        {
          '@type': 'HowToStep',
          position: 4,
          name: 'Upload Documents & Pay Official Fee',
          text: 'Upload clear scans of required documents and pay the official fee in your local/zone currency via debit/credit card.',
        },
      ],
    },
    {
      '@type': 'FAQPage',
      mainEntity: faqs.map((faq) => ({
        '@type': 'Question',
        name: faq.questionEn,
        acceptedAnswer: {
          '@type': 'Answer',
          text: faq.answerEn,
        },
      })),
    },
  ],
};

const pakIdSteps = [
  {
    stepNumber: '01',
    titleEn: 'Verify You Are on Official Pak ID (.gov.pk)',
    titleUr: 'صرف آفیشل پاک آئی ڈی ایپ یا .gov.pk پورٹل کھولیں',
    descEn:
      'Use the official Pak ID mobile app or id.nadra.gov.pk (for visas: visa.nadra.gov.pk; for online passport renewal: onlinemrp.dgip.gov.pk). Never use lookalike .com or .org agent websites.',
    descUr:
      'صرف آفیشل پاک آئی ڈی ایپ یا .gov.pk ویب سائٹس استعمال کریں۔ کسی نجی ایجنٹ کی ویب سائٹ پر اپنا شناختی کارڈ یا پاسپورٹ اپلوڈ نہ کریں۔',
  },
  {
    stepNumber: '02',
    titleEn: 'Pick Your Category: NICOP, POC, Passport, or Visa',
    titleUr: 'اپنی سروس منتخب کریں: نائیکوپ، پی او سی، پاسپورٹ یا ویزا',
    descEn:
      'Select New/Renewal for NICOP (overseas Pakistani card), POC (Pakistan Origin Card for foreign spouses/ex-citizens), e-Passport renewal, or Pakistan e-Visa.',
    descUr:
      'اپنی ضرورت کے مطابق نائیکوپ، پی او سی، ای پاسپورٹ یا ویزا کی کیٹیگری منتخب کریں۔',
  },
  {
    stepNumber: '03',
    titleEn: 'Capture Photo & Fingerprints Properly',
    titleUr: 'تصویر اور فنگر پرنٹ درست طریقے سے اپلوڈ کریں',
    descEn:
      'Stand against a plain white wall for the photo. For fingerprints, place your hand flat over a white sheet in bright, even light so the camera reads all ridges cleanly.',
    descUr:
      'تصویر سفید پس منظر میں لیں اور فنگر پرنٹ کے لیے تیز روشنی میں سفید کاغذ کے اوپر ہاتھ سیدھا رکھیں۔',
  },
  {
    stepNumber: '04',
    titleEn: 'Pay in Local/Zone Currency & Save Tracking ID',
    titleUr: 'مقامی کرنسی میں فیس ادا کر کے ٹریکنگ آئی ڈی محفوظ کریں',
    descEn:
      'Pay directly inside the portal with your card and save the tracking ID. You will receive updates by email/SMS—never pay extra "priority" fees to third parties.',
    descUr:
      'پورٹل کے اندر کارڈ سے فیس ادا کریں اور ٹریکنگ آئی ڈی محفوظ رکھیں۔',
  },
];

export default function OverseasPakIdTransitionPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div className="min-h-screen bg-slate-50 dark:bg-slate-950 font-sans text-slate-800 dark:text-slate-100">
        {/* TOP ADVISORY BANNER */}
        <div className="bg-gradient-to-r from-doc-ink via-slate-900 to-emerald-950 text-white py-3 px-4 text-xs sm:text-sm border-b border-doc-brass/40">
          <div className="max-w-4xl mx-auto flex items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <span className="bg-doc-brass text-slate-950 font-extrabold px-2 py-0.5 rounded text-[11px] uppercase">
                Planned Jan 1, 2027
              </span>
              <span>
                Routine NADRA &amp; passport counter services abroad are planned to move to <strong>Pak ID</strong> from Jan 1, 2027.
              </span>
            </div>
            <span className="hidden md:inline font-mono text-xs text-doc-brass">NADRA: 1777</span>
          </div>
        </div>

        <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-8">
          <Breadcrumbs
            items={[
              { nameEn: 'Overseas Pakistanis', nameUr: 'اوورسیز پاکستانیز', url: '/overseas' },
              {
                nameEn: 'Pak ID Overseas Transition (Jan 2027)',
                nameUr: 'پاک آئی ڈی اوورسیز سروسز (جنوری 2027)',
                url: '/overseas/overseas-nadra-passport-services-pak-id-online',
              },
            ]}
          />

          <header className="space-y-4 border-b border-slate-200 dark:border-slate-800 pb-6">
            <div className="flex flex-wrap items-center gap-2">
              <VerifiedBadge />
              <span className="inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-1 rounded-full bg-emerald-100 dark:bg-emerald-950/40 text-emerald-800 dark:text-emerald-300 border border-emerald-300 dark:border-emerald-800">
                <Globe className="w-3.5 h-3.5" />
                Pak ID Overseas Platform
              </span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-extrabold text-doc-ink dark:text-white tracking-tight leading-tight">
              Overseas NADRA &amp; Passport Services Move to Pak ID (Planned for Jan 1, 2027)
            </h1>

            <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed">
              On <strong>December 12, 2026</strong>, Federal Interior Minister Mohsin Naqvi announced that routine public
              counter services at <strong>National Database and Registration Authority (NADRA — نادرا)</strong> and{' '}
              <strong>Directorate General of Immigration &amp; Passports (DGIP — محکمہ امیگریشن و پاسپورٹس)</strong>{' '}
              offices abroad are planned to close from <strong>January 1, 2027</strong>, moving passport, identity card,
              and visa services onto the <strong>Pak ID</strong> digital platform.
            </p>

            <div className="flex flex-wrap items-center gap-4 text-xs text-slate-500 dark:text-slate-400 pt-1 font-mono">
              <span className="flex items-center gap-1">
                <Calendar className="w-3.5 h-3.5 text-doc-brass" /> Last Verified: December 17, 2026
              </span>
              <span className="flex items-center gap-1">
                <Clock className="w-3.5 h-3.5 text-doc-brass" /> 5-Minute Read
              </span>
              <span className="flex items-center gap-1">
                <Building2 className="w-3.5 h-3.5 text-doc-brass" /> Interior, NADRA &amp; MOFA
              </span>
            </div>
          </header>

          {/* Direct Answer Box (55 words) */}
          <DirectAnswerBox
            topicTitleEn="What Is Changing for Overseas Pakistanis on January 1, 2027?"
            topicTitleUr="یکم جنوری 2027 سے بیرون ملک پاکستانیوں کے لیے کیا بدل رہا ہے؟"
            answerEn="Planned for January 1, 2027 (announced December 12, 2026), routine NADRA and passport counters at Pakistani missions abroad will stop public walk-in services. Overseas passport, NICOP, POC, and visa applications are moving to the Pak ID platform, while mission offices stay open for emergencies and two designated categories not yet publicly named."
            answerUr="12 دسمبر 2026 کے اعلان کے مطابق یکم جنوری 2027 سے بیرون ملک سفارتخانوں میں نادرا اور پاسپورٹ کے معمول کے کاؤنٹرز بند کرنے کا منصوبہ ہے۔ پاسپورٹ، نائیکوپ، پی او سی اور ویزا کی درخواستیں پاک آئی ڈی پر منتقل ہوں گی، جبکہ ایمرجنسی اور دو مخصوص کیٹیگریز کے لیے دفاتر کھلے رہیں گے۔"
          />

          {/* UNIQUE ELEMENT: Confirmed vs Not Yet Clarified Box */}
          <section className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-5 rounded-2xl bg-emerald-50/70 dark:bg-emerald-950/30 border border-emerald-300 dark:border-emerald-800/50 space-y-2 text-xs sm:text-sm">
              <div className="flex items-center gap-2 font-bold text-emerald-900 dark:text-emerald-200">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                <span>What Is Confirmed (Dec 12–17, 2026)</span>
              </div>
              <ul className="list-disc pl-4 space-y-1 text-slate-700 dark:text-slate-300">
                <li>Routine NADRA &amp; passport counters abroad are planned to stop on <strong>Jan 1, 2027</strong>.</li>
                <li>Passport, NICOP/POC, and visa services route through <strong>Pak ID</strong>.</li>
                <li>Offices abroad remain open for <strong>emergencies</strong> and two special categories.</li>
                <li>NADRA warned against private firms selling &quot;priority&quot; slots with government insignia.</li>
              </ul>
            </div>

            <div className="p-5 rounded-2xl bg-amber-50/70 dark:bg-amber-950/30 border border-amber-300 dark:border-amber-800/50 space-y-2 text-xs sm:text-sm">
              <div className="flex items-center gap-2 font-bold text-amber-950 dark:text-amber-200">
                <HelpCircle className="w-4 h-4 text-amber-600" />
                <span>What Is Not Yet Clarified</span>
              </div>
              <ul className="list-disc pl-4 space-y-1 text-slate-700 dark:text-slate-300">
                <li>The exact names of the <strong>two designated counter categories</strong> have not been published yet on <code>interior.gov.pk</code>, <code>nadra.gov.pk</code>, or <code>mofa.gov.pk</code>.</li>
                <li>Mission-by-mission cutover SOPs for existing booked appointments are still awaited.</li>
                <li>Check your local embassy website before traveling to a mission counter.</li>
              </ul>
            </div>
          </section>

          <AdPlacementZone slotId="after-direct-answer" />

          {/* KEY FACTS TABLE */}
          <section className="space-y-4">
            <h2 className="text-2xl sm:text-3xl font-serif font-extrabold text-doc-ink dark:text-white">
              What Changes on January 1, 2027 for Overseas Pakistanis?
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              Per the Interior Minister’s statement on <strong>December 12, 2026</strong>, the move is aimed at ending
              multi-month appointment waitlists and middleman fees at missions abroad. Until January 1, 2027 arrives,
              the transition remains <strong>planned for Jan 1, 2027</strong>—keep an eye on official{' '}
              <strong>Ministry of Foreign Affairs (MOFA — وزارت خارجہ)</strong> mission circulars for local dates.
            </p>

            <div className="overflow-x-auto rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm">
              <table className="w-full text-xs sm:text-sm font-sans min-w-[520px]">
                <thead className="bg-doc-ink text-white font-mono text-xs uppercase">
                  <tr>
                    <th className="px-4 py-3 text-left">Item</th>
                    <th className="px-4 py-3 text-left">Value</th>
                    <th className="px-4 py-3 text-left">Source</th>
                    <th className="px-4 py-3 text-left">Date</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                  <tr>
                    <td className="px-4 py-3 font-semibold">Planned Counter Cutover Date</td>
                    <td className="px-4 py-3 font-mono">January 1, 2027</td>
                    <td className="px-4 py-3">Interior Minister Statement</td>
                    <td className="px-4 py-3">Dec 12, 2026</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 font-semibold">Unified Online Platform</td>
                    <td className="px-4 py-3">Pak ID App &amp; id.nadra.gov.pk</td>
                    <td className="px-4 py-3">NADRA / Interior Ministry</td>
                    <td className="px-4 py-3">Dec 2026</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 font-semibold">Mission Counter Exceptions</td>
                    <td className="px-4 py-3">Emergencies + 2 unnamed categories</td>
                    <td className="px-4 py-3">Interior Minister Statement</td>
                    <td className="px-4 py-3">Dec 12, 2026</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 font-semibold">NADRA &amp; Cybercrime Helplines</td>
                    <td className="px-4 py-3 font-mono">1777 / +92-51-111-786-100 / 1799</td>
                    <td className="px-4 py-3">nadra.gov.pk / nccia.gov.pk</td>
                    <td className="px-4 py-3">Dec 2026</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          {/* WHO CAN STILL USE COUNTERS */}
          <section className="space-y-3 p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
            <h2 className="text-2xl font-serif font-extrabold text-doc-ink dark:text-white">
              Who Can Still Use Embassy &amp; Mission Counters After January 1, 2027?
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              The December 12, 2026 announcement stated that Pakistani missions abroad will stay open for{' '}
              <strong>emergency cases</strong> (such as urgent travel or Emergency Travel Documents) plus{' '}
              <strong>two designated categories</strong>. However, as of <strong>December 17, 2026</strong>, neither{' '}
              <code>interior.gov.pk</code>, <code>nadra.gov.pk</code>, nor <code>mofa.gov.pk</code> has published a
              formal circular naming those two categories (some media reports suggest first-time applicants or major data
              modifications, which remains unconfirmed until gazetted).
            </p>
          </section>

          {/* STEP BY STEP ON PAK ID + FINGERPRINT FIX + WORKED EXAMPLE */}
          <section className="space-y-4">
            <h2 className="text-2xl sm:text-3xl font-serif font-extrabold text-doc-ink dark:text-white">
              How Do You Apply Step by Step on the Pak ID App or Portal?
            </h2>
            <ProcessStepsDiagram
              titleEn="Pak ID Application Flow (NICOP, POC, Passport & Visa)"
              titleUr="پاک آئی ڈی پر درخواست دینے کا مرحلہ وار طریقہ"
              subtitleEn="Works for NICOP, POC, e-Passport, and Pakistan Visa services"
              subtitleUr="نائیکوپ، پی او سی، ای پاسپورٹ اور ویزا کے لیے یکساں طریقہ کار"
              steps={pakIdSteps}
            />

            <div className="p-5 rounded-2xl bg-slate-100 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 space-y-2 text-xs sm:text-sm">
              <div className="flex items-center gap-2 font-bold text-doc-ink dark:text-white">
                <Fingerprint className="w-4 h-4 text-doc-brass" />
                <span>Online Fingerprint Verification Fix &amp; Worked Example</span>
              </div>
              <p className="text-slate-700 dark:text-slate-300 leading-relaxed">
                Reports accompanying the December 2026 announcement highlight an update fixing online fingerprint
                verification for passport applicants. At home, place your four fingers flat over a plain white paper
                under bright indoor light (never against a dark table or direct glare). Where fingerprints still fail
                (such as worn prints in elderly applicants), NADRA supports facial and iris verification alternatives. See
                our <Link href="/nadra/pak-id-biometric-verification-fix" className="underline font-semibold text-doc-seal dark:text-red-400">Pak ID Biometric Fix Guide</Link>.
              </p>
              <p className="text-slate-700 dark:text-slate-300 leading-relaxed">
                <strong>Worked Example:</strong> Suppose Zara in Manchester needs both her expired NICOP and passport
                renewed before March 2027. Instead of waiting months for a consulate slot, she logs into{' '}
                <code>id.nadra.gov.pk</code>, renews her NICOP first (so her Pakistani identity record is active), and
                pays in Zone A currency via debit card. Common mistake: uploading a cropped selfie with shadows behind
                the ears—the Pak ID portal rejects shadowed photos automatically.
              </p>
            </div>
          </section>

          {/* FEES & SHORT VISIT TO PAKISTAN */}
          <section className="space-y-4 p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
            <h2 className="text-2xl font-serif font-extrabold text-doc-ink dark:text-white">
              How Are Fees Paid Abroad, and What If You Are in Pakistan for a Short Visit?
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              <strong>Overseas Fees:</strong> Passport and NADRA fees from abroad are charged in{' '}
              <strong>local or zone currency</strong> (USD, GBP, EUR, SAR, AED, etc.) according to each Pakistani
              Mission’s schedule—not in PKR. If you are applying inside Pakistan, check our{' '}
              <Link href="/passport/fee-2026" className="underline font-semibold text-doc-seal dark:text-red-400">
                official e-Passport Fee Schedule (PKR 9,000 Normal / PKR 15,000 Urgent for 36-page 5-year)
              </Link>{' '}
              or the <Link href="/overseas/nicop-fee-usa-uk-saudi-uae-2026" className="underline font-semibold text-doc-seal dark:text-red-400">NICOP Zone Fee Chart</Link>.
            </p>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              <strong>Short Visit to Pakistan:</strong> If you are visiting Pakistan for 2–3 weeks, you do not have to
              wait for overseas courier shipping. Visit a NADRA Mega Center (for Urgent/Executive NICOP) or a Regional
              Passport Office (for Urgent e-Passport, 5 working days target). Bring your original CNIC/NICOP, old
              passport, and paid 1Bill PSID receipt—and remember that expired NICOPs can block boarding when flying back
              on a foreign passport (<Link href="/overseas/nicop-mandatory-entry-rules-2026" className="underline font-semibold">NICOP entry rules</Link>).
            </p>
          </section>

          {/* SCAM WARNING (Describe pattern, DO NOT name companies) */}
          <div className="p-5 rounded-2xl bg-red-50 dark:bg-red-950/30 border border-red-300 dark:border-red-800/60 flex items-start gap-3 text-xs sm:text-sm text-red-900 dark:text-red-200">
            <ShieldAlert className="w-5 h-5 text-red-600 dark:text-red-400 shrink-0 mt-0.5" />
            <div className="space-y-1.5">
              <strong className="block text-sm">Appointment &amp; Agent Scam Warning</strong>
              <p>
                NADRA has publicly warned overseas Pakistanis about unauthorized private companies displaying official
                Government of Pakistan insignia and charging extra fees for &quot;priority&quot; or &quot;preferential&quot;
                passport and NICOP appointments. No private intermediary is authorized to sell faster government slots.
              </p>
              <p>
                Use <strong>.gov.pk</strong> portals only. If you shared documents or money with a suspect site, report
                to NADRA at <strong>1777</strong> (<code>+92 51 111 786 100</code> / <code>csd@nadra.gov.pk</code>) and
                Pakistan’s National Cyber Crime Investigation Agency (NCCIA) at <strong>1799</strong>.
              </p>
            </div>
          </div>

          {/* FAQs */}
          <section className="space-y-4">
            <h2 className="text-2xl sm:text-3xl font-serif font-extrabold text-doc-ink dark:text-white">
              What Do Overseas Pakistanis Most Often Ask About the Pak ID Move?
            </h2>
            <FAQAccordionVisual
              titleEn="Frequently Asked Questions: Overseas Pak ID Transition"
              titleUr="بیرون ملک پاک آئی ڈی منتقلی: اہم سوالات"
              subtitleEn="Verified against Interior Ministry & NADRA advisories (December 2026)"
              subtitleUr="وزارت داخلہ اور نادرا کے اعلانات کے مطابق مصدقہ جوابات"
              items={faqs}
            />
          </section>

          {/* CONTEXTUAL INTERNAL LINKS */}
          <section className="p-6 sm:p-8 rounded-3xl bg-slate-900 text-white shadow-md space-y-4">
            <h2 className="text-2xl font-serif font-extrabold">Related Overseas &amp; Passport Guides</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <Link href="/overseas/nicop-renewal-from-abroad" className="p-4 rounded-xl bg-slate-800/80 hover:bg-slate-800 border border-slate-700 flex items-center justify-between">
                <span><strong>NICOP Renewal from Abroad</strong><br /><span className="text-slate-400">Step-by-step Pak ID renewal</span></span>
                <ArrowRight className="w-4 h-4 text-doc-brass shrink-0" />
              </Link>
              <Link href="/overseas/poc-card-pakistan-apply-online" className="p-4 rounded-xl bg-slate-800/80 hover:bg-slate-800 border border-slate-700 flex items-center justify-between">
                <span><strong>POC Card Apply Online</strong><br /><span className="text-slate-400">Foreign spouses &amp; ex-citizens</span></span>
                <ArrowRight className="w-4 h-4 text-doc-brass shrink-0" />
              </Link>
              <Link href="/passport/overseas-pakistani-passport-renewal" className="p-4 rounded-xl bg-slate-800/80 hover:bg-slate-800 border border-slate-700 flex items-center justify-between">
                <span><strong>Overseas Passport Renewal</strong><br /><span className="text-slate-400">Online portal &amp; mission rules</span></span>
                <ArrowRight className="w-4 h-4 text-doc-brass shrink-0" />
              </Link>
              <Link href="/passport/fee-2026" className="p-4 rounded-xl bg-slate-800/80 hover:bg-slate-800 border border-slate-700 flex items-center justify-between">
                <span><strong>e-Passport Fee Schedule 2026</strong><br /><span className="text-slate-400">Official DGIP rates &amp; PSID</span></span>
                <ArrowRight className="w-4 h-4 text-doc-brass shrink-0" />
              </Link>
            </div>
          </section>

          {/* Official Sources */}
          <section className="text-xs text-slate-500 dark:text-slate-400 space-y-2 border-t border-slate-200 dark:border-slate-800 pt-6">
            <p className="font-bold text-slate-700 dark:text-slate-300">Official Sources Checked (December 17, 2026):</p>
            <div className="flex flex-wrap gap-x-6 gap-y-2">
              {[
                { label: 'Ministry of Interior', url: 'https://www.interior.gov.pk/' },
                { label: 'NADRA Official / Pak ID', url: 'https://id.nadra.gov.pk/' },
                { label: 'MOFA Overseas Missions', url: 'https://www.mofa.gov.pk/overseas-missions' },
                { label: 'DGIP Foreign Missions', url: 'https://dgip.gov.pk/contactus/offices.php' },
              ].map((src) => (
                <a
                  key={src.url}
                  href={src.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:text-doc-seal transition"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  <span>{src.label}</span>
                </a>
              ))}
            </div>
          </section>
        </main>
      </div>
    </>
  );
}
