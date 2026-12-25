'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  TrendingUp,
  Sparkles,
  CheckCircle2,
  ArrowRight,
  BookOpen,
  Clock,
  Zap,
  ChevronDown,
  ChevronUp,
  Compass,
  ShieldAlert,
  Landmark,
  FileCheck,
} from 'lucide-react';
import dynamic from 'next/dynamic';
import { CATEGORIES } from '@/lib/data/categories';
import { getCategoryGuideCount } from '@/lib/data/siteRegistry';
import { TRENDING_HOMEPAGE_ARTICLES } from '@/lib/data/homepageGuides';
import { useLanguage } from '@/lib/context/LanguageContext';
import { CategoryCard } from '@/components/CategoryCard';
import { HeroSection } from '@/components/HeroSection';
import { AdPlacementZone } from '@/components/AdPlacementZone';
import { VerifiedBadge } from '@/components/VerifiedBadge';
import { RecentlyUpdatedGuides } from '@/components/RecentlyUpdatedGuides';
import { ScrollReveal } from '@/components/ScrollReveal';
import { LiveTrustStatsWidget } from '@/components/LiveTrustStatsWidget';
import { AuthorityTrustBadges } from '@/components/AuthorityTrustBadges';

const SearchBar = dynamic(
  () => import('@/components/SearchBar').then((m) => m.SearchBar),
  { ssr: false }
);

export default function HomePage() {
  const { t } = useLanguage();
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isRecordsExpanded, setIsRecordsExpanded] = useState(false);

  const trendingArticles = TRENDING_HOMEPAGE_ARTICLES;

  return (
    <div className="space-y-8 sm:space-y-16 lg:space-y-20 animate-fadeIn pb-16">
      {/* Search Modal Trigger — client only on demand */}
      {isSearchOpen && (
        <SearchBar isOpen={isSearchOpen} onClose={() => setIsSearchOpen(false)} />
      )}

      {/* REDESIGNED SPLIT HERO SECTION WITH CUSTOM SVG ILLUSTRATION */}
      <HeroSection onOpenSearch={() => setIsSearchOpen(true)} />

      {/* LIVE DYNAMIC CITIZEN VERIFICATION METRICS WIDGET */}
      <LiveTrustStatsWidget />

      {/* RECENTLY UPDATED GUIDES CARD GRID */}
      <RecentlyUpdatedGuides />

      {/* TRUST INDICATORS BAR — COMPACT ON MOBILE, FULL-SIZE ON DESKTOP */}
      <section className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-6">
        <div className="doc-card p-3.5 sm:p-6 rounded-xl border border-[#F1F5F9] dark:border-slate-800 flex items-center gap-2.5 sm:gap-3.5 bg-[#FAF9F6] dark:bg-[#1E2A3F]">
          <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-[#F3F1EC] dark:bg-slate-800 flex items-center justify-center shrink-0 border border-slate-200/60 dark:border-slate-700 text-[#0F9D6D]">
            <CheckCircle2 className="w-5 h-5 sm:w-6 sm:h-6" />
          </div>
          <div>
            <h4 className="text-xs sm:text-sm font-serif font-bold text-[#0B1120] dark:text-white">
              {t('Official Sources Cited', 'آفیشل ذرائع')}
            </h4>
            <p className="text-[11px] sm:text-xs text-[#475569] dark:text-slate-400 font-sans line-clamp-1">
              {t('Direct govt portal links', 'سرکاری ویب سائٹس کے لنکس')}
            </p>
          </div>
        </div>

        <div className="doc-card p-3.5 sm:p-6 rounded-xl border border-[#F1F5F9] dark:border-slate-800 flex items-center gap-2.5 sm:gap-3.5 bg-[#FAF9F6] dark:bg-[#1E2A3F]">
          <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-[#F3F1EC] dark:bg-slate-800 flex items-center justify-center shrink-0 border border-slate-200/60 dark:border-slate-700 text-[#B8860B]">
            <Clock className="w-5 h-5 sm:w-6 sm:h-6" />
          </div>
          <div>
            <h4 className="text-xs sm:text-sm font-serif font-bold text-[#0B1120] dark:text-white">
              {t('Updated Dec 2026', 'دسمبر 2026 اپڈیٹ')}
            </h4>
            <p className="text-[11px] sm:text-xs text-[#475569] dark:text-slate-400 font-sans line-clamp-1">
              {t('Verified December 2026', 'دسمبر 2026 اپڈیٹ')}
            </p>
          </div>
        </div>

        <div className="doc-card p-3.5 sm:p-6 rounded-xl border border-[#F1F5F9] dark:border-slate-800 flex items-center gap-2.5 sm:gap-3.5 bg-[#FAF9F6] dark:bg-[#1E2A3F]">
          <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-[#F3F1EC] dark:bg-slate-800 flex items-center justify-center shrink-0 border border-slate-200/60 dark:border-slate-700 text-[#1E2A3F] dark:text-slate-300">
            <Zap className="w-5 h-5 sm:w-6 sm:h-6" />
          </div>
          <div>
            <h4 className="text-xs sm:text-sm font-serif font-bold text-[#0B1120] dark:text-white">
              {t('Interactive Tools', 'آن لائن ٹولز')}
            </h4>
            <p className="text-[11px] sm:text-xs text-[#475569] dark:text-slate-400 font-sans line-clamp-1">
              {t('Instant fee lookup', 'فیس و بل چیکر')}
            </p>
          </div>
        </div>

        <div className="doc-card p-3.5 sm:p-6 rounded-xl border border-[#F1F5F9] dark:border-slate-800 flex items-center gap-2.5 sm:gap-3.5 bg-[#FAF9F6] dark:bg-[#1E2A3F]">
          <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-[#F3F1EC] dark:bg-slate-800 flex items-center justify-center shrink-0 border border-slate-200/60 dark:border-slate-700 text-[#0F9D6D]">
            <BookOpen className="w-5 h-5 sm:w-6 sm:h-6" />
          </div>
          <div>
            <h4 className="text-xs sm:text-sm font-serif font-bold text-[#0B1120] dark:text-white">
              {t('Bilingual Support', 'اردو اور انگلش')}
            </h4>
            <p className="text-[11px] sm:text-xs text-[#475569] dark:text-slate-400 font-sans line-clamp-1">
              {t('Full Urdu translation', 'آسان اردو ترجمہ')}
            </p>
          </div>
        </div>
      </section>

      {/* ── FAST-TRACK CIVIC ACTION & VERIFICATION HUB (PROMINENT ON MOBILE & DESKTOP) ── */}
      <ScrollReveal delayMs={30}>
        <section aria-label="Fast-Track Civic Verification Services" className="space-y-4 sm:space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-doc-brass/30 pb-3">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <span className="p-1.5 rounded-lg bg-doc-seal/15 text-doc-seal dark:text-red-300 border border-doc-brass/30">
                  <Compass className="w-5 h-5 text-doc-seal" />
                </span>
                <h2 className="text-xl sm:text-2xl lg:text-3xl font-serif font-bold text-[#0B1120] dark:text-white leading-tight">
                  {t('Fast-Track Civic Actions & Instant Helpers', 'فوری عوامی خدمات اور تصدیقی ٹولز')}
                </h2>
              </div>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 font-sans">
                {t('Direct, high-speed access to the most frequently used public service procedures in Pakistan.', 'سب سے زیادہ استعمال ہونے والی سرکاری سروسز اور تصدیقی گائیڈز تک فوری رسائی۔')}
              </p>
            </div>
            <span className="text-[11px] font-mono font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-doc-brass/15 text-amber-900 dark:text-amber-300 border border-doc-brass/40 self-start sm:self-auto">
              {t('TOP 6 VERIFIED WORKFLOWS', 'مقبول ترین 6 سروسز')}
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
            {/* Action Card 1: Police Clearance Tracking */}
            <Link
              href="/certificates/police-character-certificate-tracking-status-2026"
              className="p-5 rounded-2xl doc-card border-2 border-doc-brass/30 hover:border-doc-seal dark:hover:border-amber-400 bg-white dark:bg-[#1E2A3F] hover:bg-[#FAF9F6] dark:hover:bg-slate-900 transition-all duration-200 flex flex-col justify-between group space-y-3 shadow-xs hover:shadow-md active:scale-[0.99] min-h-[160px]"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-[10px] font-mono font-extrabold uppercase tracking-wider px-2 py-0.5 rounded bg-rose-100 dark:bg-rose-950/60 text-rose-800 dark:text-rose-300 border border-rose-300/40">
                    POLICE CLEARANCE
                  </span>
                  <VerifiedBadge variant="card" textEn="PKM & PRVS" textUr="خدمت مرکز" />
                </div>
                <h3 className="font-serif font-bold text-base text-[#0B1120] dark:text-white group-hover:text-doc-seal dark:group-hover:text-amber-300 transition line-clamp-2 leading-snug">
                  {t('Police Character Certificate Tracking 2026', 'پولیس کریکٹر سرٹیفکیٹ ٹریکنگ سٹیٹس')}
                </h3>
                <p className="text-xs text-slate-600 dark:text-slate-300 line-clamp-2 leading-relaxed font-sans">
                  {t('Track PKM token ID, PRVS case number, criminal record verification, and counter delivery status.', 'ٹوکن نمبر درج کر کے پولیس تصدیق، منظوری اور سرٹیفکیٹ وصولی کا سٹیٹس چیک کریں۔')}
                </p>
              </div>
              <div className="pt-2 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs font-mono font-bold text-doc-seal dark:text-amber-300 group-hover:underline">
                <span>{t('Track Certificate Status', 'سٹیٹس ٹریک کریں')}</span>
                <ArrowRight className="w-4 h-4 rtl:rotate-180 transition-transform group-hover:translate-x-1" />
              </div>
            </Link>

            {/* Action Card 2: CNIC Online Application */}
            <Link
              href="/nadra/cnic-kaise-banaye"
              className="p-5 rounded-2xl doc-card border-2 border-doc-brass/30 hover:border-doc-seal dark:hover:border-amber-400 bg-white dark:bg-[#1E2A3F] hover:bg-[#FAF9F6] dark:hover:bg-slate-900 transition-all duration-200 flex flex-col justify-between group space-y-3 shadow-xs hover:shadow-md active:scale-[0.99] min-h-[160px]"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-[10px] font-mono font-extrabold uppercase tracking-wider px-2 py-0.5 rounded bg-emerald-100 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300 border border-emerald-300/40">
                    NADRA PAK-ID
                  </span>
                  <VerifiedBadge variant="card" textEn="NEW 2026 RULES" textUr="نئے قواعد" />
                </div>
                <h3 className="font-serif font-bold text-base text-[#0B1120] dark:text-white group-hover:text-doc-seal dark:group-hover:text-amber-300 transition line-clamp-2 leading-snug">
                  {t('NADRA Smart CNIC Online Apply & Fees', 'شناختی کارڈ آن لائن اپلائی و فیس')}
                </h3>
                <p className="text-xs text-slate-600 dark:text-slate-300 line-clamp-2 leading-relaxed font-sans">
                  {t('Pak-ID biometric procedures, normal/urgent fee tables, B-Form rules, and family tree updates.', 'سمارٹ شناختی کارڈ، نائیکوپ اور بی فارم کے لیے فیس، کاغذات اور آن لائن اپلائی کا طریقہ۔')}
                </p>
              </div>
              <div className="pt-2 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs font-mono font-bold text-doc-seal dark:text-amber-300 group-hover:underline">
                <span>{t('Open CNIC Guide', 'شناختی کارڈ گائیڈ دیکھیں')}</span>
                <ArrowRight className="w-4 h-4 rtl:rotate-180 transition-transform group-hover:translate-x-1" />
              </div>
            </Link>

            {/* Action Card 3: Passport Fee Calculator & Rules */}
            <Link
              href="/passport/fee-calculator"
              className="p-5 rounded-2xl doc-card border-2 border-doc-brass/30 hover:border-doc-seal dark:hover:border-amber-400 bg-white dark:bg-[#1E2A3F] hover:bg-[#FAF9F6] dark:hover:bg-slate-900 transition-all duration-200 flex flex-col justify-between group space-y-3 shadow-xs hover:shadow-md active:scale-[0.99] min-h-[160px]"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-[10px] font-mono font-extrabold uppercase tracking-wider px-2 py-0.5 rounded bg-blue-100 dark:bg-blue-950/60 text-blue-800 dark:text-blue-300 border border-blue-300/40">
                    PASSPORT &amp; TRAVEL
                  </span>
                  <VerifiedBadge variant="card" textEn="1BILL CASHLESS" textUr="کیش لیس فیس" />
                </div>
                <h3 className="font-serif font-bold text-base text-[#0B1120] dark:text-white group-hover:text-doc-seal dark:group-hover:text-amber-300 transition line-clamp-2 leading-snug">
                  {t('Pakistan Passport Fee Structure 2026', 'پاسپورٹ فیس شیڈول اور نئے قواعد 2026')}
                </h3>
                <p className="text-xs text-slate-600 dark:text-slate-300 line-clamp-2 leading-relaxed font-sans">
                  {t('Official 36/72/100-page normal, urgent, and fast-track fees with mandatory cashless 1Bill payment steps.', 'نارمل، ارجنٹ اور فاسٹ ٹریک پاسپورٹ فیس اور آن لائن چالان کا تصدیق شدہ شیڈول۔')}
                </p>
              </div>
              <div className="pt-2 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs font-mono font-bold text-doc-seal dark:text-amber-300 group-hover:underline">
                <span>{t('Calculate Passport Fee', 'پاسپورٹ فیس چیک کریں')}</span>
                <ArrowRight className="w-4 h-4 rtl:rotate-180 transition-transform group-hover:translate-x-1" />
              </div>
            </Link>

            {/* Action Card 4: FBR Filer Status & Income Tax */}
            <Link
              href="/tax/fbr-filer-status-check-cnic"
              className="p-5 rounded-2xl doc-card border-2 border-doc-brass/30 hover:border-doc-seal dark:hover:border-amber-400 bg-white dark:bg-[#1E2A3F] hover:bg-[#FAF9F6] dark:hover:bg-slate-900 transition-all duration-200 flex flex-col justify-between group space-y-3 shadow-xs hover:shadow-md active:scale-[0.99] min-h-[160px]"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-[10px] font-mono font-extrabold uppercase tracking-wider px-2 py-0.5 rounded bg-amber-100 dark:bg-amber-950/60 text-amber-800 dark:text-amber-300 border border-amber-300/40">
                    FBR TAXATION
                  </span>
                  <VerifiedBadge variant="card" textEn="ATL 9966 SMS" textUr="اے ٹی ایل 9966" />
                </div>
                <h3 className="font-serif font-bold text-base text-[#0B1120] dark:text-white group-hover:text-doc-seal dark:group-hover:text-amber-300 transition line-clamp-2 leading-snug">
                  {t('FBR Filer Status Online Check by CNIC', 'ایف بی آر فائلر سٹیٹس اور انکم ٹیکس')}
                </h3>
                <p className="text-xs text-slate-600 dark:text-slate-300 line-clamp-2 leading-relaxed font-sans">
                  {t('Instant Active Taxpayer List (ATL) verification, non-filer penalty avoidance, and Iris 2.0 filing.', 'شناختی کارڈ سے فائلر / نان فائلر سٹیٹس معلوم کریں اور اضافی ٹیکس کٹوتی سے بچیں۔')}
                </p>
              </div>
              <div className="pt-2 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs font-mono font-bold text-doc-seal dark:text-amber-300 group-hover:underline">
                <span>{t('Check Filer Status', 'فائلر سٹیٹس چیک کریں')}</span>
                <ArrowRight className="w-4 h-4 rtl:rotate-180 transition-transform group-hover:translate-x-1" />
              </div>
            </Link>

            {/* Action Card 5: Universal Utility Bill Checker */}
            <Link
              href="/bills/utility-bill-checker-2026"
              className="p-5 rounded-2xl doc-card border-2 border-doc-brass/30 hover:border-doc-seal dark:hover:border-amber-400 bg-white dark:bg-[#1E2A3F] hover:bg-[#FAF9F6] dark:hover:bg-slate-900 transition-all duration-200 flex flex-col justify-between group space-y-3 shadow-xs hover:shadow-md active:scale-[0.99] min-h-[160px]"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-[10px] font-mono font-extrabold uppercase tracking-wider px-2 py-0.5 rounded bg-purple-100 dark:bg-purple-950/60 text-purple-800 dark:text-purple-300 border border-purple-300/40">
                    UTILITY BILLS
                  </span>
                  <VerifiedBadge variant="card" textEn="WAPDA & SUI GAS" textUr="بجلی و گیس" />
                </div>
                <h3 className="font-serif font-bold text-base text-[#0B1120] dark:text-white group-hover:text-doc-seal dark:group-hover:text-amber-300 transition line-clamp-2 leading-snug">
                  {t('Universal Electricity & Gas Bill Checker', 'تمام کمپنیوں کے بجلی و گیس بل چیکر')}
                </h3>
                <p className="text-xs text-slate-600 dark:text-slate-300 line-clamp-2 leading-relaxed font-sans">
                  {t('Download duplicate bills for LESCO, K-Electric, IESCO, FESCO, GEPCO, MEPCO, PESCO, and Sui Gas.', 'لیسکو، کے الیکٹرک، فیسکو، میپکو اور سوئی گیس کا ڈپلیکیٹ بل دیکھیں اور ڈاؤن لوڈ کریں۔')}
                </p>
              </div>
              <div className="pt-2 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs font-mono font-bold text-doc-seal dark:text-amber-300 group-hover:underline">
                <span>{t('Check Utility Bill', 'ڈپلیکیٹ بل چیک کریں')}</span>
                <ArrowRight className="w-4 h-4 rtl:rotate-180 transition-transform group-hover:translate-x-1" />
              </div>
            </Link>

            {/* Action Card 6: Verified Govt Jobs & Scam Safety */}
            <Link
              href="/jobs/verified-govt-jobs-sources-avoid-scams-2026"
              className="p-5 rounded-2xl doc-card border-2 border-doc-brass/30 hover:border-doc-seal dark:hover:border-amber-400 bg-white dark:bg-[#1E2A3F] hover:bg-[#FAF9F6] dark:hover:bg-slate-900 transition-all duration-200 flex flex-col justify-between group space-y-3 shadow-xs hover:shadow-md active:scale-[0.99] min-h-[160px]"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-[10px] font-mono font-extrabold uppercase tracking-wider px-2 py-0.5 rounded bg-red-100 dark:bg-red-950/60 text-red-800 dark:text-red-300 border border-red-300/40">
                    JOBS &amp; SCAM ALERT
                  </span>
                  <VerifiedBadge variant="card" textEn="NCCIA VERIFIED" textUr="فراڈ سے بچاؤ" />
                </div>
                <h3 className="font-serif font-bold text-base text-[#0B1120] dark:text-white group-hover:text-doc-seal dark:group-hover:text-amber-300 transition line-clamp-2 leading-snug">
                  {t('Verified Govt Jobs Sources & Scam Alert', 'اصلی سرکاری نوکریاں اور فراڈ سے بچاؤ')}
                </h3>
                <p className="text-xs text-slate-600 dark:text-slate-300 line-clamp-2 leading-relaxed font-sans">
                  {t('Official federal & provincial portals (FPSC, PPSC, SPSC, KPPSC, BPSC, NTS) and fake fee protection.', 'سرکاری پبلک سروس کمیشنز کی آفیشل ویب سائٹس اور جعلی ٹیسٹنگ ایجنسیوں سے بچاؤ کی گائیڈ۔')}
                </p>
              </div>
              <div className="pt-2 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs font-mono font-bold text-doc-seal dark:text-amber-300 group-hover:underline">
                <span>{t('View Official Job Sources', 'سرکاری ذرائع دیکھیں')}</span>
                <ArrowRight className="w-4 h-4 rtl:rotate-180 transition-transform group-hover:translate-x-1" />
              </div>
            </Link>
          </div>
        </section>
      </ScrollReveal>

      {/* ── CATEGORIES SECTION: HORIZONTAL SNAP-SCROLL CAROUSEL ON MOBILE, GRID ON DESKTOP ── */}
      <ScrollReveal delayMs={50}>
        <section id="categories" className="space-y-4 sm:space-y-6 scroll-mt-20">
          <div className="flex items-center justify-between">
            <div>
              <div className="flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-doc-brass" />
                <h2 className="text-xl sm:text-2xl lg:text-3xl font-serif font-bold text-[#0B1120] dark:text-white leading-tight">
                  {t('Verified Public Directory Categories', 'اہم کیٹیگریز اور شعبہ جات')}
                </h2>
              </div>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-1 font-sans">
                {t('Purpose-built guides for Pakistani citizens and overseas Pakistanis.', `شہریوں کی سہولت کے لیے ${CATEGORIES.length} اہم کیٹیگریز۔`)}
              </p>
            </div>

            {/* Mobile swipe indicator */}
            <span className="sm:hidden text-[11px] font-mono font-semibold text-doc-brass shrink-0">
              {t('Swipe →', 'سوائپ کریں ←')}
            </span>
          </div>

          {/* Carousel container on mobile, Grid on tablet/desktop */}
          <div className="flex sm:grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6 overflow-x-auto sm:overflow-x-visible pb-4 pt-1 -mx-4 sm:mx-0 px-4 sm:px-0 snap-x snap-mandatory scrollbar-none">
            {CATEGORIES.map((category) => (
              <CategoryCard
                key={category.id}
                category={category}
                articleCount={getCategoryGuideCount(category.id)}
              />
            ))}
          </div>
        </section>
      </ScrollReveal>

      {/* Mid Homepage Ad Zone */}
      <AdPlacementZone slotId="homepage-middle" format="horizontal" />

      {/* ── MOST REQUESTED OFFICIAL RECORDS (COLLAPSIBLE ACCORDION ON MOBILE) ── */}
      <ScrollReveal delayMs={100}>
        <section className="space-y-4 sm:space-y-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-doc-brass" />
              <h2 className="text-xl sm:text-2xl lg:text-3xl font-serif font-bold text-[#0B1120] dark:text-white leading-tight">
                {t('Most Requested Official Records (2026)', 'مقبول ترین معلومات اور فائلز')}
              </h2>
            </div>
          </div>

          {/* Records Grid (Mobile collapses to 3 unless expanded, desktop shows all 9) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {trendingArticles.map((article, idx) => {
              const cat = CATEGORIES.find((c) => c.id === article.categoryId) || CATEGORIES[0];
              const isHiddenOnMobile = !isRecordsExpanded && idx >= 3;

              return (
                <div
                  key={article.slug}
                  className={`doc-card rounded-2xl p-4 sm:p-7 border border-[#F1F5F9] dark:border-slate-800 hover:shadow-lg hover:-translate-y-0.5 flex flex-col justify-between transition-all duration-200 group bg-[#FAF9F6] dark:bg-[#1E2A3F] ${
                    isHiddenOnMobile ? 'hidden sm:flex' : 'flex'
                  }`}
                >
                  <div className="space-y-2.5 sm:space-y-3">
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-[11px] font-mono font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                        {t(cat.nameEn, cat.nameUr)}
                      </span>
                      <VerifiedBadge variant="card" textEn={`Verified ${article.lastVerified}`} textUr={`مصدقہ ${article.lastVerified}`} />
                    </div>

                    <Link href={article.fullPath}>
                      <h3 className="text-base sm:text-lg font-serif font-bold text-[#0B1120] dark:text-white group-hover:text-doc-brass transition line-clamp-2 leading-snug">
                        {t(article.titleEn, article.titleUr)}
                      </h3>
                    </Link>

                    <p className="text-xs text-slate-600 dark:text-slate-300 line-clamp-2 sm:line-clamp-3 leading-relaxed font-sans">
                      {t(article.directAnswerEn, article.directAnswerUr)}
                    </p>
                  </div>

                  <div className="pt-3 mt-3 sm:pt-4 sm:mt-4 border-t border-slate-200/70 dark:border-slate-800 flex items-center justify-between text-xs">
                    <span className="text-slate-500 dark:text-slate-400 font-sans text-[11px]">
                      {t('Source verified:', 'تصدیق شدہ:')} {article.lastVerified}
                    </span>
                    <Link
                      href={article.fullPath}
                      className="font-semibold text-doc-brass hover:text-amber-600 dark:hover:text-amber-300 flex items-center gap-1 group/link transition"
                    >
                      <span>{t('Read Guide', 'مکمل گائیڈ')}</span>
                      <ArrowRight className="w-3.5 h-3.5 rtl:rotate-180 transition-transform group-hover/link:translate-x-0.5" />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Mobile Accordion Toggle Button */}
          <div className="sm:hidden pt-1 flex justify-center">
            <button
              onClick={() => setIsRecordsExpanded(!isRecordsExpanded)}
              type="button"
              className="w-full min-h-[44px] py-2.5 px-4 rounded-xl border border-slate-300 dark:border-slate-700 bg-white/90 dark:bg-slate-800 text-xs font-bold font-sans text-slate-800 dark:text-slate-200 hover:border-doc-brass flex items-center justify-center gap-2 shadow-xs transition active:scale-[0.98]"
            >
              <span>
                {isRecordsExpanded
                  ? t('Show Less Records', 'کم ریکارڈز دیکھیں')
                  : t(`Show More Records (+${trendingArticles.length - 3} more)`, `مزید ریکارڈز دیکھیں (+${trendingArticles.length - 3})`)}
              </span>
              {isRecordsExpanded ? <ChevronUp className="w-4 h-4 text-doc-brass" /> : <ChevronDown className="w-4 h-4 text-doc-brass" />}
            </button>
          </div>
        </section>
      </ScrollReveal>

      {/* ── AUTHORITY & TRUST GUARANTEE BADGES ── */}
      <ScrollReveal delayMs={120}>
        <AuthorityTrustBadges />
      </ScrollReveal>

      {/* ── PRIORITY EVERGREEN & 2026–27 GUIDES (STATIC CRAWL HUB) ── */}
      <section aria-label="Priority Public Service Guides" className="doc-card rounded-2xl border border-doc-brass/30 p-5 sm:p-7 bg-white dark:bg-[#1E2A3F] space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-200 dark:border-slate-800 pb-3">
          <h2 className="text-lg sm:text-xl font-serif font-bold text-[#0B1120] dark:text-white">
            {t('Priority Civic & Seasonal Guides (2026–27)', 'اہم عوامی اور موسمی گائیڈز (2026-27)')}
          </h2>
          <span className="text-[11px] font-mono text-doc-brass font-bold uppercase">
            {t('Direct Official Procedures', 'براہ راست رہنمائی')}
          </span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5 text-xs sm:text-sm font-sans">
          {[
            { href: '/welfare/kafaalat-amount-schedule', label: 'BISP Kafaalat Amount & Schedule' },
            { href: '/welfare/bisp-8171-fake-sms-scam-alert', label: 'BISP 8171 Fake SMS & Scam Alert' },
            { href: '/welfare/taleemi-wazaif', label: 'Benazir Taleemi Wazaif Stipends' },
            { href: '/education/bise-result-check', label: 'All-Pakistan BISE Result Check Hub' },
            { href: '/education/matric-inter-exam-schedule', label: 'Matric & Inter Exams 2027 Schedule' },
            { href: '/education/winter-vacations-pakistan', label: 'Winter Vacations 2026–27 Pakistan' },
            { href: '/hajj-umrah/ramzan-sehri-iftar-timings-2026', label: 'Ramzan 2027 & Sehri/Iftar Timings' },
            { href: '/finance/currency-exchange-rate-pakistan-open-market-interbank-2026', label: 'PKR Currency Converter & Rates' },
            { href: '/nadra/cnic-kaise-banaye', label: 'NADRA Smart CNIC Apply & Fees' },
            { href: '/bills/lesco-bill-check-online', label: 'LESCO Duplicate Bill Check' },
            { href: '/traffic/vehicle-registration-transfer', label: 'Vehicle Biometric Ownership Transfer' },
            { href: '/loans/mera-ghar-mera-ashiana', label: 'Mera Ghar Mera Ashiana Housing Loan' },
          ].map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="flex items-center justify-between px-3.5 py-2.5 rounded-xl bg-[#FAF9F6] dark:bg-slate-900/60 border border-slate-200/80 dark:border-slate-800 hover:border-doc-brass text-[#0B1120] dark:text-slate-200 font-medium transition group"
            >
              <span className="truncate">{item.label}</span>
              <ArrowRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-doc-brass shrink-0 ml-2" />
            </Link>
          ))}
        </div>
      </section>

      {/* WHY PAKISTAN INFO HUB Section */}
      <ScrollReveal delayMs={160}>
        <section className="rounded-2xl doc-card border border-[#F1F5F9] dark:border-slate-800 p-5 sm:p-10 space-y-4 sm:space-y-6 bg-[#FAF9F6] dark:bg-[#1E2A3F]">
          <div className="max-w-3xl space-y-2 sm:space-y-3">
            <h2 className="text-xl sm:text-2xl lg:text-3xl font-serif font-bold text-[#0B1120] dark:text-white leading-tight">
              {t('Why Trust Pakistan Info Hub?', 'پاکستان انفو ہب کا انتخاب کیوں؟')}
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed font-sans">
              {t(
                'Designed around the "Verified Document" standard, Pakistan Info Hub eliminates clickbait rumors and unverified agent claims. Official sources are cited on every guide, with clear last-verified dates shown.',
                'ہماری ویب سائٹ پر ہر رہنمائی میں سرکاری ذرائع کے واضح لنکس اور آخری تصدیق کی تاریخ درج ہے تاکہ آپ کو ہمیشہ بااعتماد ڈیٹا ملے۔'
              )}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6 pt-3 sm:pt-4 border-t border-[#F1F5F9] dark:border-slate-800">
            <div className="space-y-1">
              <h3 className="font-serif font-bold text-sm text-[#0B1120] dark:text-white">
                {t('AEO Executive Summaries', 'فوری جواب کا خلاصہ')}
              </h3>
              <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed font-sans">
                {t(
                  '40-60 word Direct Answer Boxes at the top of every guide for fast reading on mobile.',
                  'ہر آرٹیکل کے شروع میں اہم جواب کا 50 الفاظ پر مشتمل آسان خلاصہ۔'
                )}
              </p>
            </div>

            <div className="space-y-1">
              <h3 className="font-serif font-bold text-sm text-doc-brass">
                {t('Official Source Citations', 'آفیشل ذرائع کی تصدیق')}
              </h3>
              <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                {t(
                  'Direct source links to official NADRA, DGIP, WAPDA, BISP, and PSCA portals.',
                  'تمام فیس اور رابطہ نمبرز سرکاری ویب سائٹس سے تصدیق شدہ ہیں۔'
                )}
              </p>
            </div>

            <div className="space-y-1">
              <h3 className="font-serif font-bold text-sm text-emerald-600 dark:text-emerald-400">
                {t('Bilingual Urdu Rendering', 'اردو اور انگلش کا بااعتماد امتزاج')}
              </h3>
              <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                {t(
                  'Authentic typography with proper line heights and instant one-click translation.',
                  'ایک کلک کے ساتھ تمام معلومات آسان اردو میں پڑھیں۔'
                )}
              </p>
            </div>
          </div>
        </section>
      </ScrollReveal>
    </div>
  );
}
