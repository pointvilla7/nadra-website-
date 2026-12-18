'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { DirectAnswerBox } from '@/components/DirectAnswerBox';
import { VerifiedBadge } from '@/components/VerifiedBadge';
import { InteractiveToolBadge } from '@/components/InteractiveToolBadge';
import { AdPlacementZone } from '@/components/AdPlacementZone';
import { WhatsAppChannelCTA } from '@/components/WhatsAppChannelCTA';
import { FAQAccordionVisual } from '@/components/visuals/FAQAccordionVisual';
import {
  GraduationCap,
  ExternalLink,
  Smartphone,
  ShieldCheck,
  CheckCircle2,
  AlertCircle,
  Copy,
  Check,
  RotateCcw,
  BookOpen,
  MapPin,
  ArrowRight,
  Lock,
  Building2,
  Phone,
  Scale,
  Calculator,
} from 'lucide-react';
import { useLanguage } from '@/lib/context/LanguageContext';

export interface BiseBoardConfig {
  slug: string;
  nameEn: string;
  nameUr: string;
  boardFullNameEn: string;
  boardFullNameUr: string;
  regionLabel: string;
  officialWebsite: string;
  resultPortalUrl: string;
  smsCode: string;
  smsFormat: string;
  helplinePhone: string;
  headquartersAddressEn: string;
  districtsEn: string[];
  recheckingFee: string;
  recheckingDeadline: string;
  metaTitle: string;
  metaDescription: string;
  quickAnswerEn: string;
  introSummaryEn: string;
  smsGuideEn: string;
  classesBreakdownEn: string;
  workedExampleEn: string;
  passingCriteriaEn: string;
  supplementaryGuideEn: string;
  recheckingProcessEn: string;
  methodTableRows: {
    method: string;
    channel: string;
    steps: string;
    responseTime: string;
  }[];
  faqs: {
    questionEn: string;
    questionUr?: string;
    answerEn: string;
    answerUr?: string;
  }[];
}

export const BiseBoardResultTemplate: React.FC<{ board: BiseBoardConfig }> = ({ board }) => {
  const { t } = useLanguage();
  const [rollNo, setRollNo] = useState('');
  const [copied, setCopied] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const cleanRoll = rollNo.replace(/[^0-9]/g, '');

  const handleCopyRoll = () => {
    if (!cleanRoll) {
      setErrorMsg(t('Please enter your roll number first.', 'برائے مہربانی پہلے اپنا رول نمبر درج کریں۔'));
      return;
    }
    navigator.clipboard.writeText(cleanRoll);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handlePortalRedirect = (e: React.FormEvent) => {
    e.preventDefault();
    if (!cleanRoll || cleanRoll.length < 5 || cleanRoll.length > 9) {
      setErrorMsg(t('Please enter a valid 5 to 8-digit roll number.', 'برائے مہربانی 5 سے 8 ہندسوں کا درست رول نمبر درج کریں۔'));
      return;
    }
    setErrorMsg('');
    window.open(board.resultPortalUrl, '_blank', 'noopener,noreferrer');
  };

  const breadcrumbs = [
    { nameEn: 'Education', nameUr: 'تعلیم', url: '/education' },
    { nameEn: 'BISE Result Check', nameUr: 'بورڈ رزلٹ چیک', url: '/education/bise-result-check' },
    { nameEn: board.nameEn, nameUr: board.nameUr },
  ];

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.pakistaninfohub.com' },
          { '@type': 'ListItem', position: 2, name: 'Education', item: 'https://www.pakistaninfohub.com/education' },
          { '@type': 'ListItem', position: 3, name: 'BISE Result Check', item: 'https://www.pakistaninfohub.com/education/bise-result-check' },
          { '@type': 'ListItem', position: 4, name: `${board.nameEn} Result`, item: `https://www.pakistaninfohub.com/education/${board.slug}` },
        ],
      },
      {
        '@type': 'Article',
        headline: `${board.nameEn} Result Online Check — 9th, 10th, 11th & 12th`,
        description: board.metaDescription,
        author: { '@type': 'Organization', name: 'Pakistan Info Hub', url: 'https://www.pakistaninfohub.com' },
        publisher: { '@type': 'Organization', name: 'Pakistan Info Hub', url: 'https://www.pakistaninfohub.com' },
        datePublished: '2026-09-02',
        dateModified: '2026-12-17',
        mainEntityOfPage: `https://www.pakistaninfohub.com/education/${board.slug}`,
      },
      {
        '@type': 'HowTo',
        name: `How to Check ${board.nameEn} Matric & Inter Result Online and via SMS`,
        description: `Step-by-step guide to check ${board.boardFullNameEn} 9th, 10th, 11th, and 12th results.`,
        step: [
          { '@type': 'HowToStep', position: 1, name: 'Keep Roll Number Slip Ready', text: `Find your 6-digit ${board.nameEn} roll number on your examination slip.` },
          { '@type': 'HowToStep', position: 2, name: 'Open Official Board Portal', text: `Visit ${board.resultPortalUrl}, choose your class (9th, 10th, 11th, or 12th), enter your roll number, and view your result card.` },
          { '@type': 'HowToStep', position: 3, name: 'Verify via SMS Shortcode', text: `Send your roll number via SMS (${board.smsFormat}) to ${board.smsCode} if the website is busy.` },
        ],
      },
      {
        '@type': 'FAQPage',
        mainEntity: board.faqs.map((faq) => ({
          '@type': 'Question',
          name: faq.questionEn,
          acceptedAnswer: { '@type': 'Answer', text: faq.answerEn },
        })),
      },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <div className="space-y-8 md:space-y-10 animate-fadeIn max-w-5xl mx-auto">
        <Breadcrumbs items={breadcrumbs} />

        <header className="space-y-4">
          <div className="flex flex-wrap items-center gap-2">
            <InteractiveToolBadge labelEn="MATRIC & INTER PORTAL HELPER" labelUr="میٹرک و انٹر پورٹل" variant="gold" />
            <VerifiedBadge />
            <span className="text-xs font-mono text-slate-500 dark:text-slate-400">
              Verified: December 17, 2026
            </span>
          </div>

          <h1 className="text-3xl sm:text-4xl md:text-5xl font-serif font-extrabold tracking-tight text-doc-ink dark:text-white">
            {board.nameEn} Result Online Check (9th, 10th, 11th &amp; 12th)
            <span className="block text-doc-brass text-xl sm:text-2xl mt-1 font-bold">
              {board.boardFullNameUr} — رزلٹ چیک کرنے کا مکمل طریقہ
            </span>
          </h1>

          <p className="text-base text-slate-600 dark:text-slate-300 max-w-3xl leading-relaxed font-sans">
            {board.introSummaryEn}
          </p>
        </header>

        <DirectAnswerBox
          topicTitleEn={`Quick Answer: ${board.nameEn} Result Check`}
          topicTitleUr={`${board.nameUr} رزلٹ چیک کرنے کا فوری طریقہ`}
          answerEn={board.quickAnswerEn}
          answerUr={`${board.nameUr} (نہم، دہم، گیارہویں اور بارہویں) کا رزلٹ چیک کرنے کے لیے اپنا رول نمبر ${board.smsCode} پر SMS کریں یا آفیشل پورٹل ${board.resultPortalUrl} استعمال کریں۔`}
        />

        {/* Interactive Roll Number Portal Helper */}
        <section aria-label="Official Portal Helper" className="w-full max-w-2xl mx-auto doc-card rounded-2xl border-2 border-doc-brass/50 bg-white dark:bg-doc-dark-card shadow-xl overflow-hidden">
          <div className="bg-doc-ink text-white p-5 border-b border-doc-brass/30 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <GraduationCap className="w-5 h-5 text-doc-brass" />
              <span className="font-serif font-bold text-lg">{board.nameEn} Roll Number Helper</span>
            </div>
            <div className="flex items-center gap-1 text-[11px] font-mono text-emerald-400 font-bold">
              <Lock className="w-3.5 h-3.5" />
              <span>OFFICIAL LINK</span>
            </div>
          </div>

          <form onSubmit={handlePortalRedirect} className="p-5 sm:p-6 space-y-4">
            <div>
              <label className="block text-xs font-mono font-bold uppercase tracking-wider text-slate-700 dark:text-doc-brass mb-2">
                Enter 9th / 10th / 11th / 12th Roll Number
              </label>
              <input
                type="text"
                inputMode="numeric"
                pattern="[0-9]*"
                maxLength={9}
                value={rollNo}
                onChange={(e) => {
                  setRollNo(e.target.value.replace(/[^0-9]/g, ''));
                  setErrorMsg('');
                }}
                placeholder="e.g. 524109"
                className="w-full text-lg font-mono font-bold px-4 py-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-doc-ink dark:text-white"
              />
              {errorMsg && (
                <p className="text-xs text-red-600 dark:text-red-400 mt-1.5 flex items-center gap-1">
                  <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                  {errorMsg}
                </p>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <button
                type="submit"
                className="w-full py-3 px-4 rounded-xl bg-doc-seal hover:bg-red-700 text-white font-mono font-bold text-xs flex items-center justify-center gap-2 transition"
              >
                <span>OPEN {board.nameEn.toUpperCase()} PORTAL</span>
                <ExternalLink className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={handleCopyRoll}
                className="w-full py-3 px-4 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 font-mono font-bold text-xs flex items-center justify-center gap-2 transition"
              >
                {copied ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4" />}
                <span>{copied ? 'COPIED!' : 'COPY ROLL NO'}</span>
              </button>
            </div>

            <div className="pt-2 border-t border-slate-200 dark:border-slate-800 text-[11px] text-slate-500 flex items-start gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
              <span>Roll numbers are never saved or logged on our servers; this button opens {board.resultPortalUrl} directly.</span>
            </div>
          </form>
        </section>

        {/* Result Methods Comparison Table */}
        <section className="space-y-3">
          <h2 className="text-xl font-serif font-bold text-doc-ink dark:text-white flex items-center gap-2">
            <BookOpen className="w-5 h-5 text-doc-brass" />
            <span>How Can You Check {board.nameEn} Results? (Methods Compared)</span>
          </h2>
          <div className="overflow-x-auto rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm">
            <table className="w-full text-left text-xs font-sans border-collapse">
              <thead>
                <tr className="bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 font-mono uppercase text-[11px]">
                  <th className="px-4 py-3 font-bold">Method</th>
                  <th className="px-4 py-3 font-bold">Official Channel</th>
                  <th className="px-4 py-3 font-bold">Steps</th>
                  <th className="px-4 py-3 font-bold">Response Time</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {board.methodTableRows.map((row, idx) => (
                  <tr key={idx}>
                    <td className="px-4 py-3 font-bold text-doc-ink dark:text-white whitespace-nowrap">{row.method}</td>
                    <td className="px-4 py-3 font-mono text-[11px] text-doc-seal dark:text-amber-400">{row.channel}</td>
                    <td className="px-4 py-3 text-slate-700 dark:text-slate-300 leading-relaxed">{row.steps}</td>
                    <td className="px-4 py-3 font-mono text-[11px] text-slate-600 dark:text-slate-400 whitespace-nowrap">{row.responseTime}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-600 dark:text-slate-400 font-sans leading-relaxed">{board.smsGuideEn}</p>
        </section>

        {/* 9th, 10th, 11th & 12th Breakdown + Worked Example */}
        <section className="doc-card p-5 sm:p-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-4 font-sans">
          <h2 className="text-xl font-serif font-bold text-doc-ink dark:text-white flex items-center gap-2">
            <Scale className="w-5 h-5 text-doc-brass" />
            <span>What Are the 9th, 10th, 11th &amp; 12th Schedules and Passing Rules for {board.nameEn}?</span>
          </h2>
          <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">{board.classesBreakdownEn}</p>
          <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">{board.passingCriteriaEn}</p>
          <div className="p-4 rounded-xl bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800 space-y-1.5">
            <div className="flex items-center gap-1.5 text-xs font-mono font-bold text-amber-900 dark:text-amber-300 uppercase">
              <Calculator className="w-4 h-4" />
              <span>Worked Example ({board.nameEn})</span>
            </div>
            <p className="text-xs text-amber-950 dark:text-amber-200 leading-relaxed">{board.workedExampleEn}</p>
          </div>
        </section>

        <AdPlacementZone format="horizontal" />

        {/* District Jurisdiction & Contact */}
        <section className="doc-card p-5 sm:p-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/60 space-y-4 font-sans">
          <h2 className="text-lg font-serif font-bold text-doc-ink dark:text-white flex items-center gap-2">
            <MapPin className="w-5 h-5 text-doc-seal" />
            <span>Which Districts Fall Under {board.nameEn} Jurisdiction?</span>
          </h2>
          <div className="flex flex-wrap gap-2">
            {board.districtsEn.map((dist, idx) => (
              <span key={idx} className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-mono text-slate-800 dark:text-slate-200">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                {dist}
              </span>
            ))}
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
            <div className="p-3.5 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 space-y-1">
              <div className="flex items-center gap-1.5 font-bold text-slate-800 dark:text-slate-200">
                <Building2 className="w-4 h-4 text-doc-seal" />
                <span>Headquarters Address</span>
              </div>
              <p className="font-mono text-[11px] text-slate-600 dark:text-slate-400">{board.headquartersAddressEn}</p>
            </div>
            <div className="p-3.5 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 space-y-1">
              <div className="flex items-center gap-1.5 font-bold text-slate-800 dark:text-slate-200">
                <Phone className="w-4 h-4 text-emerald-600" />
                <span>Official Helpline</span>
              </div>
              <p className="font-mono text-[11px] text-slate-600 dark:text-slate-400">{board.helplinePhone}</p>
            </div>
          </div>
        </section>

        {/* Rechecking & Supplementary */}
        <section className="doc-card p-5 sm:p-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-4 font-sans">
          <h2 className="text-lg font-serif font-bold text-doc-ink dark:text-white flex items-center gap-2">
            <RotateCcw className="w-5 h-5 text-doc-seal" />
            <span>How Do Paper Rechecking &amp; Supplementary Exams Work at {board.nameEn}?</span>
          </h2>
          <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">{board.recheckingProcessEn}</p>
          <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">{board.supplementaryGuideEn}</p>
          <div className="flex flex-wrap gap-2.5 pt-2 text-xs font-mono">
            <Link href="/education/bise-result-check" className="px-3 py-2 rounded-lg bg-doc-ink text-white hover:opacity-90 inline-flex items-center gap-1">
              <span>All Pakistan BISE Hub</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
            <Link href="/education/bise-paper-rechecking-procedure" className="px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 hover:border-doc-brass">
              Paper Rechecking Guide
            </Link>
            <Link href="/education/matric-40-percent-passing-marks-rule-2026" className="px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 hover:border-doc-brass">
              40% Passing Marks Rule
            </Link>
            <Link href="/education/ibcc-matric-intermediate-attestation-guide-2026" className="px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 hover:border-doc-brass">
              IBCC Attestation
            </Link>
            <Link href="/education/mdcat-result-medical-college-merit-admission-2026" className="px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 hover:border-doc-brass">
              MDCAT Merit Guide
            </Link>
          </div>
        </section>

        {/* FAQs */}
        <FAQAccordionVisual
          titleEn={`${board.nameEn} Result FAQs (9th, 10th, 11th & 12th)`}
          titleUr={`${board.nameUr} رزلٹ سے متعلق اہم سوالات`}
          subtitleEn="Verified answers for roll number lookup, SMS delivery, rechecking, and supplementary exams"
          subtitleUr="ایس ایم ایس، گزٹ، ری چیکنگ اور ضمنی امتحانات سے متعلق تصدیق شدہ جوابات"
          items={board.faqs}
        />

        <WhatsAppChannelCTA />

        <footer className="text-xs text-slate-500 font-sans space-y-2 border-t border-slate-200 dark:border-slate-800 pt-6">
          <p className="text-[11px] text-slate-600 dark:text-slate-400">
            <strong>Disclaimer:</strong> PakistanInfoHub is an independent educational guide and is not affiliated with or the official portal of {board.boardFullNameEn}. Always confirm final marksheets and official notifications on{' '}
            <a href={board.officialWebsite} target="_blank" rel="noopener noreferrer" className="underline text-doc-seal">{board.officialWebsite}</a>.
          </p>
        </footer>
      </div>
    </>
  );
};
