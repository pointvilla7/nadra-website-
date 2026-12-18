'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import {
  Search, Moon, Sun, Globe, Menu, X, ChevronDown, ShieldCheck, Zap, Type, ArrowRight,
  CreditCard, Plane, GraduationCap, Calculator, Briefcase, Landmark, HeartHandshake,
  Car, Building, Users, Award, Compass, Activity, Scale, CloudLightning, Smartphone,
  Mail, Sprout, FileText
} from 'lucide-react';
import { useLanguage, Language, FontSize } from '@/lib/context/LanguageContext';
import { CATEGORIES } from '@/lib/data/categories';
import { TOTAL_LIVE_GUIDES } from '@/lib/data/siteRegistry';

function getCategoryIcon(name: string, className = 'w-3.5 h-3.5') {
  switch (name) {
    case 'CreditCard': return <CreditCard className={className} />;
    case 'Plane': return <Plane className={className} />;
    case 'GraduationCap': return <GraduationCap className={className} />;
    case 'Calculator': return <Calculator className={className} />;
    case 'Briefcase': return <Briefcase className={className} />;
    case 'Landmark': return <Landmark className={className} />;
    case 'HeartHandshake': return <HeartHandshake className={className} />;
    case 'Car': return <Car className={className} />;
    case 'Building': return <Building className={className} />;
    case 'Globe': return <Globe className={className} />;
    case 'Users': return <Users className={className} />;
    case 'Award': return <Award className={className} />;
    case 'Compass': return <Compass className={className} />;
    case 'Activity': return <Activity className={className} />;
    case 'Scale': return <Scale className={className} />;
    case 'CloudLightning': return <CloudLightning className={className} />;
    case 'Smartphone': return <Smartphone className={className} />;
    case 'Mail': return <Mail className={className} />;
    case 'Sprout': return <Sprout className={className} />;
    default: return <FileText className={className} />;
  }
}

interface HeaderProps {
  onOpenSearch: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onOpenSearch }) => {
  const { language, setLanguage, fontSize, setFontSize, liteMode, setLiteMode, t } = useLanguage();
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [langMenuOpen, setLangMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const storedTheme = localStorage.getItem('theme');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    const shouldBeDark = storedTheme === 'dark' || (!storedTheme && prefersDark);
    setIsDarkMode(shouldBeDark);
    if (shouldBeDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }

    const handleScroll = () => {
      const scrolled = window.scrollY > 12;
      setIsScrolled(scrolled);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const toggleDarkMode = () => {
    if (isDarkMode) {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
      setIsDarkMode(false);
    } else {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
      setIsDarkMode(true);
    }
  };

  return (
    <header className={`sticky top-0 z-40 w-full doc-nav border-b border-doc-brass/30 ${isScrolled ? 'doc-nav-scrolled' : ''}`}>
      {/* Skip to Main Content Accessibility Link */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-50 focus:px-4 focus:py-2 focus:bg-doc-brass focus:text-slate-900 focus:font-bold focus:rounded-lg focus:shadow-xl focus:outline-none"
      >
        Skip to main content
      </a>

      {/* Top Banner Bar */}
      <div className="bg-doc-ink text-doc-paper text-xs py-1.5 px-4 border-b border-doc-brass/30">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 font-medium overflow-hidden text-ellipsis whitespace-nowrap">
            <ShieldCheck className="w-3.5 h-3.5 text-doc-brass shrink-0" />
            <span className="truncate">
              {t(
                'Pakistan Official Services Information Portal • Updated December 2026',
                'پاکستان آفیشل پورٹل معلومات و رہنمائی • دسمبر 2026',
                'Pakistan Official Services Information Portal • Updated December 2026'
              )}
            </span>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            {/* Font Size Selector */}
            <div className="hidden sm:flex items-center gap-1 bg-doc-paper/10 text-doc-paper border border-doc-brass/30 rounded px-1.5 py-0.5 text-[11px] font-mono">
              <Type className="w-3 h-3 text-doc-brass" />
              <button
                onClick={() => setFontSize('sm')}
                className={`px-1 rounded ${fontSize === 'sm' ? 'bg-doc-brass text-doc-ink font-bold' : 'opacity-70 hover:opacity-100'}`}
                title="Small text"
              >
                A-
              </button>
              <button
                onClick={() => setFontSize('md')}
                className={`px-1 rounded ${fontSize === 'md' ? 'bg-doc-brass text-doc-ink font-bold' : 'opacity-70 hover:opacity-100'}`}
                title="Medium text"
              >
                A
              </button>
              <button
                onClick={() => setFontSize('lg')}
                className={`px-1 rounded ${fontSize === 'lg' ? 'bg-doc-brass text-doc-ink font-bold' : 'opacity-70 hover:opacity-100'}`}
                title="Large text"
              >
                A+
              </button>
            </div>

            {/* Lite Mode Toggle Button */}
            <button
              onClick={() => setLiteMode(!liteMode)}
              className={`flex items-center gap-1.5 min-h-[32px] px-2.5 py-1 rounded text-[11px] font-mono font-bold transition ${
                liteMode
                  ? 'bg-amber-500 text-slate-950 shadow-sm'
                  : 'bg-doc-paper/10 text-slate-300 hover:text-white border border-doc-brass/30'
              }`}
              title="Toggle low-data lite mode"
              aria-label="Toggle low-data lite mode"
            >
              <Zap className="w-3 h-3 fill-current" />
              <span>{liteMode ? 'LITE ON' : 'Lite Mode'}</span>
            </button>

            {/* Dark Mode Toggle Button */}
            <button
              onClick={toggleDarkMode}
              className="flex items-center gap-1.5 min-h-[32px] px-2.5 py-1 rounded text-[11px] font-mono font-bold transition bg-doc-paper/10 text-slate-300 hover:text-white border border-doc-brass/30 focus-visible:ring-2 focus-visible:ring-doc-brass"
              aria-label={isDarkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
              title={isDarkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            >
              {isDarkMode ? (
                <Sun className="w-3 h-3 text-amber-400 fill-current" />
              ) : (
                <Moon className="w-3 h-3 text-doc-brass" />
              )}
              <span className="hidden sm:inline">{isDarkMode ? 'Light' : 'Dark'}</span>
            </button>

            {/* 3-Mode Language Selector */}
            <div className="relative">
              <button
                onClick={() => setLangMenuOpen(!langMenuOpen)}
                className="flex items-center gap-1.5 min-h-[32px] px-3 py-1 rounded bg-slate-800 hover:bg-slate-700 border border-doc-brass/40 text-slate-100 font-semibold transition shadow-sm text-xs"
              >
                <Globe className="w-3 h-3 text-doc-brass" />
                <span>
                  {language === 'en' ? 'English' : language === 'ur' ? 'اردو' : 'Roman Urdu'}
                </span>
                <ChevronDown className="w-3 h-3 opacity-80" />
              </button>

              {langMenuOpen && (
                <div className="absolute end-0 top-full mt-1 w-44 bg-white dark:bg-doc-dark-card border border-doc-brass/40 rounded-xl shadow-xl py-1 z-50 text-xs text-doc-ink dark:text-slate-200">
                  <button
                    onClick={() => {
                      setLanguage('en');
                      setLangMenuOpen(false);
                    }}
                    className={`w-full min-h-[44px] flex items-center text-start px-3.5 py-2.5 font-medium hover:bg-doc-paper dark:hover:bg-slate-800 transition ${
                      language === 'en' ? 'bg-doc-brass/15 font-bold text-amber-900 dark:text-amber-300' : ''
                    }`}
                  >
                    English (UK)
                  </button>
                  <button
                    onClick={() => {
                      setLanguage('ur');
                      setLangMenuOpen(false);
                    }}
                    className={`w-full min-h-[44px] flex items-center text-start px-3.5 py-2.5 font-serif font-bold hover:bg-doc-paper dark:hover:bg-slate-800 transition ${
                      language === 'ur' ? 'bg-doc-brass/15 text-amber-900 dark:text-amber-300' : ''
                    }`}
                  >
                    اردو (Nastaliq)
                  </button>
                  <button
                    onClick={() => {
                      setLanguage('roman');
                      setLangMenuOpen(false);
                    }}
                    className={`w-full min-h-[44px] flex items-center text-start px-3.5 py-2.5 font-sans font-semibold hover:bg-doc-paper dark:hover:bg-slate-800 transition ${
                      language === 'roman' ? 'bg-doc-brass/15 text-amber-900 dark:text-amber-300' : ''
                    }`}
                  >
                    Roman Urdu 🇵🇰
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Main Header Container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        {/* Brand Logo */}
        <Link href="/" prefetch={false} className="flex items-center gap-3 group shrink-0">
          <div className="w-10 h-10 rounded-xl bg-doc-ink text-doc-brass border border-doc-brass/40 flex items-center justify-center font-bold text-xl shadow-doc-card transition-transform group-hover:scale-105 shrink-0">
            🇵🇰
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="font-serif font-extrabold text-lg sm:text-xl tracking-tight text-doc-ink dark:text-doc-dark-paper">
                {language === 'ur' ? 'پاکستان انفو ہب' : 'Pakistan Info Hub'}
              </span>
              <span className="text-[10px] uppercase font-mono font-extrabold tracking-wider px-1.5 py-0.5 rounded bg-gradient-to-r from-doc-brass to-amber-500 text-doc-ink shadow-xs">
                2026
              </span>
            </div>
            <p className="text-[11px] text-slate-500 dark:text-slate-400 font-medium leading-none">
              {t(
                'Verified Public Utility & Service Portal',
                'پاکستان کا بااعتماد معلومات پورٹل',
                'Pakistan Ka Ba-Etemad Utility Portal'
              )}
            </p>
          </div>
        </Link>

        {/* Desktop Navigation Links */}
        <nav className="hidden md:flex items-center gap-1 lg:gap-2">
          <Link
            href="/"
            prefetch={false}
            className="px-3 py-2 rounded-lg text-sm font-semibold text-doc-ink dark:text-slate-200 hover:text-amber-800 dark:hover:text-amber-300 transition"
          >
            {t('Home', 'صفحہ اول', 'Home')}
          </Link>

          {/* Categories Mega-Menu Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setDropdownOpen(true)}
            onMouseLeave={() => setDropdownOpen(false)}
          >
            <button
              onClick={() => setDropdownOpen(!dropdownOpen)}
              aria-expanded={dropdownOpen}
              aria-haspopup="true"
              className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-semibold transition ${
                dropdownOpen
                  ? 'text-doc-brass dark:text-amber-300 bg-doc-paper/80 dark:bg-slate-800'
                  : 'text-doc-ink dark:text-slate-200 hover:text-amber-800 dark:hover:text-amber-300'
              }`}
            >
              <span>{t('Categories', 'کیٹیگریز', 'Categories')}</span>
              <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${dropdownOpen ? 'rotate-180 text-doc-brass' : 'opacity-70'}`} />
            </button>

            {dropdownOpen && (
              <div className="absolute top-full start-0 pt-2 w-[760px] lg:w-[860px] xl:w-[920px] z-50 animate-fadeIn">
                <div className="doc-card rounded-2xl shadow-2xl border border-doc-brass/30 bg-white dark:bg-slate-900 overflow-hidden">
                  {/* Mega Menu Top Banner */}
                  <div className="px-5 py-2.5 bg-[#FAF9F6] dark:bg-slate-800/60 border-b border-slate-200/80 dark:border-slate-800 flex items-center justify-between text-xs">
                    <div className="flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                      <span className="font-mono font-bold uppercase tracking-wider text-doc-ink dark:text-slate-200">
                        {t('All 22 Civic Service Categories', 'تمام 22 سرکاری شعبہ جات')}
                      </span>
                    </div>
                    <span className="text-[11px] font-mono text-doc-brass dark:text-amber-300 font-bold">
                      {t('Verified 2026 Directory', 'مصدقہ 2026 ڈائریکٹری')}
                    </span>
                  </div>

                  {/* 4 Balanced Category Columns */}
                  <div className="p-5 grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
                    {[
                      {
                        titleEn: 'Identity & Travel',
                        titleUr: 'شناخت و سفر',
                        ids: ['nadra', 'passport', 'overseas', 'hajj-umrah', 'certificates'],
                      },
                      {
                        titleEn: 'Money, Land & Agriculture',
                        titleUr: 'ٹیکس، زراعت و جائیداد',
                        ids: ['tax', 'finance', 'business', 'property', 'loans', 'agriculture'],
                      },
                      {
                        titleEn: 'Utilities, Tech & Postal',
                        titleUr: 'یوٹیلیٹی، ٹیک و ڈاک',
                        ids: ['bills', 'mobile-pta', 'pakistan-post', 'jobs', 'education'],
                      },
                      {
                        titleEn: 'Civic, Health & Safety',
                        titleUr: 'شہری، صحت و تحفظ',
                        ids: ['family-registration', 'welfare', 'health', 'legal', 'traffic', 'alerts'],
                      },
                    ].map((group, gIdx) => (
                      <div key={gIdx} className="space-y-2">
                        <h4 className="text-[11px] font-mono font-bold uppercase tracking-wider text-doc-brass border-b border-slate-100 dark:border-slate-800 pb-1 flex items-center justify-between">
                          <span>{t(group.titleEn, group.titleUr)}</span>
                          <span className="text-[10px] text-slate-400 font-normal">({group.ids.length})</span>
                        </h4>
                        <div className="space-y-1">
                          {group.ids.map((id) => {
                            const cat = CATEGORIES.find((c) => c.id === id);
                            if (!cat) return null;
                            return (
                              <Link
                                key={cat.id}
                                href={`/${cat.slug}`}
                                onClick={() => setDropdownOpen(false)}
                                className="flex items-center gap-2 p-1.5 rounded-lg hover:bg-[#FAF9F6] dark:hover:bg-slate-800 transition text-xs font-serif font-semibold text-slate-800 dark:text-slate-200 group border border-transparent hover:border-slate-200/60 dark:hover:border-slate-700"
                              >
                                <div
                                  className="w-6 h-6 rounded-md flex items-center justify-center shrink-0 transition-transform group-hover:scale-110"
                                  style={{
                                    backgroundColor: `${cat.accentColor}18`,
                                    color: cat.accentColor,
                                  }}
                                >
                                  {getCategoryIcon(cat.iconName, 'w-3.5 h-3.5')}
                                </div>
                                <span className="truncate group-hover:text-doc-brass dark:group-hover:text-amber-300 transition-colors">
                                  {t(cat.nameEn, cat.nameUr)}
                                </span>
                              </Link>
                            );
                          })}
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Mega Menu Footer Actions */}
                  <div className="px-5 py-2.5 bg-slate-50 dark:bg-slate-800/80 border-t border-slate-200/80 dark:border-slate-800 flex flex-wrap items-center justify-between text-xs gap-3 font-sans">
                    <div className="flex items-center gap-4 text-slate-600 dark:text-slate-300">
                      <Link
                        href="/bills/utility-bill-checker-2026"
                        onClick={() => setDropdownOpen(false)}
                        className="hover:text-doc-brass font-medium flex items-center gap-1"
                      >
                        <Zap className="w-3 h-3 text-amber-500" />
                        <span>{t('Utility Bill Checker', 'بجلی و گیس بل چیکر')}</span>
                      </Link>
                      <Link
                        href="/tracker"
                        onClick={() => setDropdownOpen(false)}
                        className="hover:text-doc-brass font-medium flex items-center gap-1"
                      >
                        <ShieldCheck className="w-3 h-3 text-emerald-500" />
                        <span>{t('Unified Application Tracker', 'درخواست ٹریکنگ پورٹل')}</span>
                      </Link>
                    </div>

                    <Link
                      href="/sitemap"
                      onClick={() => setDropdownOpen(false)}
                      className="font-bold text-doc-brass hover:text-amber-600 dark:hover:text-amber-300 flex items-center gap-1 group/link"
                    >
                      <span>{t(`View Complete Sitemap (${TOTAL_LIVE_GUIDES} Guides)`, 'مکمل سائٹ میپ دیکھیں')}</span>
                      <ArrowRight className="w-3.5 h-3.5 rtl:rotate-180 transition-transform group-hover/link:translate-x-0.5" />
                    </Link>
                  </div>
                </div>
              </div>
            )}
          </div>

          {CATEGORIES.slice(0, 4).map((cat) => (
            <Link
              key={cat.id}
              href={`/${cat.slug}`}
              className="px-3 py-2 rounded-lg text-sm font-medium text-slate-700 dark:text-slate-300 hover:text-amber-800 dark:hover:text-amber-300 transition"
            >
              {t(cat.nameEn, cat.nameUr)}
            </Link>
          ))}
        </nav>

        {/* Right Action Icons */}
        <div className="flex items-center gap-2">
          {/* Live Search Trigger Button */}
          <button
            onClick={onOpenSearch}
            className="flex items-center gap-2 min-h-[44px] px-3.5 py-2 rounded-xl bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-doc-paper border border-doc-brass/40 text-xs font-medium transition shadow-xs active:scale-95"
            aria-label="Open search dialog"
          >
            <Search className="w-4 h-4 text-doc-brass" />
            <span className="hidden sm:inline-block font-sans">
              {t('Search guide...', 'تلاش کریں...', 'Search guide...')}
            </span>
            <kbd className="hidden lg:inline-block px-1.5 py-0.5 text-[10px] font-mono bg-doc-paper dark:bg-slate-900 border rounded text-slate-500">
              ⌘K
            </kbd>
          </button>

          {/* Dark Mode Toggle */}
          <button
            onClick={toggleDarkMode}
            className="w-11 h-11 min-h-[44px] min-w-[44px] flex items-center justify-center rounded-xl text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-800 transition active:scale-95"
            aria-label="Toggle dark theme"
          >
            {isDarkMode ? <Sun className="w-5 h-5 text-amber-400" /> : <Moon className="w-5 h-5 text-doc-ink" />}
          </button>

          {/* Mobile Hamburger Toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden w-11 h-11 min-h-[44px] min-w-[44px] flex items-center justify-center rounded-xl text-doc-ink dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-800 transition active:scale-95"
            aria-label="Toggle mobile menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden doc-card border-t border-doc-brass/30 px-4 pt-3 pb-6 space-y-4 animate-slideDown max-h-[80vh] overflow-y-auto">
          <div className="space-y-3">
            {[
              {
                titleEn: 'Identity & Travel',
                titleUr: 'شناخت و سفر',
                ids: ['nadra', 'passport', 'overseas', 'hajj-umrah', 'certificates'],
              },
              {
                titleEn: 'Money, Land & Agriculture',
                titleUr: 'ٹیکس، زراعت و جائیداد',
                ids: ['tax', 'finance', 'business', 'property', 'loans', 'agriculture'],
              },
              {
                titleEn: 'Utilities, Tech & Postal',
                titleUr: 'یوٹیلیٹی، ٹیک و ڈاک',
                ids: ['bills', 'mobile-pta', 'pakistan-post', 'jobs', 'education'],
              },
              {
                titleEn: 'Civic, Health & Safety',
                titleUr: 'شہری، صحت و تحفظ',
                ids: ['family-registration', 'welfare', 'health', 'legal', 'traffic', 'alerts'],
              },
            ].map((group, gIdx) => (
              <div key={gIdx} className="space-y-1.5">
                <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-doc-brass block px-1">
                  {t(group.titleEn, group.titleUr)}
                </span>
                <div className="grid grid-cols-2 gap-1.5">
                  {group.ids.map((id) => {
                    const cat = CATEGORIES.find((c) => c.id === id);
                    if (!cat) return null;
                    return (
                      <Link
                        key={cat.id}
                        href={`/${cat.slug}`}
                        onClick={() => setMobileMenuOpen(false)}
                        className="flex items-center gap-2 p-2 rounded-xl bg-doc-paper dark:bg-slate-800/80 hover:bg-white transition"
                      >
                        <div
                          className="w-5 h-5 rounded-md flex items-center justify-center shrink-0"
                          style={{
                            backgroundColor: `${cat.accentColor}20`,
                            color: cat.accentColor,
                          }}
                        >
                          {getCategoryIcon(cat.iconName, 'w-3 h-3')}
                        </div>
                        <span className="text-xs font-bold font-serif text-slate-800 dark:text-slate-200 truncate">
                          {t(cat.nameEn, cat.nameUr)}
                        </span>
                      </Link>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>

          <div className="pt-3 border-t border-doc-brass/20 space-y-3">
            <div className="flex items-center justify-between text-xs">
              <span className="font-mono font-bold text-doc-brass uppercase">{t('Language:', 'زبان:', 'Zaban:')}</span>
              <div className="flex items-center gap-1 bg-slate-900/80 p-1 rounded-lg border border-doc-brass/30">
                <button
                  onClick={() => setLanguage('en')}
                  className={`px-2 py-1 text-[11px] font-bold rounded transition ${
                    language === 'en' ? 'bg-doc-brass text-doc-ink shadow-sm' : 'text-slate-400 hover:text-white'
                  }`}
                >
                  English
                </button>
                <button
                  onClick={() => setLanguage('ur')}
                  className={`px-2 py-1 text-[11px] font-bold rounded font-serif transition ${
                    language === 'ur' ? 'bg-doc-brass text-doc-ink shadow-sm' : 'text-slate-400 hover:text-white'
                  }`}
                >
                  اردو
                </button>
                <button
                  onClick={() => setLanguage('roman')}
                  className={`px-2 py-1 text-[11px] font-bold rounded transition ${
                    language === 'roman' ? 'bg-doc-brass text-doc-ink shadow-sm' : 'text-slate-400 hover:text-white'
                  }`}
                >
                  Roman
                </button>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between text-xs text-slate-600 dark:text-slate-300 gap-2">
              <Link href="/about" onClick={() => setMobileMenuOpen(false)}>
                {t('About Us', 'ہمارے بارے میں')}
              </Link>
              <Link href="/how-we-verify" onClick={() => setMobileMenuOpen(false)}>
                {t('Methodology', 'طریقہ کار')}
              </Link>
              <Link href="/disclaimer" onClick={() => setMobileMenuOpen(false)}>
                {t('Disclaimer', 'دستبرداری')}
              </Link>
              <Link href="/contact" onClick={() => setMobileMenuOpen(false)}>
                {t('Contact', 'رابطہ')}
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
