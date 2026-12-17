import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { DirectAnswerBox } from '@/components/DirectAnswerBox';
import { VerifiedBadge } from '@/components/VerifiedBadge';
import { AdPlacementZone } from '@/components/AdPlacementZone';
import { ProcessStepsDiagram, ComparisonVisual, FAQAccordionVisual, FeeTableVisual } from '@/components/visuals';
import {
  Flame,
  Clock,
  Calendar,
  Building2,
  ShieldAlert,
  AlertTriangle,
  PhoneCall,
  ExternalLink,
  ArrowRight,
  MapPin,
  Zap,
  History,
} from 'lucide-react';

export const metadata: Metadata = {
  title: 'Winter Gas Schedule 2026–27: SNGPL & SSGC Timings',
  description:
    'Confirmed 2026–27 SNGPL & SSGC winter gas timings (from Nov 4, 2026): 6:30–9am, 12–2:30pm & 6–9pm. CNG cuts, 1199 complaints & bill links.',
  keywords: [
    'winter gas load shedding schedule sngpl ssgc 2026 27',
    'sngpl winter gas timings lahore islamabad',
    'ssgc gas load management karachi quetta',
    'sui gas supply hours 6:30 to 9am',
    'sngpl 3 slot gas schedule nov 4 2026',
    'sui gas helpline 1199',
  ],
  openGraph: {
    title: 'Winter Gas Schedule 2026–27: SNGPL & SSGC Timings',
    description:
      'Confirmed 2026–27 SNGPL & SSGC winter gas timings (from Nov 4, 2026): 6:30–9am, 12–2:30pm, 6–9pm, CNG curtailment & 1199 complaint channels.',
    images: [{ url: 'https://www.pakistaninfohub.com/og-default.jpg', width: 1200, height: 630 }],
    url: 'https://www.pakistaninfohub.com/bills/winter-gas-load-shedding-schedule-sngpl-ssgc-2026-27',
  },
  alternates: {
    canonical: 'https://www.pakistaninfohub.com/bills/winter-gas-load-shedding-schedule-sngpl-ssgc-2026-27',
  },
};

const faqs = [
  {
    questionEn: 'What are the confirmed 2026–27 SNGPL and SSGC winter gas timings?',
    questionUr: '2026–27 کے لیے سوئی ناردرن اور سوئی سدرن کے تصدیق شدہ گیس اوقات کیا ہیں؟',
    answerEn:
      'Announced on November 4, 2026, both Sui Northern Gas Pipelines Limited (SNGPL) and Sui Southern Gas Company (SSGC) supply domestic gas in three daily cooking slots: 6:30 AM – 9:00 AM (2.5 hours), 12:00 PM – 2:30 PM (2.5 hours), and 6:00 PM – 9:00 PM (3 hours), totaling 8 hours a day.',
    answerUr:
      '4 نومبر 2026 کو جاری کردہ شیڈول کے مطابق سوئی ناردرن (SNGPL) اور سوئی سدرن (SSGC) گھریلو صارفین کو روزانہ تین اوقات میں کل 8 گھنٹے گیس فراہم کرتی ہیں: صبح 6:30 تا 9:00 بجے، دوپہر 12:00 تا 2:30 بجے، اور شام 6:00 تا 9:00 بجے۔',
  },
  {
    questionEn: 'Is SNGPL the same company as SSGC?',
    questionUr: 'کیا سوئی ناردرن (SNGPL) اور سوئی سدرن (SSGC) ایک ہی کمپنی ہیں؟',
    answerEn:
      'No. SNGPL serves Punjab, Islamabad Capital Territory (ICT), Khyber Pakhtunkhwa (KP), and Azad Jammu & Kashmir (AJK). SSGC serves Sindh (including Karachi and Hyderabad) and Balochistan (including Quetta).',
    answerUr:
      'نہیں۔ سوئی ناردرن پنجاب، اسلام آباد، خیبر پختونخوا اور آزاد کشمیر کو گیس دیتی ہے، جبکہ سوئی سدرن سندھ (بشمول کراچی) اور بلوچستان کو گیس فراہم کرتی ہے۔',
  },
  {
    questionEn: 'Are CNG stations closed during the 2026–27 winter plan?',
    questionUr: 'کیا 2026–27 کے موسم سرما کے پلان میں سی این جی اسٹیشن بند رہیں گے؟',
    answerEn:
      'Under the government winter gas plan covering November 2026 through February 2027, CNG stations and non-export captive units face curtailment during the peak winter months of December and January to preserve household cooking pressure.',
    answerUr:
      'نومبر 2026 سے فروری 2027 تک کے حکومتی پلان کے تحت گھریلو صارفین کو گیس فراہم کرنے کے لیے دسمبر اور جنوری میں سی این جی اسٹیشنز اور غیر برآمدی فیکٹریوں کی گیس میں کٹوتی یا بندش کی جاتی ہے۔',
  },
  {
    questionEn: 'Is the report of 16 hours of gas load-shedding true?',
    questionUr: 'کیا 16 گھنٹے گیس لوڈ شیڈنگ کی خبر درست ہے؟',
    answerEn:
      'Because domestic supply is active for 8 hours across the three cooking slots, the remaining 16 hours (including 9:00 PM to 6:30 AM overnight) are off or at very low line pressure. An earlier pre-schedule report citing up to 16 hours of cuts aligns with these non-slot hours, though local pressure varies by area.',
    answerUr:
      'چونکہ تین اوقات میں کل 8 گھنٹے گیس ملتی ہے، اس لیے باقی 16 گھنٹے (بشمول رات 9:00 سے صبح 6:30 بجے تک) گیس بند یا انتہائی کم پریشر پر رہتی ہے۔',
  },
  {
    questionEn: 'What should I do if gas is missing during the scheduled cooking slots?',
    questionUr: 'اگر مقررہ اوقات میں بھی گیس نہ آئے تو شکایت کیسے درج کروائیں؟',
    answerEn:
      'Call the unified toll-free Sui Gas helpline at 1199 (SNGPL and SSGC) with your 10 or 11-digit Consumer Number ready. SNGPL customers can also file online at sngpl.com.pk/complaints.jsp, and SSGC customers can call 021-99021000 or email info@ssgc.com.pk.',
    answerUr:
      'اگر کھانے کے اوقات میں بھی گیس نہ ہو تو بل پر موجود کنزیومر نمبر کے ساتھ ہیلپ لائن 1199 پر کال کریں۔ سوئی ناردرن صارفین sngpl.com.pk اور سوئی سدرن صارفین info@ssgc.com.pk یا 99021000-021 پر بھی شکایت درج کروا سکتے ہیں۔',
  },
  {
    questionEn: 'Can I apply for a new domestic gas connection in 2026?',
    questionUr: 'کیا 2026 میں نیا گھریلو گیس کنکشن مل سکتا ہے؟',
    answerEn:
      'Yes. In 2026 the government relaxed the moratorium on new domestic connections under the imported RLNG (Regasified Liquefied Natural Gas) tariff only. See our new gas connection guide for official SNGPL and SSGC application steps.',
    answerUr:
      'جی ہاں، 2026 میں حکومت نے درآمدی آر ایل این جی (RLNG) نرخوں پر نئے گھریلو گیس کنکشن کھول دیے ہیں۔ مکمل طریقہ جاننے کے لیے ہماری نئے گیس کنکشن گائیڈ دیکھیں۔',
  },
];

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.pakistaninfohub.com/' },
        { '@type': 'ListItem', position: 2, name: 'Utility Bills', item: 'https://www.pakistaninfohub.com/bills' },
        {
          '@type': 'ListItem',
          position: 3,
          name: 'Winter Gas Schedule 2026–27',
          item: 'https://www.pakistaninfohub.com/bills/winter-gas-load-shedding-schedule-sngpl-ssgc-2026-27',
        },
      ],
    },
    {
      '@type': 'Article',
      headline: 'Winter Gas Schedule 2026–27: SNGPL & SSGC Timings',
      description:
        'Confirmed 2026–27 SNGPL and SSGC winter gas timings announced November 4, 2026: 6:30–9:00 AM, 12:00–2:30 PM, and 6:00–9:00 PM, plus CNG curtailment and 1199 complaint channels.',
      author: { '@type': 'Organization', name: 'Pakistan Info Hub', url: 'https://www.pakistaninfohub.com' },
      publisher: { '@type': 'Organization', name: 'Pakistan Info Hub', url: 'https://www.pakistaninfohub.com' },
      datePublished: '2026-09-09',
      dateModified: '2026-12-17',
      mainEntityOfPage: 'https://www.pakistaninfohub.com/bills/winter-gas-load-shedding-schedule-sngpl-ssgc-2026-27',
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

const confirmedScheduleRows = [
  {
    serviceEn: 'Morning Breakfast Slot (SNGPL & SSGC)',
    serviceUr: 'صبح ناشتے کا وقت (سوئی ناردرن و سدرن)',
    normal: '6:30 AM – 9:00 AM',
    urgent: '2.5 Hours Supply',
    executive: 'From Nov 4, 2026',
    tagEn: 'Breakfast',
  },
  {
    serviceEn: 'Midday Lunch Slot (SNGPL & SSGC)',
    serviceUr: 'دوپہر کے کھانے کا وقت (سوئی ناردرن و سدرن)',
    normal: '12:00 PM – 2:30 PM',
    urgent: '2.5 Hours Supply',
    executive: 'From Nov 4, 2026',
    tagEn: 'Lunch',
  },
  {
    serviceEn: 'Evening Dinner Slot (SNGPL & SSGC)',
    serviceUr: 'رات کے کھانے کا وقت (سوئی ناردرن و سدرن)',
    normal: '6:00 PM – 9:00 PM',
    urgent: '3.0 Hours Supply',
    executive: 'From Nov 4, 2026',
    tagEn: 'Dinner',
  },
  {
    serviceEn: 'Overnight & Off-Slot Shut-Off Window',
    serviceUr: 'رات اور غیر اوقات میں گیس بندش',
    normal: '9:00 PM – 6:30 AM (+ gaps)',
    urgent: '16 Hours Off / Low Pressure',
    executive: 'Line-Pack Building',
    tagEn: 'Off-Peak',
  },
  {
    serviceEn: 'CNG & Non-Export Industry Curtailment',
    serviceUr: 'سی این جی اور غیر برآمدی فیکٹریاں',
    normal: 'Dec 2026 – Jan 2027 Peak',
    urgent: 'Curtailed / Gas Holidays',
    executive: 'Nov 2026 – Feb 2027 Plan',
    tagEn: 'Winter Plan',
  },
  {
    serviceEn: 'Universal Gas Complaint Helpline',
    serviceUr: 'سوئی گیس شکایت ہیلپ لائن',
    normal: '1199 (Toll-Free 24/7)',
    urgent: 'SNGPL & SSGC Unified',
    executive: 'Keep Consumer # Ready',
    tagEn: 'Helpline',
  },
];

const complaintSteps = [
  {
    stepNumber: '01',
    titleEn: 'Check Your Bill for Consumer Number & Company',
    titleUr: 'بل پر کمپنی اور کنزیومر نمبر دیکھیں',
    descEn:
      'Confirm whether your bill is from SNGPL (Punjab, KP, Islamabad, AJK) or SSGC (Sindh, Balochistan) and note your 10 or 11-digit Consumer Number (صارف نمبر).',
    descUr:
      'اپنے گیس بل پر دیکھیں کہ کمپنی SNGPL ہے یا SSGC اور اپنا 10 یا 11 ہندسوں کا کنزیومر نمبر نوٹ کریں۔',
  },
  {
    stepNumber: '02',
    titleEn: 'Verify the Outage Is During a Cooking Slot',
    titleUr: 'مقررہ اوقات کی تصدیق کریں',
    descEn:
      'If gas is missing between 9:00 PM and 6:30 AM, that is the planned shut-off window. Only lodge a zero-pressure complaint if gas is missing during 6:30–9:00 AM, 12:00–2:30 PM, or 6:00–9:00 PM.',
    descUr:
      'رات 9:00 تا صبح 6:30 بجے گیس بند ہونا معمول کا شیڈول ہے۔ اگر کھانے کے تین مقررہ اوقات میں بھی گیس نہ آئے تو شکایت درج کروائیں۔',
  },
  {
    stepNumber: '03',
    titleEn: 'Dial 1199 or Use Official Web Portals',
    titleUr: '1199 پر کال کریں یا آفیشل پورٹل استعمال کریں',
    descEn:
      'Dial 1199 from any phone. SNGPL consumers can also lodge & track complaints at sngpl.com.pk; SSGC consumers can call 021-99021000 or email info@ssgc.com.pk.',
    descUr:
      'کسی بھی فون سے 1199 ملائیں۔ سوئی ناردرن صارفین sngpl.com.pk اور سوئی سدرن صارفین 99021000-021 پر بھی رابطہ کر سکتے ہیں۔',
  },
  {
    stepNumber: '04',
    titleEn: 'Note Your Complaint Tracking Number',
    titleUr: 'شکایت کا ٹریکنگ نمبر محفوظ کریں',
    descEn:
      'Write down the complaint ID given by the 1199 operator or web portal so the regional technician team can check your street regulator or meter.',
    descUr:
      'آپریٹر سے ملنے والا شکایت نمبر محفوظ رکھیں تاکہ علاقائی ٹیم آپ کے میٹر یا ریگولیٹر کا معائنہ کر سکے۔',
  },
];

export default function WinterGasLoadSheddingPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div className="min-h-screen bg-slate-50 dark:bg-slate-950 font-sans text-slate-800 dark:text-slate-100">
        {/* CONFIRMED SCHEDULE BANNER */}
        <div className="bg-gradient-to-r from-emerald-800 via-emerald-900 to-slate-900 text-emerald-50 py-3 px-4 text-xs sm:text-sm font-sans border-b border-emerald-600/40 shadow-sm">
          <div className="max-w-4xl mx-auto flex items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <span className="bg-emerald-400 text-slate-950 font-extrabold px-2 py-0.5 rounded text-[11px] uppercase tracking-wide">
                2026–27 Confirmed
              </span>
              <span>
                <strong>Effective Nov 4, 2026:</strong> SNGPL &amp; SSGC supply domestic gas in 3 cooking slots:{' '}
                <strong>6:30–9:00 AM</strong>, <strong>12:00–2:30 PM</strong> &amp; <strong>6:00–9:00 PM</strong>.
              </span>
            </div>
            <span className="hidden md:inline-flex items-center gap-1 text-emerald-200 text-xs font-mono">
              Helpline: <strong>1199</strong>
            </span>
          </div>
        </div>

        <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-8">
          <Breadcrumbs
            items={[
              { nameEn: 'Utility Bills', nameUr: 'یوٹیلیٹی بلز', url: '/bills' },
              {
                nameEn: 'Winter Gas Schedule 2026–27',
                nameUr: 'موسم سرما گیس شیڈول 2026–27',
                url: '/bills/winter-gas-load-shedding-schedule-sngpl-ssgc-2026-27',
              },
            ]}
          />

          {/* Article Header */}
          <header className="space-y-4 border-b border-slate-200 dark:border-slate-800 pb-6">
            <div className="flex flex-wrap items-center gap-2">
              <VerifiedBadge />
              <span className="inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-1 rounded-full bg-emerald-100 dark:bg-emerald-950/40 text-emerald-800 dark:text-emerald-300 border border-emerald-300 dark:border-emerald-800">
                <Flame className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                SNGPL &amp; SSGC 2026–27 Schedule
              </span>
              <span className="inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-1 rounded-full bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
                <Calendar className="w-3.5 h-3.5 text-doc-brass" />
                Nov 2026 – Feb 2027 Plan
              </span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-extrabold text-doc-ink dark:text-white tracking-tight leading-tight">
              Winter Gas Load-Shedding Schedule 2026–27: SNGPL &amp; SSGC Timings
            </h1>

            <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed font-sans">
              If your stove goes quiet after 9 PM, you are not alone. Starting <strong>November 4, 2026</strong>, both{' '}
              <strong>Sui Northern Gas Pipelines Limited (SNGPL — سوئی ناردرن گیس)</strong> and{' '}
              <strong>Sui Southern Gas Company (SSGC — سوئی سدرن گیس)</strong> moved households to three fixed cooking
              windows totaling 8 hours a day across the November 2026 – February 2027 winter plan.
            </p>

            {/* Metadata & Changelog Bar */}
            <div className="flex flex-wrap items-center gap-4 text-xs text-slate-500 dark:text-slate-400 pt-2 font-mono">
              <span className="flex items-center gap-1">
                <Calendar className="w-3.5 h-3.5 text-doc-brass" /> Last Verified: December 17, 2026
              </span>
              <span className="flex items-center gap-1">
                <Clock className="w-3.5 h-3.5 text-doc-brass" /> 5-Minute Read
              </span>
              <span className="flex items-center gap-1">
                <Building2 className="w-3.5 h-3.5 text-doc-brass" /> OGRA &amp; Ministry of Energy
              </span>
            </div>
            <p className="text-xs text-emerald-800 dark:text-emerald-300 bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800/50 rounded-xl px-3.5 py-2 font-sans">
              <strong>Changelog (December 17, 2026):</strong> Replaced pre-season placeholder with confirmed Nov 4, 2026 SNGPL &amp; SSGC 3-slot timings, Dec–Jan CNG curtailment details, and verified 1199 complaint links.
            </p>
          </header>

          {/* Direct Answer Box (52 words) */}
          <DirectAnswerBox
            topicTitleEn="What Are the 2026–27 Winter Gas Timings for SNGPL and SSGC?"
            topicTitleUr="2026–27 میں سوئی ناردرن اور سوئی سدرن کے گیس اوقات کیا ہیں؟"
            answerEn="Effective November 4, 2026, SNGPL (Islamabad, Punjab, KP) and SSGC (Sindh, Balochistan) limit domestic gas to three daily cooking slots: 6:30–9:00 AM, 12:00–2:30 PM, and 6:00–9:00 PM (8 hours total). The winter plan runs November 2026 to February 2027 with CNG stations curtailed in December and January."
            answerUr="4 نومبر 2026 سے سوئی ناردرن (پنجاب، اسلام آباد، کے پی) اور سوئی سدرن (سندھ، بلوچستان) گھریلو گیس روزانہ تین اوقات میں فراہم کر رہی ہیں: صبح 6:30 تا 9:00، دوپہر 12:00 تا 2:30 اور شام 6:00 تا 9:00 بجے (کل 8 گھنٹے)۔ دسمبر اور جنوری میں سی این جی اسٹیشنز بھی بندش کا شکار رہتے ہیں۔"
          />

          <AdPlacementZone slotId="after-direct-answer" />

          {/* CONFIRMED 2026-27 SCHEDULE TABLE */}
          <section className="space-y-4">
            <div className="border-b border-slate-200 dark:border-slate-800 pb-3">
              <span className="text-xs font-mono font-bold uppercase tracking-wider text-doc-brass">Official 2026–27 Timetable</span>
              <h2 className="text-2xl sm:text-3xl font-serif font-extrabold text-doc-ink dark:text-white mt-1">
                When Is Domestic Gas Available in SNGPL &amp; SSGC Regions?
              </h2>
              <p className="text-sm text-slate-600 dark:text-slate-300 mt-1">
                On <strong>November 4, 2026</strong>, both utilities implemented the uniform three-slot domestic cooking schedule (verified December 2026 via SNGPL &amp; SSGC announcements). Every slot is self-contained below:
              </p>
              <ul className="list-disc pl-5 text-xs sm:text-sm text-slate-700 dark:text-slate-300 space-y-1 mt-2">
                <li><strong>Morning Slot:</strong> Domestic gas runs from <strong>6:30 AM to 9:00 AM</strong> (2.5 hours) across SNGPL and SSGC networks (Notice date: Nov 4, 2026).</li>
                <li><strong>Afternoon Slot:</strong> Domestic gas runs from <strong>12:00 PM to 2:30 PM</strong> (2.5 hours) for lunch preparation (Notice date: Nov 4, 2026).</li>
                <li><strong>Evening Slot:</strong> Domestic gas runs from <strong>6:00 PM to 9:00 PM</strong> (3.0 hours) for dinner (Notice date: Nov 4, 2026).</li>
                <li><strong>Winter Plan &amp; CNG:</strong> The federal winter plan covers <strong>November 2026 to February 2027</strong>, with CNG stations curtailed in <strong>December 2026 and January 2027</strong>.</li>
              </ul>
            </div>

            <FeeTableVisual
              titleEn="Confirmed Winter 2026–27 Supply Timetable (SNGPL & SSGC)"
              titleUr="تصدیق شدہ موسم سرما 2026–27 گیس شیڈول (SNGPL اور SSGC)"
              subtitleEn="Three daily domestic cooking windows effective November 4, 2026 (8 hours total supply)"
              subtitleUr="4 نومبر 2026 سے نافذ العمل روزانہ 8 گھنٹے گیس فراہمی کے تین اوقات"
              rows={confirmedScheduleRows}
              noteEn="Unconfirmed 16-hour cuts report: Because supply is active for 8 hours, the remaining 16 hours are off or low pressure. Pre-schedule reports of up to 16 hours of cuts reflect these non-slot hours, though tail-end pressure varies by neighborhood."
              noteUr="اہم نوٹ: چونکہ کل 8 گھنٹے گیس ملتی ہے، اس لیے باقی 16 گھنٹے گیس بند یا کم پریشر پر رہتی ہے۔ تاہم مقامی پریشر علاقے کے لحاظ سے مختلف ہو سکتا ہے۔"
            />
          </section>

          {/* KEY FACTS TABLE (Item, Value, Source, Date) */}
          <section className="space-y-3">
            <h2 className="text-xl sm:text-2xl font-serif font-extrabold text-doc-ink dark:text-white">
              What Are the Key Facts &amp; Last-Winter Comparison?
            </h2>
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
                    <td className="px-4 py-3 font-semibold">SNGPL &amp; SSGC Morning Slot</td>
                    <td className="px-4 py-3 font-mono">6:30 AM – 9:00 AM</td>
                    <td className="px-4 py-3">SNGPL / SSGC Winter Notice</td>
                    <td className="px-4 py-3">Nov 4, 2026</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 font-semibold">SNGPL &amp; SSGC Afternoon Slot</td>
                    <td className="px-4 py-3 font-mono">12:00 PM – 2:30 PM</td>
                    <td className="px-4 py-3">SNGPL / SSGC Winter Notice</td>
                    <td className="px-4 py-3">Nov 4, 2026</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 font-semibold">SNGPL &amp; SSGC Evening Slot</td>
                    <td className="px-4 py-3 font-mono">6:00 PM – 9:00 PM</td>
                    <td className="px-4 py-3">SNGPL / SSGC Winter Notice</td>
                    <td className="px-4 py-3">Nov 4, 2026</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 font-semibold">Winter Plan Duration &amp; CNG Cuts</td>
                    <td className="px-4 py-3">Nov 2026 – Feb 2027 (CNG cut Dec–Jan)</td>
                    <td className="px-4 py-3">Federal Winter Gas Plan</td>
                    <td className="px-4 py-3">Dec 2026</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 font-semibold">Gas Emergency / Complaint Helpline</td>
                    <td className="px-4 py-3 font-mono font-bold">1199 (24/7 Toll-Free)</td>
                    <td className="px-4 py-3">sngpl.com.pk / ssgc.com.pk</td>
                    <td className="px-4 py-3">Dec 2026</td>
                  </tr>
                </tbody>
              </table>
            </div>

            {/* UNIQUE ELEMENT: Last Winter vs This Winter Note + Worked Example */}
            <div className="p-5 rounded-2xl bg-slate-100 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 space-y-2 text-xs sm:text-sm">
              <div className="flex items-center gap-2 font-bold text-doc-ink dark:text-white">
                <History className="w-4 h-4 text-doc-brass" />
                <span>Last Winter (2025–26) vs. This Winter (2026–27)</span>
              </div>
              <p className="text-slate-700 dark:text-slate-300 leading-relaxed">
                Last winter (2025–26), SNGPL’s confirmed baseline ran <strong>5:30–8:30 AM</strong>,{' '}
                <strong>11:30 AM–1:30 PM</strong>, and <strong>5:30–8:30 PM</strong> (8 hours total). This winter (from{' '}
                <strong>Nov 4, 2026</strong>), both SNGPL and SSGC aligned on slightly later windows:{' '}
                <strong>6:30–9:00 AM</strong>, <strong>12:00–2:30 PM</strong>, and <strong>6:00–9:00 PM</strong> (still 8
                hours total, giving households an extra 30 minutes at dinner and morning start).
              </p>
              <p className="text-slate-700 dark:text-slate-300 leading-relaxed">
                <strong>Worked Example &amp; Common Mistake:</strong> If a family in Rawalpindi (SNGPL) turns on their geyser at
                9:15 PM, the burner goes out—calling 1199 for an off-slot outage won’t dispatch a technician because valves are
                closed until 6:30 AM. Common mistake: forgetting to switch off stove and geyser knobs at 9:00 PM, which risks
                unburned gas leaking into rooms when pressure returns at 6:30 AM.
              </p>
            </div>
          </section>

          {/* REGIONAL COVERAGE: SNGPL VS SSGC */}
          <section className="p-6 sm:p-8 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-5">
            <div className="flex items-center gap-2.5 text-doc-ink dark:text-white font-serif font-extrabold text-xl sm:text-2xl">
              <MapPin className="w-6 h-6 text-amber-600 dark:text-amber-400 shrink-0" />
              <h2>Which Gas Company Serves Your City: SNGPL or SSGC?</h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-sans">
              <div className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 space-y-2">
                <strong className="text-doc-ink dark:text-white block font-bold text-base font-serif">
                  Sui Northern Gas Pipelines Limited (SNGPL — سوئی ناردرن گیس)
                </strong>
                <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
                  <strong>Jurisdiction:</strong> Punjab (Lahore, Rawalpindi, Faisalabad, Multan), Khyber Pakhtunkhwa
                  (Peshawar, Mardan, Abbottabad), Islamabad (ICT), and AJK.
                </p>
                <div className="pt-2 border-t border-slate-200 dark:border-slate-700 text-slate-500 text-[11px] flex justify-between">
                  <span>Portal: <a href="https://www.sngpl.com.pk" target="_blank" rel="noopener noreferrer" className="text-amber-700 dark:text-amber-400 underline font-mono">sngpl.com.pk</a></span>
                  <span>Helpline: <strong className="text-slate-800 dark:text-slate-200">1199</strong></span>
                </div>
              </div>

              <div className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 space-y-2">
                <strong className="text-doc-ink dark:text-white block font-bold text-base font-serif">
                  Sui Southern Gas Company (SSGC — سوئی سدرن گیس)
                </strong>
                <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
                  <strong>Jurisdiction:</strong> All districts of Sindh (Karachi, Hyderabad, Sukkur, Larkana) and
                  Balochistan (Quetta, Ziarat, Kalat, Gwadar).
                </p>
                <div className="pt-2 border-t border-slate-200 dark:border-slate-700 text-slate-500 text-[11px] flex justify-between">
                  <span>Portal: <a href="https://www.ssgc.com.pk" target="_blank" rel="noopener noreferrer" className="text-blue-700 dark:text-blue-400 underline font-mono">ssgc.com.pk</a></span>
                  <span>Helpline: <strong className="text-slate-800 dark:text-slate-200">1199 / 021-99021000</strong></span>
                </div>
              </div>
            </div>
          </section>

          <AdPlacementZone slotId="mid-content" />

          {/* WHAT TO DO WHEN GAS IS MISSING OUTSIDE OR DURING SLOTS */}
          <section className="space-y-4">
            <div className="border-b border-slate-200 dark:border-slate-800 pb-3">
              <span className="text-xs font-mono font-bold uppercase tracking-wider text-doc-brass">Verified Complaint Channels</span>
              <h2 className="text-2xl sm:text-3xl font-serif font-extrabold text-doc-ink dark:text-white mt-1">
                What Should You Do If Gas Is Missing Outside or During Slots?
              </h2>
              <p className="text-sm text-slate-600 dark:text-slate-300 mt-1">
                If your meter has zero pressure during the confirmed cooking slots (or you smell a gas leak at any hour), use only these verified SNGPL and SSGC channels:
              </p>
            </div>

            <ProcessStepsDiagram
              titleEn="How to Lodge a Gas Pressure or Outage Complaint"
              titleUr="گیس پریشر یا بندش کی شکایت درج کروانے کا طریقہ"
              subtitleEn="Keep your 10 or 11-digit Consumer Number ready before calling 1199"
              subtitleUr="1199 پر کال کرنے سے پہلے بل پر موجود کنزیومر نمبر پاس رکھیں"
              steps={complaintSteps}
            />

            <div className="p-4 sm:p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-4 text-xs font-sans">
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-xl bg-amber-100 dark:bg-amber-950/50 text-amber-800 dark:text-amber-300 shrink-0">
                  <PhoneCall className="w-5 h-5" />
                </div>
                <div>
                  <strong className="text-doc-ink dark:text-white block text-sm">
                    Official Complaint Portals &amp; 1199 Helpline
                  </strong>
                  <span className="text-slate-500 dark:text-slate-400">
                    SNGPL: complaints.jsp • SSGC: 1199 / 021-99021000 / info@ssgc.com.pk
                  </span>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <a
                  href="https://www.sngpl.com.pk/complaints.jsp?mdids=89"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 transition font-mono font-semibold"
                >
                  <span>SNGPL Complaint</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
                <a
                  href="https://www.ssgc.com.pk/web/?page_id=132"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 transition font-mono font-semibold"
                >
                  <span>SSGC Complaint</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </div>
          </section>

          {/* SCAM WARNING */}
          <div className="p-4 sm:p-5 rounded-2xl bg-red-50 dark:bg-red-950/30 border border-red-300 dark:border-red-800/60 flex items-start gap-3 text-xs sm:text-sm text-red-900 dark:text-red-200">
            <ShieldAlert className="w-5 h-5 text-red-600 dark:text-red-400 shrink-0 mt-0.5" />
            <div>
              <strong>Scam &amp; Safety Warning:</strong> Never pay cash to private individuals offering &quot;priority gas
              pressure&quot; or illegal compressor fittings (which are unsafe and fined by SNGPL/SSGC). Apply for new
              connections or pay bills only through official <a href="https://www.sngpl.com.pk" target="_blank" rel="noopener noreferrer" className="underline font-semibold">sngpl.com.pk</a> and{' '}
              <a href="https://www.ssgc.com.pk" target="_blank" rel="noopener noreferrer" className="underline font-semibold">ssgc.com.pk</a> channels.
            </div>
          </div>

          {/* COMPARISON VISUAL */}
          <section className="space-y-4">
            <ComparisonVisual
              titleEn="Winter 2026–27 Gas Allocation Overview"
              titleUr="موسم سرما 2026–27 گیس ترسیل کا جائزہ"
              subtitleEn="How domestic households, CNG stations, and export industries are handled"
              subtitleUr="گھریلو صارفین، سی این جی اسٹیشنز اور برآمدی صنعتوں کی ترجیحات"
              items={[
                {
                  titleEn: 'SNGPL Domestic (Punjab, ICT & KP)',
                  titleUr: 'سوئی ناردرن گھریلو (پنجاب، اسلام آباد، کے پی)',
                  subtitleEn: 'Effective Nov 4, 2026',
                  subtitleUr: 'نفاذ 4 نومبر 2026',
                  badgeEn: '8 HRS / 3 SLOTS',
                  badgeUr: '3 اوقات (8 گھنٹے)',
                  badgeVariant: 'brass',
                  pointsEn: [
                    '6:30–9:00 AM, 12:00–2:30 PM, and 6:00–9:00 PM.',
                    'Remaining 16 hours off or low pressure.',
                    '24/7 complaints via 1199 or sngpl.com.pk.',
                  ],
                  features: [
                    { labelEn: 'Daily Supply', valueEn: '8 Hours (3 Cooking Slots)', isPositive: true },
                    { labelEn: 'Overnight', valueEn: '9:00 PM – 6:30 AM Off', isPositive: false },
                  ],
                  recommendedForEn: 'Households in Islamabad, Punjab, KP & AJK.',
                },
                {
                  titleEn: 'SSGC Domestic (Sindh & Balochistan)',
                  titleUr: 'سوئی سدرن گھریلو (سندھ و بلوچستان)',
                  subtitleEn: 'Effective Nov 4, 2026',
                  subtitleUr: 'نفاذ 4 نومبر 2026',
                  badgeEn: '8 HRS / 3 SLOTS',
                  badgeUr: '3 اوقات (8 گھنٹے)',
                  badgeVariant: 'emerald',
                  pointsEn: [
                    '6:30–9:00 AM, 12:00–2:30 PM, and 6:00–9:00 PM.',
                    'Sindh & Balochistan domestic networks.',
                    'Complaints via 1199 or 021-99021000.',
                  ],
                  features: [
                    { labelEn: 'Daily Supply', valueEn: '8 Hours (3 Cooking Slots)', isPositive: true },
                    { labelEn: 'Overnight', valueEn: '9:00 PM – 6:30 AM Off', isPositive: false },
                  ],
                  recommendedForEn: 'Households in Karachi, Hyderabad & Quetta.',
                },
                {
                  titleEn: 'CNG & Non-Export Sectors',
                  titleUr: 'سی این جی اور غیر برآمدی صنعتیں',
                  subtitleEn: 'Winter Plan: Nov 2026 – Feb 2027',
                  subtitleUr: 'نومبر 2026 تا فروری 2027',
                  badgeEn: 'DEC–JAN CURTAILMENT',
                  badgeUr: 'دسمبر تا جنوری بندش',
                  badgeVariant: 'blue',
                  pointsEn: [
                    'CNG stations curtailed during peak Dec & Jan months.',
                    'Non-export captive units face gas holidays.',
                    'Export industries prioritized separately.',
                  ],
                  features: [
                    { labelEn: 'CNG Stations', valueEn: 'Curtailed Dec–Jan', isPositive: false },
                    { labelEn: 'Priority', valueEn: 'Below Domestic Cooking', isPositive: null },
                  ],
                  recommendedForEn: 'CNG commuters & commercial operators.',
                },
              ]}
            />
          </section>

          {/* FAQs */}
          <section className="space-y-4">
            <h2 className="text-2xl sm:text-3xl font-serif font-extrabold text-doc-ink dark:text-white">
              What Do Readers Most Often Ask About the 2026–27 Gas Schedule?
            </h2>
            <FAQAccordionVisual
              titleEn="Frequently Asked Questions: Winter Gas Schedule 2026–27"
              titleUr="موسم سرما گیس شیڈول 2026–27: اہم سوالات"
              subtitleEn="Answers verified against SNGPL & SSGC notices (December 2026)"
              subtitleUr="سوئی ناردرن و سوئی سدرن کے اعلانات کے مطابق مصدقہ جوابات"
              items={faqs}
            />
          </section>

          {/* CONTEXTUAL INTERNAL LINKS (New Gas Connection + Bill Pages) */}
          <section className="p-6 sm:p-8 rounded-3xl bg-slate-900 text-white shadow-md space-y-5">
            <div className="space-y-1">
              <span className="text-xs font-mono font-bold uppercase tracking-wider text-amber-400">Related Gas &amp; Bill Guides</span>
              <h2 className="text-2xl font-serif font-extrabold tracking-tight">
                Check Your Gas Bill or Apply for a New Connection
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <Link
                href="/bills/new-gas-connection-application-guide-2026"
                className="p-4 rounded-xl bg-slate-800/80 hover:bg-slate-800 border border-slate-700 transition flex items-center justify-between group"
              >
                <div>
                  <strong className="text-white block font-bold text-sm group-hover:text-amber-400 transition">
                    New Gas Connection Guide 2026 (RLNG)
                  </strong>
                  <span className="text-slate-400">Apply online on SNGPL &amp; SSGC after moratorium lift</span>
                </div>
                <ArrowRight className="w-4 h-4 text-amber-400 shrink-0" />
              </Link>

              <Link
                href="/bills/sngpl-bill-check-online"
                className="p-4 rounded-xl bg-slate-800/80 hover:bg-slate-800 border border-slate-700 transition flex items-center justify-between group"
              >
                <div>
                  <strong className="text-white block font-bold text-sm group-hover:text-amber-400 transition">
                    SNGPL Duplicate Bill Check Online
                  </strong>
                  <span className="text-slate-400">Download your Sui Northern bill by Consumer Number</span>
                </div>
                <ArrowRight className="w-4 h-4 text-amber-400 shrink-0" />
              </Link>

              <Link
                href="/bills/ssgc-duplicate-bill-check"
                className="p-4 rounded-xl bg-slate-800/80 hover:bg-slate-800 border border-slate-700 transition flex items-center justify-between group"
              >
                <div>
                  <strong className="text-white block font-bold text-sm group-hover:text-amber-400 transition">
                    SSGC Duplicate Bill Check Online
                  </strong>
                  <span className="text-slate-400">View &amp; print Sui Southern bills (Sindh &amp; Balochistan)</span>
                </div>
                <ArrowRight className="w-4 h-4 text-amber-400 shrink-0" />
              </Link>

              <Link
                href="/bills/utility-bill-checker-2026"
                className="p-4 rounded-xl bg-slate-800/80 hover:bg-slate-800 border border-slate-700 transition flex items-center justify-between group"
              >
                <div>
                  <strong className="text-white block font-bold text-sm group-hover:text-amber-400 transition">
                    All-in-One Utility Bill Checker 2026
                  </strong>
                  <span className="text-slate-400">SNGPL, SSGC, LESCO, IESCO, KE &amp; WASA bill links</span>
                </div>
                <ArrowRight className="w-4 h-4 text-amber-400 shrink-0" />
              </Link>
            </div>
          </section>

          {/* Official Sources Cited */}
          <section className="text-xs text-slate-500 dark:text-slate-400 font-sans space-y-2 border-t border-slate-200 dark:border-slate-800 pt-6">
            <p className="font-bold text-slate-700 dark:text-slate-300">Official Sources Verified (December 17, 2026):</p>
            <div className="flex flex-col sm:flex-row flex-wrap gap-x-6 gap-y-2">
              {[
                { label: 'SNGPL Official Portal', url: 'https://www.sngpl.com.pk/' },
                { label: 'SNGPL Load Management', url: 'https://www.sngpl.com.pk/page.jsp?pgids=821&pgname=PAGES_NAME_a&secs=ss7xa852op845&cats=ct456712337&artcl=artuyh709123465' },
                { label: 'SSGC Official Portal', url: 'https://www.ssgc.com.pk/web/' },
                { label: 'SSGC Complaints', url: 'https://www.ssgc.com.pk/web/?page_id=132' },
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
