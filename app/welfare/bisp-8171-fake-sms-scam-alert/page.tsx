import type { Metadata } from 'next';
import Link from 'next/link';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { DirectAnswerBox } from '@/components/DirectAnswerBox';
import { AdPlacementZone } from '@/components/AdPlacementZone';
import { WhatsAppChannelCTA } from '@/components/WhatsAppChannelCTA';
import {
  ShieldAlert,
  CheckCircle2,
  AlertTriangle,
  PhoneCall,
  HelpCircle,
  ExternalLink,
  ArrowRight,
  MessageSquareWarning,
} from 'lucide-react';

export const metadata: Metadata = {
  title: 'BISP 8171 Fake SMS & Scam Alert Guide 2026–27: Verify Real Messages',
  description:
    'How to spot fake BISP 8171 SMS, WhatsApp links, and agent deduction scams in Pakistan. Official 8171 rules, BISP helpline 0800-26477, and FIA Cyber Crime 1991 reporting.',
  keywords: [
    'bisp 8171 fake sms alert',
    '8171 real vs fake message',
    'bisp scam complaint number',
    'benazir income support fraud report fia',
    '8171 official sms code pakistan',
  ],
  openGraph: {
    title: 'BISP 8171 Fake SMS & Scam Alert Guide: Official Verification Rules',
    description:
      'Protect your CNIC and Kafaalat installment from fake 8171 messages, WhatsApp links, and illegal deductions. Official BISP & FIA reporting steps.',
    url: 'https://www.pakistaninfohub.com/welfare/bisp-8171-fake-sms-scam-alert',
    type: 'article',
    images: [{ url: 'https://www.pakistaninfohub.com/og-default.jpg', width: 1200, height: 630 }],
  },
  alternates: {
    canonical: 'https://www.pakistaninfohub.com/welfare/bisp-8171-fake-sms-scam-alert',
  },
};

const FAQS = [
  {
    q: 'How do I know if a BISP 8171 SMS is real or fake?',
    a: 'Every genuine Benazir Income Support Programme (BISP) alert arrives strictly from the 4-digit short code 8171. Any message coming from an 11-digit mobile number (0300, 0321, 0345, etc.), a WhatsApp message, or a link asking you to pay a registration or verification fee is 100% fake.',
  },
  {
    q: 'Does BISP charge any fee for 8171 registration, survey, or installment release?',
    a: 'No. BISP registration, the Dynamic NSER survey at Tehsil offices, and 8171 SMS checks are completely free. You should also receive your full Kafaalat installment at the official payment center or biometric ATM without any agent cut.',
  },
  {
    q: 'What should I do if someone calls claiming to be a BISP officer asking for JazzCash or Easypaisa?',
    a: 'Hang up immediately. BISP officers never call from personal mobile numbers to ask for mobile wallet transfers, OTP codes, bank PINs, or "verification charges" to unlock a payment. Block the number and report it to BISP (0800-26477) and FIA Cyber Crime (1991).',
  },
  {
    q: 'Where can I safely check my BISP eligibility without falling for a fake website?',
    a: 'Only use the official government web portal at 8171.bisp.gov.pk or send your 13-digit CNIC (without dashes) to 8171 via SMS. Never enter your CNIC or phone number on third-party blogs, Facebook ads, or unofficial Android APKs.',
  },
  {
    q: 'How do I report a POS agent or retailer who deducts money from my BISP installment?',
    a: 'Insist on a printed biometric receipt showing the exact amount disbursed. If an agent deducts Rs 500 or Rs 1,000, call the BISP toll-free helpline 0800-26477 immediately with the agent ID, shop location, and your CNIC, or visit the nearest BISP Tehsil office.',
  },
];

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.pakistaninfohub.com' },
        { '@type': 'ListItem', position: 2, name: 'Social Welfare', item: 'https://www.pakistaninfohub.com/welfare' },
        {
          '@type': 'ListItem',
          position: 3,
          name: 'BISP 8171 Fake SMS & Scam Alert',
          item: 'https://www.pakistaninfohub.com/welfare/bisp-8171-fake-sms-scam-alert',
        },
      ],
    },
    {
      '@type': 'Article',
      headline: 'BISP 8171 Fake SMS & Scam Alert Guide: How to Spot Fraud Messages',
      description:
        'Official rules to distinguish real BISP 8171 messages from fake 11-digit SMS scams, plus BISP and FIA Cyber Crime reporting channels.',
      datePublished: '2026-12-18',
      dateModified: '2026-12-18',
      author: { '@type': 'Organization', name: 'Pakistan Info Hub', url: 'https://www.pakistaninfohub.com' },
      publisher: { '@type': 'Organization', name: 'Pakistan Info Hub', url: 'https://www.pakistaninfohub.com' },
      mainEntityOfPage: 'https://www.pakistaninfohub.com/welfare/bisp-8171-fake-sms-scam-alert',
    },
    {
      '@type': 'FAQPage',
      mainEntity: FAQS.map((f) => ({
        '@type': 'Question',
        name: f.q,
        acceptedAnswer: { '@type': 'Answer', text: f.a },
      })),
    },
  ],
};

export default function BispFakeSmsScamAlertPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-10">
        <Breadcrumbs
          items={[
            { nameEn: 'Social Welfare & BISP', nameUr: 'سماجی بہبود و بی آئی ایس پی', url: '/welfare' },
            { nameEn: 'BISP 8171 Scam Alert', nameUr: 'جعلی 8171 میسجز سے بچاؤ' },
          ]}
        />

        <header className="space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-500/10 text-red-700 dark:text-red-300 border border-red-500/20 text-xs font-mono font-bold">
            <ShieldAlert className="w-3.5 h-3.5" />
            <span>OFFICIAL SCAM WARNING • DECEMBER 2026</span>
          </div>

          <h1 className="text-3xl sm:text-4xl font-serif font-extrabold text-doc-ink dark:text-white leading-tight">
            BISP 8171 Fake SMS &amp; Scam Alert: How to Verify Real Messages
          </h1>

          <DirectAnswerBox
            answerEn="Official BISP messages arrive ONLY from short code 8171—never from 11-digit personal mobile numbers or WhatsApp. BISP never charges fees or asks for JazzCash/Easypaisa transfers. Verify eligibility solely at 8171.bisp.gov.pk, and report scams to BISP (0800-26477) or FIA Cyber Crime (1991)."
            answerUr="بی آئی ایس پی کے تمام سرکاری پیغامات صرف 8171 سے آتے ہیں، کسی 11 ہندسوں کے ذاتی موبائل نمبر یا واٹس ایپ سے نہیں۔ رجسٹریشن اور سروے بالکل مفت ہیں۔ فراڈ کی شکایت 0800-26477 یا ایف آئی اے 1991 پر درج کروائیں۔"
          />
        </header>

        <AdPlacementZone slotId="article-top" format="horizontal" />

        {/* Real 8171 vs Fake SMS Table */}
        <section className="doc-card p-6 sm:p-8 rounded-2xl border border-slate-200 dark:border-slate-800 space-y-5">
          <div className="flex items-center gap-2.5">
            <MessageSquareWarning className="w-5 h-5 text-doc-seal" />
            <h2 className="text-xl sm:text-2xl font-serif font-bold text-doc-ink dark:text-white">
              How Do Real 8171 Messages Differ from Fraudulent SMS &amp; WhatsApp Scams?
            </h2>
          </div>

          <p className="text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed font-sans">
            Whenever a new quarterly Kafaalat installment rolls out, scammers send thousands of fake text messages claiming your Rs 14,500 or Rs 25,000 relief grant is ready—and then ask you to send Rs 1,000 or Rs 2,500 as "tax" or "registration charges." Comparing the sender ID and request side by side makes fraud easy to spot:
          </p>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs sm:text-sm font-sans">
              <thead>
                <tr className="bg-slate-100 dark:bg-slate-800/80 text-doc-ink dark:text-white border-b border-slate-200 dark:border-slate-700">
                  <th className="p-3 font-bold">Check Point</th>
                  <th className="p-3 font-bold text-emerald-700 dark:text-emerald-300">Official BISP (Genuine)</th>
                  <th className="p-3 font-bold text-red-700 dark:text-red-300">Scam / Fake Message</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 dark:divide-slate-800 text-slate-700 dark:text-slate-300">
                <tr>
                  <td className="p-3 font-semibold">Sender Number</td>
                  <td className="p-3">Short code <strong>8171</strong> only</td>
                  <td className="p-3">11-digit mobile numbers (0300, 0301, 0345, etc.) or WhatsApp</td>
                </tr>
                <tr>
                  <td className="p-3 font-semibold">Web Portal Link</td>
                  <td className="p-3">Only <span className="font-mono">8171.bisp.gov.pk</span> or <span className="font-mono">bisp.gov.pk</span></td>
                  <td className="p-3">Shortened links, <span className="font-mono">.blogspot</span>, <span className="font-mono">.xyz</span>, or APK downloads</td>
                </tr>
                <tr>
                  <td className="p-3 font-semibold">Fee or Advance Payment</td>
                  <td className="p-3">100% Free (zero registration or survey fee)</td>
                  <td className="p-3">Asks for JazzCash / Easypaisa "verification" or "file fee"</td>
                </tr>
                <tr>
                  <td className="p-3 font-semibold">OTP / Wallet PIN</td>
                  <td className="p-3">Never asked via phone call or SMS</td>
                  <td className="p-3">Caller asks you to read out a 4/6-digit OTP code</td>
                </tr>
                <tr>
                  <td className="p-3 font-semibold">Cash Collection</td>
                  <td className="p-3">Biometric verification at authorized camp/ATM/bank</td>
                  <td className="p-3">Retailer demands Rs 500–1,000 cut before handing over cash</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* Common Scam Patterns */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="doc-card p-6 rounded-2xl border border-slate-200 dark:border-slate-800 space-y-3">
            <div className="flex items-center gap-2 text-doc-ink dark:text-white font-serif font-bold text-lg">
              <AlertTriangle className="w-5 h-5 text-amber-500" />
              <h3>Three Common BISP Scam Tricks</h3>
            </div>
            <ul className="space-y-2 text-sm text-slate-600 dark:text-slate-300 font-sans list-disc pl-5">
              <li><strong>Fake Approval SMS:</strong> A text from a normal mobile number saying "Congratulations, Rs 14,500 approved—call Inspector Tariq on 03XX-XXXXXXX." When you call, they demand mobile load or JazzCash before "releasing" the cash.</li>
              <li><strong>WhatsApp Form Links:</strong> Forwarded voice notes and links promising instant Rs 25,000 registration if you share your CNIC photo and forward the link to 10 WhatsApp groups.</li>
              <li><strong>Illegal POS Deductions:</strong> Dishonest retail agents telling elderly women that "bank tax" or "system fee" was cut from their installment.</li>
            </ul>
          </div>

          <div className="doc-card p-6 rounded-2xl border border-slate-200 dark:border-slate-800 space-y-3">
            <div className="flex items-center gap-2 text-doc-ink dark:text-white font-serif font-bold text-lg">
              <PhoneCall className="w-5 h-5 text-emerald-600" />
              <h3>How to Report BISP Fraud &amp; Fake Numbers</h3>
            </div>
            <ol className="space-y-2 text-sm text-slate-600 dark:text-slate-300 font-sans list-decimal pl-5">
              <li>Take a screenshot of the fake SMS or WhatsApp chat showing the sender&apos;s full phone number.</li>
              <li>Call the <strong>BISP Toll-Free Helpline: 0800-26477</strong> (Mon–Fri during working hours) to report agent deductions or impersonation.</li>
              <li>File a cyber fraud report with the <strong>FIA Cyber Crime Wing</strong> by calling <strong>1991</strong> or submitting evidence online at <span className="font-mono">complaint.fia.gov.pk</span>.</li>
              <li>For general spam SMS blocking, forward the scammer&apos;s number and message to PTA&apos;s anti-spam service (or block directly on your phone).</li>
            </ol>
          </div>
        </section>

        {/* Cross-Links to Official Welfare Guides */}
        <section className="space-y-4">
          <h2 className="text-xl font-serif font-bold text-doc-ink dark:text-white">Related BISP &amp; 8171 Guides</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs font-sans">
            {[
              { label: '8171 Web Portal Guide', href: '/welfare/8171-portal-guide' },
              { label: 'How to Register in BISP', href: '/welfare/bisp-how-to-register' },
              { label: 'BISP Payment Check Guide', href: '/welfare/bisp-payment-check' },
              { label: 'Kafaalat Amount & Schedule', href: '/welfare/kafaalat-amount-schedule' },
            ].map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="doc-card p-3.5 rounded-xl border border-slate-200 dark:border-slate-800 hover:border-doc-brass flex items-center justify-between font-semibold text-doc-ink dark:text-white group"
              >
                <span>{item.label}</span>
                <ArrowRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-doc-brass" />
              </Link>
            ))}
          </div>
        </section>

        {/* FAQs */}
        <section className="space-y-4">
          <h2 className="text-xl sm:text-2xl font-serif font-bold text-doc-ink dark:text-white flex items-center gap-2">
            <HelpCircle className="w-5 h-5 text-doc-brass" />
            <span>Frequently Asked Questions</span>
          </h2>
          <div className="space-y-3">
            {FAQS.map((faq) => (
              <div key={faq.q} className="doc-card p-5 rounded-xl border border-slate-200 dark:border-slate-800 space-y-1.5">
                <h3 className="font-serif font-bold text-base text-doc-ink dark:text-white">{faq.q}</h3>
                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed font-sans">{faq.a}</p>
              </div>
            ))}
          </div>
        </section>

        <WhatsAppChannelCTA />

        {/* Sources & Disclaimer */}
        <section className="border-t border-slate-200 dark:border-slate-800 pt-6 text-xs text-slate-500 space-y-2 font-sans">
          <p className="font-bold text-slate-700 dark:text-slate-300">Official Sources &amp; Editorial Note (December 2026):</p>
          <div className="flex flex-wrap gap-4">
            <a href="https://bisp.gov.pk/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 hover:text-doc-seal">
              <ExternalLink className="w-3 h-3" /> Benazir Income Support Programme (bisp.gov.pk)
            </a>
            <a href="https://8171.bisp.gov.pk/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 hover:text-doc-seal">
              <ExternalLink className="w-3 h-3" /> 8171 Official Web Portal (8171.bisp.gov.pk)
            </a>
            <a href="https://complaint.fia.gov.pk/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 hover:text-doc-seal">
              <ExternalLink className="w-3 h-3" /> FIA Cyber Crime Complaint Portal (complaint.fia.gov.pk)
            </a>
          </div>
          <p className="flex items-start gap-1.5 pt-1">
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
            <span>
              PakistanInfoHub is an independent informational portal and never collects CNIC numbers, phone numbers, or registration fees.
            </span>
          </p>
        </section>
      </div>
    </>
  );
}
