import type { Metadata } from 'next';
import Link from 'next/link';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { DirectAnswerBox } from '@/components/DirectAnswerBox';
import { AdPlacementZone } from '@/components/AdPlacementZone';
import { WhatsAppChannelCTA } from '@/components/WhatsAppChannelCTA';
import {
  Calendar,
  FileText,
  AlertTriangle,
  CheckCircle2,
  HelpCircle,
  ExternalLink,
  ArrowRight,
  GraduationCap,
} from 'lucide-react';

export const metadata: Metadata = {
  title: 'Matric & Inter Exams 2027 Admission Schedule & Date Sheet (BISE & FBISE)',
  description:
    '2027 Matric (SSC) and Inter (HSSC) 1st Annual exam dates, single/double/triple admission fee deadlines for all 9 Punjab BISEs and FBISE Islamabad.',
  keywords: [
    'matric exam 2027 admission schedule',
    'bise punjab matric date sheet 2027',
    'fbise ssc annual exam 2027 fee dates',
    '9th 10th class admission form 2027',
    'inter exam 2027 schedule pakistan',
  ],
  openGraph: {
    title: 'Matric & Inter Annual Exams 2027 Admission Schedule & Date Sheet Guide',
    description:
      'Verified December 2026 admission fee deadlines and tentative exam dates for Punjab Boards (PBCC) and Federal Board (FBISE) 2027 exams.',
    url: 'https://www.pakistaninfohub.com/education/matric-inter-exam-schedule',
    type: 'article',
    images: [{ url: 'https://www.pakistaninfohub.com/og-default.jpg', width: 1200, height: 630 }],
  },
  alternates: {
    canonical: 'https://www.pakistaninfohub.com/education/matric-inter-exam-schedule',
  },
};

const FAQS = [
  {
    q: 'When do Matric (SSC) 2027 annual exams start in Punjab and FBISE?',
    a: 'Under the Punjab Boards Committee of Chairpersons (PBCC) schedule, Matric (SSC Part-II) 1st Annual 2027 exams across all 9 Punjab BISEs start on March 16, 2027. FBISE Islamabad SSC exams are tentatively scheduled to begin around March 18, 2027.',
  },
  {
    q: 'What are the single, double, and triple fee deadlines for Punjab BISE Matric 2027?',
    a: 'For all 9 Punjab boards (Lahore, Rawalpindi, Faisalabad, Multan, Gujranwala, Sargodha, Bahawalpur, Sahiwal, D.G. Khan), the extended single-fee deadline is December 21, 2026, double fee runs from December 22 to December 28, 2026, and triple fee runs from December 29, 2026 to January 11, 2027.',
  },
  {
    q: 'What are the FBISE Islamabad SSC 2027 admission fee deadlines?',
    a: 'FBISE Islamabad accepts normal/single-fee SSC admission forms up to December 28, 2026, double fee from December 29, 2026 to January 4, 2027, and triple fee from January 5 to January 11, 2027.',
  },
  {
    q: 'When are Intermediate (11th & 12th / HSSC) 2027 schedules and date sheets issued?',
    a: 'BISEs announce HSSC Part-I and Part-II admission schedules after SSC registration closes, and Intermediate annual exams typically take place in May and June 2027 after Matric papers wrap up. Exact date sheets are released 3 to 4 weeks before the first paper.',
  },
  {
    q: 'Can private candidates submit their BISE admission challan online?',
    a: 'Yes. Regular students submit forms through their schools, while private candidates fill out the online admission form on their respective BISE portal, print the bank challan, pay at designated branches (HBL, ABL, MCB, or 1Link/ePay where enabled), and upload or submit the paid slip before the deadline.',
  },
];

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.pakistaninfohub.com' },
        { '@type': 'ListItem', position: 2, name: 'Education', item: 'https://www.pakistaninfohub.com/education' },
        {
          '@type': 'ListItem',
          position: 3,
          name: 'Matric & Inter Exams 2027 Schedule',
          item: 'https://www.pakistaninfohub.com/education/matric-inter-exam-schedule',
        },
      ],
    },
    {
      '@type': 'Article',
      headline: 'Matric & Inter Annual Exams 2027 Admission Schedule & Date Sheet Guide',
      description:
        'Single, double, and triple fee admission timelines and exam start dates for 2027 SSC and HSSC annual examinations across Pakistan.',
      datePublished: '2026-12-18',
      dateModified: '2026-12-18',
      author: { '@type': 'Organization', name: 'Pakistan Info Hub', url: 'https://www.pakistaninfohub.com' },
      publisher: { '@type': 'Organization', name: 'Pakistan Info Hub', url: 'https://www.pakistaninfohub.com' },
      mainEntityOfPage: 'https://www.pakistaninfohub.com/education/matric-inter-exam-schedule',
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

export default function MatricInterExamSchedulePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-10">
        <Breadcrumbs
          items={[
            { nameEn: 'Education & BISE', nameUr: 'تعلیم و امتحانات', url: '/education' },
            { nameEn: 'Matric & Inter 2027 Schedule', nameUr: 'میٹرک و انٹر امتحانات 2027' },
          ]}
        />

        <header className="space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border border-emerald-500/20 text-xs font-mono font-bold">
            <GraduationCap className="w-3.5 h-3.5" />
            <span>UPDATED DECEMBER 2026 • PBCC &amp; FBISE SCHEDULES</span>
          </div>

          <h1 className="text-3xl sm:text-4xl font-serif font-extrabold text-doc-ink dark:text-white leading-tight">
            Matric &amp; Inter Annual Exams 2027 Admission Schedule &amp; Date Sheet Guide
          </h1>

          <DirectAnswerBox
            answerEn="Punjab BISE Matric (SSC) 2027 exams begin March 16, 2027: single fee closes December 21, 2026, double fee December 28, 2026, and triple fee January 11, 2027. FBISE SSC 2027 starts tentatively March 18, 2027, with single fee open until December 28, 2026. Inter (HSSC) schedules follow in spring."
            answerUr="پنجاب بورڈز کے تحت میٹرک (SSC) سالانہ امتحانات 16 مارچ 2027 سے شروع ہوں گے؛ سنگل فیس کی آخری تاریخ 21 دسمبر، ڈبل فیس 28 دسمبر اور ٹرپل فیس 11 جنوری 2027 ہے۔ فیڈرل بورڈ (FBISE) میں سنگل فیس 28 دسمبر 2026 تک جمع ہو گی۔"
          />
        </header>

        <AdPlacementZone slotId="article-top" format="horizontal" />

        {/* Fee Deadlines Table */}
        <section className="doc-card p-6 sm:p-8 rounded-2xl border border-slate-200 dark:border-slate-800 space-y-5">
          <div className="flex items-center gap-2.5">
            <Calendar className="w-5 h-5 text-doc-brass" />
            <h2 className="text-xl sm:text-2xl font-serif font-bold text-doc-ink dark:text-white">
              What Are the 2027 BISE &amp; FBISE Admission Fee Deadlines?
            </h2>
          </div>

          <p className="text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed font-sans">
            Every December, bank counters outside BISE offices get crowded right before the single-fee cutoff. Submitting your form two or three days early saves you double or triple late fees and avoids portal timeouts on the final evening.
          </p>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs sm:text-sm font-sans">
              <thead>
                <tr className="bg-slate-100 dark:bg-slate-800/80 text-doc-ink dark:text-white border-b border-slate-200 dark:border-slate-700">
                  <th className="p-3 font-bold">Board / Authority</th>
                  <th className="p-3 font-bold">Single Fee</th>
                  <th className="p-3 font-bold">Double Fee</th>
                  <th className="p-3 font-bold">Triple Fee</th>
                  <th className="p-3 font-bold">Exam Start Date</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 dark:divide-slate-800 text-slate-700 dark:text-slate-300">
                <tr>
                  <td className="p-3 font-semibold">All 9 Punjab BISEs (SSC 2027)</td>
                  <td className="p-3">Up to Dec 21, 2026</td>
                  <td className="p-3">Dec 22 – Dec 28, 2026</td>
                  <td className="p-3">Dec 29, 2026 – Jan 11, 2027</td>
                  <td className="p-3 font-medium">March 16, 2027 (Result: Jul 20)</td>
                </tr>
                <tr>
                  <td className="p-3 font-semibold">FBISE Islamabad (SSC 2027)</td>
                  <td className="p-3">Up to Dec 28, 2026</td>
                  <td className="p-3">Dec 29, 2026 – Jan 4, 2027</td>
                  <td className="p-3">Jan 5 – Jan 11, 2027</td>
                  <td className="p-3 font-medium">Tentative March 18, 2027</td>
                </tr>
                <tr>
                  <td className="p-3 font-semibold">Sindh, KP &amp; Balochistan BISEs</td>
                  <td className="p-3" colSpan={3}>
                    Individual board circulars vary (typically Dec–Jan for SSC; Feb–Mar for HSSC)
                  </td>
                  <td className="p-3 font-medium">March–May 2027 (Board-wise)</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* Practical Submission Checklist */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="doc-card p-6 rounded-2xl border border-slate-200 dark:border-slate-800 space-y-3">
            <div className="flex items-center gap-2 text-doc-ink dark:text-white font-serif font-bold text-lg">
              <FileText className="w-5 h-5 text-doc-brass" />
              <h3>How Private &amp; Regular Students Submit Forms</h3>
            </div>
            <ul className="space-y-2 text-sm text-slate-600 dark:text-slate-300 font-sans list-disc pl-5">
              <li><strong>Regular Candidates:</strong> Your school or college generates the group batch return and collects the BISE fee before the internal deadline (usually 3–4 days earlier than the board cutoff).</li>
              <li><strong>Private Candidates:</strong> Apply on your board&apos;s online admission portal, print the bank challan, pay at an authorized branch (HBL, ABL, MCB, or 1Link), and verify the paid status online.</li>
              <li><strong>Subject &amp; Medium Check:</strong> Double-check your elective subjects (Biology vs Computer Science), Urdu/English medium, and B-Form/CNIC spelling before locking the form—corrections after roll number slip issuance cost extra.</li>
            </ul>
          </div>

          <div className="doc-card p-6 rounded-2xl border border-slate-200 dark:border-slate-800 space-y-3">
            <div className="flex items-center gap-2 text-doc-ink dark:text-white font-serif font-bold text-lg">
              <AlertTriangle className="w-5 h-5 text-amber-500" />
              <h3>When Are Date Sheets &amp; Roll Number Slips Issued?</h3>
            </div>
            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed font-sans">
              Boards normally publish the official Matric date sheet 3 to 4 weeks before the first paper (around mid-to-late February 2027), followed by practical exam dates. Roll number slips go live 10 to 14 days before the exam. Regular students collect stamped slips from their school, while private candidates download them directly from their board portal using their form number or B-Form.
            </p>
            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed font-sans">
              Remember that the{' '}
              <Link href="/education/matric-40-percent-passing-marks-rule-2026" className="underline font-semibold text-doc-seal dark:text-amber-300">
                40% minimum passing marks rule
              </Link>{' '}
              applies across Pakistani boards—plan your revision accordingly.
            </p>
          </div>
        </section>

        {/* Board Portals Cross-Links */}
        <section className="space-y-4">
          <h2 className="text-xl font-serif font-bold text-doc-ink dark:text-white">
            Board-Specific Portals, Result Checks &amp; Rechecking Guides
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs font-sans">
            {[
              { label: 'All BISE Result Hub', href: '/education/bise-result-check' },
              { label: 'BISE Lahore', href: '/education/bise-lahore-result' },
              { label: 'BISE Rawalpindi', href: '/education/bise-rawalpindi-result' },
              { label: 'FBISE Islamabad', href: '/education/fbise-federal-board-result' },
              { label: 'BISE Faisalabad', href: '/education/bise-faisalabad-result' },
              { label: 'BISE Multan', href: '/education/bise-multan-result' },
              { label: 'BISE Peshawar', href: '/education/bise-peshawar-result' },
              { label: 'Winter Vacations 2026–27', href: '/education/winter-vacations-pakistan' },
            ].map((b) => (
              <Link
                key={b.href}
                href={b.href}
                className="doc-card p-3.5 rounded-xl border border-slate-200 dark:border-slate-800 hover:border-doc-brass flex items-center justify-between font-semibold text-doc-ink dark:text-white group"
              >
                <span>{b.label}</span>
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
            <a href="https://www.fbise.edu.pk/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 hover:text-doc-seal">
              <ExternalLink className="w-3 h-3" /> FBISE Islamabad (fbise.edu.pk)
            </a>
            <a href="https://www.biselahore.com/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 hover:text-doc-seal">
              <ExternalLink className="w-3 h-3" /> BISE Lahore (biselahore.com)
            </a>
            <a href="https://biserawalpindi.edu.pk/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 hover:text-doc-seal">
              <ExternalLink className="w-3 h-3" /> BISE Rawalpindi (biserawalpindi.edu.pk)
            </a>
          </div>
          <p className="flex items-start gap-1.5 pt-1">
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
            <span>
              PakistanInfoHub is an independent educational guide. Always verify final challan amounts and exam center updates on your respective BISE portal.
            </span>
          </p>
        </section>
      </div>
    </>
  );
}
