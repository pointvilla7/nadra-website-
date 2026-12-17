'use client';

import React from 'react';
import { ShieldCheck } from 'lucide-react';
import { useLanguage } from '@/lib/context/LanguageContext';
import { Breadcrumbs } from '@/components/Breadcrumbs';

export default function PrivacyPage() {
  const { t } = useLanguage();
  const breadcrumbs = [{ nameEn: 'Privacy Policy', nameUr: 'پرائیویسی پالیسی' }];

  return (
    <div className="space-y-8 animate-fadeIn max-w-4xl mx-auto text-slate-800 dark:text-slate-200">
      <Breadcrumbs items={breadcrumbs} />

      <header className="rounded-3xl glass-card border border-emerald-500/30 p-8 space-y-3 bg-gradient-to-br from-slate-900 to-emerald-950 text-white">
        <ShieldCheck className="w-8 h-8 text-emerald-400" />
        <h1 className="text-3xl font-extrabold">{t('Privacy Policy', 'پرائیویسی پالیسی')}</h1>
        <p className="text-xs text-slate-300">Last Updated: December 17, 2026</p>
      </header>

      <div className="glass-card rounded-2xl p-6 md:p-8 border border-slate-200 dark:border-slate-800 space-y-5 text-sm leading-relaxed">
        <h2 className="text-lg font-bold text-slate-900 dark:text-white">1. Information Collection</h2>
        <p>
          PakistanInfoHub.com does not require user registration and never asks for or stores CNIC numbers, mobile numbers, bank details, or other personally identifiable information (PII) to read public information guides. Any reference numbers entered in interactive calculators or lookup helpers remain client-side or are routed directly to official portals.
        </p>

        <h2 className="text-lg font-bold text-slate-900 dark:text-white">2. Analytics &amp; Cookies</h2>
        <p>
          We use Google Analytics 4 (GA4) and privacy-first Cloudflare Web Analytics to understand aggregate site traffic, page performance, and mobile usability. No personal identity or financial data is stored by Pakistan Info Hub.
        </p>

        <h2 className="text-lg font-bold text-slate-900 dark:text-white">3. Google AdSense &amp; Third-Party Advertising Cookies</h2>
        <p>
          We display non-intrusive advertisements served by Google AdSense and certified advertising partners. Third-party vendors, including Google, use cookies (such as the DoubleClick/DART cookie) to serve ads based on a user&apos;s prior visits to this website or other websites on the internet.
        </p>
        <p>
          Users may opt out of personalized advertising at any time by visiting{' '}
          <a href="https://adssettings.google.com/" target="_blank" rel="noopener noreferrer" className="text-emerald-600 dark:text-emerald-400 underline font-medium">
            Google Ads Settings
          </a>{' '}
          or by visiting{' '}
          <a href="https://www.aboutads.info/choices/" target="_blank" rel="noopener noreferrer" className="text-emerald-600 dark:text-emerald-400 underline font-medium">
            aboutads.info/choices
          </a>.
        </p>

        <h2 className="text-lg font-bold text-slate-900 dark:text-white">4. Contact &amp; Privacy Inquiries</h2>
        <p>
          If you have questions about this Privacy Policy or wish to request a correction, email our editorial desk at{' '}
          <a href="mailto:pakistaninfohub1@gmail.com" className="text-emerald-600 dark:text-emerald-400 underline font-medium">
            pakistaninfohub1@gmail.com
          </a>.
        </p>
      </div>
    </div>
  );
}
