import type { Metadata } from 'next';
import dynamic from 'next/dynamic';
import Link from 'next/link';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { DirectAnswerBox } from '@/components/DirectAnswerBox';
import { VerifiedBadge } from '@/components/VerifiedBadge';
import { InteractiveToolBadge } from '@/components/InteractiveToolBadge';
import { AdPlacementZone } from '@/components/AdPlacementZone';
import { WhatsAppChannelCTA } from '@/components/WhatsAppChannelCTA';
import { FAQAccordionVisual } from '@/components/visuals/FAQAccordionVisual';
import { BISE_BOARDS } from '@/lib/data/biseBoards';
import {
  BookOpen,
  ExternalLink,
  ShieldCheck,
  ArrowRight,
  MapPin,
} from 'lucide-react';

export const metadata: Metadata = {
  title: 'BISE Result Check Online (9th, 10th, 11th & 12th) — All Pakistan Boards',
  description:
    'Check Matric (9th/10th) and Intermediate (11th/12th) results across all Pakistani BISE boards with verified portals, SMS shortcodes, helplines & rechecking fees.',
  openGraph: {
    title: 'BISE Result Check Online (9th, 10th, 11th & 12th) — All Pakistan Boards',
    description:
      'Verified official portals, SMS shortcodes, and helplines for Punjab, Federal (FBISE), KP, Sindh, Balochistan, and AJK boards.',
    url: 'https://www.pakistaninfohub.com/education/bise-result-check',
  },
  alternates: {
    canonical: 'https://www.pakistaninfohub.com/education/bise-result-check',
  },
};

const BISEResultHelper = dynamic(
  () => import('@/components/BISEResultHelper').then((m) => ({ default: m.BISEResultHelper })),
  { ssr: false, loading: () => <div className="h-[460px] rounded-2xl bg-slate-100 dark:bg-slate-800 animate-pulse" /> }
);

const FOLDED_BOARDS = [
  {
    name: 'BISE Gujranwala',
    region: 'Gujranwala, Sialkot, Gujrat, Narowal, Mandi Bahauddin, Hafizabad',
    portal: 'https://www.bisegrw.edu.pk/',
    sms: '800299 (Send Roll No.)',
    helpline: '055-9200751 / 055-9200752',
    rechecking: 'PKR 1,200/paper within 15 days (HBL/1Bill)',
  },
  {
    name: 'BISE Bahawalpur',
    region: 'Bahawalpur, Bahawalnagar, Rahim Yar Khan',
    portal: 'https://www.bisebwp.edu.pk/',
    sms: '800298 (Send Roll No.)',
    helpline: '062-9255246 / 062-9255247',
    rechecking: 'PKR 1,000/paper within 15 days',
  },
  {
    name: 'AJK BISE Mirpur',
    region: 'All 10 districts of Azad Jammu & Kashmir',
    portal: 'https://ajkbise.net/',
    sms: '5050 (Check ajkbise.net for session format)',
    helpline: '05827-960028 / 05827-960030',
    rechecking: 'PKR 1,000/paper within 15 days',
  },
  {
    name: 'BISE Kohat & BISE Bannu',
    region: 'Kohat, Karak, Hangu, Kurram, Orakzai, Bannu, Lakki Marwat, North Waziristan',
    portal: 'https://www.bisekt.edu.pk/',
    sms: '9818 (KP Boards shortcode)',
    helpline: '0922-554619 / 0922-554620',
    rechecking: 'PKR 1,000/paper within 15 days',
  },
  {
    name: 'BISE Malakand',
    region: 'Malakand, Lower Dir, Upper Dir, Bajaur',
    portal: 'https://www.bisemalakand.edu.pk/',
    sms: '8333 / 9818 (Verify on bisemalakand.edu.pk)',
    helpline: '0932-452528 / 0932-452529',
    rechecking: 'PKR 1,000/paper within 15 days',
  },
  {
    name: 'BSEK Karachi & Sindh Boards (Mirpurkhas / SBA)',
    region: 'Karachi (BSEK), Mirpurkhas, Umerkot, Tharparkar, Shaheed Benazirabad (Nawabshah)',
    portal: 'https://bsek.edu.pk/ (Karachi) · bisempk.edu.pk · bisesba.edu.pk',
    sms: '8583 (BSEK [Roll No.] for Karachi; Roll No. for others)',
    helpline: '0311-1333447 (BSEK WhatsApp) / 0333-9206444',
    rechecking: 'PKR 1,000–1,500/paper scrutiny within 10–15 days',
  },
  {
    name: 'BISE Sukkur',
    region: 'Sukkur, Khairpur, Ghotki',
    portal: 'https://www.bisesuksindh.edu.pk/',
    sms: '8583 (Send Roll No.)',
    helpline: '071-9310623 / 071-9310624',
    rechecking: 'PKR 1,000/paper scrutiny within 15 days',
  },
  {
    name: 'BISE Larkana',
    region: 'Larkana, Kamber-Shahdadkot, Shikarpur, Jacobabad, Kashmore, Dadu (part)',
    portal: 'https://biselrk.edu.pk/',
    sms: '8583 (Send Roll No.)',
    helpline: '074-9410531 / 074-9410532',
    rechecking: 'PKR 1,000/paper scrutiny within 15 days',
  },
];

const HUB_FAQS = [
  {
    questionEn: 'How can I check my BISE Matric or Inter result without internet?',
    questionUr: 'انٹرنیٹ کے بغیر میٹرک یا انٹر رزلٹ کیسے چیک کریں؟',
    answerEn: 'Send your roll number via SMS to your board shortcode (e.g., 800291 Lahore, 800240 Faisalabad, 800296 Rawalpindi, 5050 FBISE with FB prefix, 9818 KP boards, 8583 Sindh boards). Keep PKR 5+ regular SIM balance.',
  },
  {
    questionEn: 'What are the official Punjab BISE SMS codes?',
    questionUr: 'پنجاب کے تمام تعلیمی بورڈز کے SMS کوڈز کیا ہیں؟',
    answerEn: 'Lahore 800291, Faisalabad 800240, Rawalpindi 800296, Sargodha 800290, Multan 800293, Sahiwal 800292, Gujranwala 800299, and Bahawalpur 800298.',
  },
  {
    questionEn: 'What is the new 40% passing marks rule across Pakistani boards?',
    questionUr: 'پاکستانی تعلیمی بورڈز میں 40 فیصد پاسنگ مارکس کا نیا قانون کیا ہے؟',
    answerEn: 'Under IBCC national reforms, Pakistani boards are transitioning from the 33% threshold to 40% minimum passing marks per subject and a 10-tier grading scale (FBISE enforced 40% from SSC-I/HSSC-I 2026).',
  },
  {
    questionEn: 'How many days do I have to apply for BISE paper rechecking?',
    questionUr: 'پیپر ری چیکنگ کے لیے کتنے دن کے اندر درخواست دی جا سکتی ہے؟',
    answerEn: 'Most provincial boards allow 15 calendar days from result declaration (10–15 days in Sindh; 20–30 days at FBISE). Rechecking verifies unmarked pages and arithmetic totals.',
  },
  {
    questionEn: 'Does PakistanInfoHub store my roll number or fetch live results?',
    questionUr: 'کیا پاکستان انفو ہب میرا رول نمبر محفوظ کرتا ہے؟',
    answerEn: 'No. We never store roll numbers, CNICs, or phone numbers; our helper links route you directly to each board’s official server.',
  },
];

export default function BiseResultCheckHubPage() {
  const breadcrumbs = [
    { nameEn: 'Education', nameUr: 'تعلیم', url: '/education' },
    { nameEn: 'BISE Result Check', nameUr: 'بورڈ رزلٹ چیک' },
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
        ],
      },
      {
        '@type': 'Article',
        headline: 'BISE Result Check Online (9th, 10th, 11th & 12th) — All Pakistan Boards',
        description: 'Unified evergreen hub for checking Matric and Intermediate results across all Pakistani BISE boards.',
        author: { '@type': 'Organization', name: 'Pakistan Info Hub', url: 'https://www.pakistaninfohub.com' },
        publisher: { '@type': 'Organization', name: 'Pakistan Info Hub', url: 'https://www.pakistaninfohub.com' },
        datePublished: '2026-09-02',
        dateModified: '2026-12-17',
        mainEntityOfPage: 'https://www.pakistaninfohub.com/education/bise-result-check',
      },
      {
        '@type': 'FAQPage',
        mainEntity: HUB_FAQS.map((f) => ({
          '@type': 'Question',
          name: f.questionEn,
          acceptedAnswer: { '@type': 'Answer', text: f.answerEn },
        })),
      },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <div className="space-y-10 max-w-5xl mx-auto animate-fadeIn">
        <Breadcrumbs items={breadcrumbs} />

        <header className="space-y-4">
          <div className="flex flex-wrap items-center gap-2">
            <InteractiveToolBadge labelEn="ALL PAKISTAN BISE HUB" labelUr="پاکستان تعلیمی بورڈز" variant="gold" />
            <VerifiedBadge />
            <span className="text-xs font-mono text-slate-500">Verified: December 17, 2026</span>
          </div>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-serif font-extrabold tracking-tight text-doc-ink dark:text-white">
            All Pakistan BISE Result Check (9th, 10th, 11th &amp; 12th)
            <span className="block text-doc-brass text-xl sm:text-2xl mt-1 font-bold">
              میٹرک اور انٹر رزلٹ چیک کرنے کا سرکاری پورٹل و ایس ایم ایس گائیڈ
            </span>
          </h1>
          <p className="text-base text-slate-600 dark:text-slate-300 max-w-3xl leading-relaxed font-sans">
            On result mornings, fake lookalike websites flood search results while official BISE servers slow down under peak traffic. Use this unified hub to jump straight to your board’s verified portal, check marks offline via official SMS shortcodes, or open your board’s complete Matric &amp; Inter guide.
          </p>
        </header>

        <DirectAnswerBox
          topicTitleEn="Quick Answer: Check Any Pakistani Board Result"
          topicTitleUr="کسی بھی بورڈ کا رزلٹ چیک کرنے کا فوری طریقہ"
          answerEn="Select your board below to open its official result portal, or send your roll number via SMS to your board shortcode (Lahore 800291, Faisalabad 800240, Rawalpindi 800296, Multan 800293, FBISE FB [Roll No] to 5050, KP 9818, Sindh 8583). Keep PKR 5+ regular SIM balance."
          answerUr="اپنے بورڈ کا آفیشل پورٹل منتخب کریں یا بورڈ کے سرکاری SMS کوڈ (لاہور 800291، فیصل آباد 800240، راولپنڈی 800296، فیڈرل 5050، کے پی 9818، سندھ 8583) پر رول نمبر بھیجیں۔"
        />

        <section aria-label="Interactive BISE Portal Helper">
          <BISEResultHelper />
        </section>

        {/* 12 Dedicated Evergreen Board Guides */}
        <section className="space-y-4">
          <h2 className="text-2xl font-serif font-bold text-doc-ink dark:text-white flex items-center gap-2">
            <BookOpen className="w-6 h-6 text-doc-brass" />
            <span>Major Board Guides (9th, 10th, 11th &amp; 12th)</span>
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {Object.values(BISE_BOARDS).map((b) => (
              <Link
                key={b.slug}
                href={`/education/${b.slug}`}
                className="p-4 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-doc-brass transition flex flex-col justify-between gap-2 shadow-xs"
              >
                <div>
                  <div className="text-base font-serif font-bold text-doc-ink dark:text-white">{b.nameEn}</div>
                  <div className="text-xs text-slate-500">{b.regionLabel} &bull; {b.districtsEn.slice(0, 3).join(', ')}</div>
                </div>
                <div className="flex items-center justify-between text-[11px] font-mono font-bold text-doc-seal pt-2 border-t border-slate-100 dark:border-slate-800">
                  <span>SMS: {b.smsCode}</span>
                  <span className="inline-flex items-center gap-1">Open Guide <ArrowRight className="w-3 h-3" /></span>
                </div>
              </Link>
            ))}
          </div>
        </section>

        <AdPlacementZone format="horizontal" />

        {/* 8 Regional Boards Folded Into the Hub */}
        <section className="space-y-4">
          <h2 className="text-2xl font-serif font-bold text-doc-ink dark:text-white flex items-center gap-2">
            <MapPin className="w-6 h-6 text-doc-seal" />
            <span>Regional Boards Directory (Gujranwala, Bahawalpur, AJK, KP &amp; Sindh)</span>
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-300 font-sans">
            Verified portals, SMS shortcodes, helplines, and rechecking rules for regional boards across Punjab, AJK, Khyber Pakhtunkhwa, and Sindh:
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {FOLDED_BOARDS.map((fb) => (
              <div key={fb.name} className="p-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-2 text-xs font-sans">
                <h3 className="text-base font-serif font-bold text-doc-ink dark:text-white">{fb.name}</h3>
                <p className="text-slate-600 dark:text-slate-400"><strong>Jurisdiction:</strong> {fb.region}</p>
                <p className="text-slate-600 dark:text-slate-400"><strong>Official Portal:</strong> <span className="font-mono text-doc-seal">{fb.portal}</span></p>
                <p className="text-slate-600 dark:text-slate-400"><strong>SMS Code:</strong> <span className="font-mono font-bold">{fb.sms}</span></p>
                <p className="text-slate-600 dark:text-slate-400"><strong>Helpline:</strong> <span className="font-mono">{fb.helpline}</span></p>
                <p className="text-slate-600 dark:text-slate-400"><strong>Rechecking:</strong> {fb.rechecking}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Cross-links to Related Education Guides */}
        <section className="p-5 rounded-2xl border border-doc-brass/40 bg-amber-500/10 dark:bg-amber-950/30 space-y-3">
          <h2 className="text-lg font-serif font-bold text-doc-ink dark:text-white">Related Education &amp; Attestation Guides</h2>
          <div className="flex flex-wrap gap-2.5 text-xs font-mono">
            <Link href="/education/bise-paper-rechecking-procedure" className="px-3 py-2 rounded-lg bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 hover:border-doc-brass">
              BISE Paper Rechecking Procedure
            </Link>
            <Link href="/education/matric-40-percent-passing-marks-rule-2026" className="px-3 py-2 rounded-lg bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 hover:border-doc-brass">
              40% Passing Marks &amp; 10-Tier Grading
            </Link>
            <Link href="/education/ibcc-matric-intermediate-attestation-guide-2026" className="px-3 py-2 rounded-lg bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 hover:border-doc-brass">
              IBCC Matric &amp; Inter Attestation
            </Link>
            <Link href="/education/mdcat-result-medical-college-merit-admission-2026" className="px-3 py-2 rounded-lg bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 hover:border-doc-brass">
              MDCAT Merit &amp; Admission Guide
            </Link>
          </div>
        </section>

        <FAQAccordionVisual
          titleEn="BISE Result Check FAQs"
          titleUr="بورڈ رزلٹ سے متعلق اہم سوالات"
          subtitleEn="Answers for SMS codes, 40% passing marks, rechecking, and official portals"
          subtitleUr="ایس ایم ایس کوڈز، پاسنگ مارکس اور ری چیکنگ کے سوالات"
          items={HUB_FAQS}
        />

        <WhatsAppChannelCTA />

        <footer className="text-xs text-slate-500 border-t border-slate-200 dark:border-slate-800 pt-6 flex items-start gap-2">
          <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
          <p>
            <strong>Disclaimer:</strong> PakistanInfoHub is an independent educational guide and is not affiliated with any BISE, FBISE, or IBCC authority. Always verify official marksheets on your board&apos;s official `.edu.pk` or `.com` portal.
          </p>
        </footer>
      </div>
    </>
  );
}
