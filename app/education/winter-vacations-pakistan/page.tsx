import type { Metadata } from 'next';
import Link from 'next/link';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { DirectAnswerBox } from '@/components/DirectAnswerBox';
import { AdPlacementZone } from '@/components/AdPlacementZone';
import { WhatsAppChannelCTA } from '@/components/WhatsAppChannelCTA';
import {
  Calendar,
  MapPin,
  AlertTriangle,
  CheckCircle2,
  HelpCircle,
  ExternalLink,
  ArrowRight,
  School,
  CloudFog,
} from 'lucide-react';

export const metadata: Metadata = {
  title: 'Winter Vacations 2026–27 in Pakistan: Punjab, Sindh, KP & Islamabad Dates',
  description:
    'Official 2026–27 school winter vacation dates for Punjab (SED), Sindh (SELD), Khyber Pakhtunkhwa (Summer & Winter zones), Islamabad (FDE/PEIRA), and Balochistan.',
  keywords: [
    'winter vacations 2026 2027 pakistan',
    'punjab school winter holidays 2026',
    'sindh winter vacation notification 2026',
    'kpk winter holidays 2026 2027',
    'islamabad school winter break fde',
    'school reopening date january 2027 pakistan',
  ],
  openGraph: {
    title: 'Winter Vacations 2026–27 in Pakistan: Province-Wise School Dates',
    description:
      'Verified 2026–27 winter break notifications for Punjab, Sindh, KP, Islamabad, and Balochistan public and private schools, plus reopening dates.',
    url: 'https://www.pakistaninfohub.com/education/winter-vacations-pakistan',
    type: 'article',
    images: [{ url: 'https://www.pakistaninfohub.com/og-default.jpg', width: 1200, height: 630 }],
  },
  alternates: {
    canonical: 'https://www.pakistaninfohub.com/education/winter-vacations-pakistan',
  },
};

const FAQS = [
  {
    q: 'When do winter vacations 2026–27 start and end in Punjab schools?',
    a: 'According to the Punjab School Education Department (SED) notification, winter vacations run from Thursday, December 24, 2026, through Friday, January 15, 2027, with regular classes scheduled to resume on Monday, January 18, 2027 across public and private schools.',
  },
  {
    q: 'What are the winter holiday dates for Sindh and Karachi schools in 2026–27?',
    a: 'The Sindh School Education and Literacy Department (SELD) notified a 16-day winter break from Saturday, December 19, 2026, to Sunday, January 3, 2027. Schools across Karachi, Hyderabad, and interior Sindh reopen on Monday, January 4, 2027.',
  },
  {
    q: 'Why does Khyber Pakhtunkhwa have two different winter vacation schedules?',
    a: 'KP divides districts by climate. Plain/summer-zone districts (Peshawar, Mardan, Swabi, Charsadda, D.I. Khan) observe winter holidays from January 1 to January 15, 2027, whereas cold/hilly winter-zone districts (Swat, Chitral, Dir, Malakand, Kohistan) close from December 16, 2026, to February 28, 2027.',
  },
  {
    q: 'What are the winter vacation dates for Islamabad (FDE and PEIRA) schools?',
    a: 'Both the Federal Directorate of Education (FDE) and PEIRA notified winter vacations in Islamabad Capital Territory from Friday, December 25, 2026, to Friday, January 1, 2027, with schools reopening on Monday, January 4, 2027.',
  },
  {
    q: 'Do private schools have to follow the provincial winter vacation notification?',
    a: 'Yes. Provincial education departments and PEIRA issue notifications covering both public and private institutions. District Education Authorities can penalize private schools that open during notified closure dates, though parents should confirm any fog-related timing updates directly with their school.',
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
          name: 'Winter Vacations 2026–27 in Pakistan',
          item: 'https://www.pakistaninfohub.com/education/winter-vacations-pakistan',
        },
      ],
    },
    {
      '@type': 'Article',
      headline: 'Winter Vacations 2026–27 in Pakistan: Punjab, Sindh, KP, Balochistan & Islamabad Dates',
      description:
        'Province-wise school winter vacation schedule for 2026–27 across Punjab, Sindh, Khyber Pakhtunkhwa, Islamabad, and Balochistan.',
      datePublished: '2026-12-18',
      dateModified: '2026-12-18',
      author: { '@type': 'Organization', name: 'Pakistan Info Hub', url: 'https://www.pakistaninfohub.com' },
      publisher: { '@type': 'Organization', name: 'Pakistan Info Hub', url: 'https://www.pakistaninfohub.com' },
      mainEntityOfPage: 'https://www.pakistaninfohub.com/education/winter-vacations-pakistan',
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

export default function WinterVacationsPakistanPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-10">
        <Breadcrumbs
          items={[
            { nameEn: 'Education & BISE', nameUr: 'تعلیم و امتحانات', url: '/education' },
            { nameEn: 'Winter Vacations 2026–27', nameUr: 'موسم سرما کی تعطیلات 2026-27' },
          ]}
        />

        <header className="space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 text-blue-700 dark:text-blue-300 border border-blue-500/20 text-xs font-mono font-bold">
            <Calendar className="w-3.5 h-3.5" />
            <span>UPDATED DECEMBER 2026 • OFFICIAL NOTIFICATIONS</span>
          </div>

          <h1 className="text-3xl sm:text-4xl font-serif font-extrabold text-doc-ink dark:text-white leading-tight">
            Winter Vacations 2026–27 in Pakistan: Punjab, Sindh, KP &amp; Islamabad Schedule
          </h1>

          <DirectAnswerBox
            answerEn="For winter 2026–27, Punjab schools close from December 24, 2026 to January 15, 2027 (reopening January 18). Sindh closes December 19, 2026 to January 3, 2027. Islamabad closes December 25, 2026 to January 1, 2027. KP splits into plain zones (Jan 1–15) and hilly winter zones (Dec 16–Feb 28)."
            answerUr="موسم سرما 2026-27 کے لیے پنجاب کے سکول 24 دسمبر سے 15 جنوری تک بند رہیں گے (دوبارہ کھلنے کی تاریخ 18 جنوری 2027)۔ سندھ میں چھٹیاں 19 دسمبر سے 3 جنوری اور اسلام آباد میں 25 دسمبر سے 1 جنوری تک ہوں گی۔"
          />
        </header>

        <AdPlacementZone slotId="article-top" format="horizontal" />

        {/* Province-wise Schedule Table */}
        <section className="doc-card p-6 sm:p-8 rounded-2xl border border-slate-200 dark:border-slate-800 space-y-5">
          <div className="flex items-center gap-2.5">
            <School className="w-5 h-5 text-doc-brass" />
            <h2 className="text-xl sm:text-2xl font-serif font-bold text-doc-ink dark:text-white">
              What Are the Official 2026–27 Winter Vacation Dates by Province?
            </h2>
          </div>

          <p className="text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed font-sans">
            Pakistan does not follow a single federal school holiday calendar. Each provincial education department—and the federal regulator in Islamabad—issues its own notification based on local cold waves, dense fog, and snowfall in northern valleys. Here is the confirmed 2026–27 breakdown:
          </p>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs sm:text-sm font-sans">
              <thead>
                <tr className="bg-slate-100 dark:bg-slate-800/80 text-doc-ink dark:text-white border-b border-slate-200 dark:border-slate-700">
                  <th className="p-3 font-bold">Province / Region</th>
                  <th className="p-3 font-bold">Authority</th>
                  <th className="p-3 font-bold">Vacation Dates</th>
                  <th className="p-3 font-bold">Reopening Date</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 dark:divide-slate-800 text-slate-700 dark:text-slate-300">
                <tr>
                  <td className="p-3 font-semibold">Punjab (All Districts)</td>
                  <td className="p-3">SED Punjab</td>
                  <td className="p-3">Dec 24, 2026 – Jan 15, 2027</td>
                  <td className="p-3 font-medium">Mon, Jan 18, 2027</td>
                </tr>
                <tr>
                  <td className="p-3 font-semibold">Sindh (Karachi &amp; Interior)</td>
                  <td className="p-3">SELD Sindh</td>
                  <td className="p-3">Dec 19, 2026 – Jan 3, 2027</td>
                  <td className="p-3 font-medium">Mon, Jan 4, 2027</td>
                </tr>
                <tr>
                  <td className="p-3 font-semibold">Islamabad (Public &amp; Private)</td>
                  <td className="p-3">FDE &amp; PEIRA</td>
                  <td className="p-3">Dec 25, 2026 – Jan 1, 2027</td>
                  <td className="p-3 font-medium">Mon, Jan 4, 2027</td>
                </tr>
                <tr>
                  <td className="p-3 font-semibold">KP — Plain / Summer Zone</td>
                  <td className="p-3">E&amp;SED KP</td>
                  <td className="p-3">Jan 1, 2027 – Jan 15, 2027</td>
                  <td className="p-3 font-medium">Mon, Jan 18, 2027</td>
                </tr>
                <tr>
                  <td className="p-3 font-semibold">KP — Hilly / Winter Zone</td>
                  <td className="p-3">E&amp;SED KP</td>
                  <td className="p-3">Dec 16, 2026 – Feb 28, 2027</td>
                  <td className="p-3 font-medium">Mon, Mar 1, 2027</td>
                </tr>
                <tr>
                  <td className="p-3 font-semibold">Balochistan (Cold vs Warm Zones)</td>
                  <td className="p-3">Secondary Ed. Dept</td>
                  <td className="p-3">Zone-based (Dec–Feb in cold divisions)</td>
                  <td className="p-3 font-medium">Confirm district notice</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* Practical Context */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="doc-card p-6 rounded-2xl border border-slate-200 dark:border-slate-800 space-y-3">
            <div className="flex items-center gap-2 text-doc-ink dark:text-white font-serif font-bold text-lg">
              <CloudFog className="w-5 h-5 text-amber-500" />
              <h3>Punjab Fog &amp; Reopening Adjustments</h3>
            </div>
            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed font-sans">
              In central and southern Punjab—especially Lahore, Gujranwala, Faisalabad, Sahiwal, and Multan—heavy January fog often pushes morning temperatures near freezing. Even after schools reopen on January 18, 2027, District Education Authorities sometimes shift morning opening bells from 8:00 AM to 8:45 AM or 9:00 AM for the first two weeks. Always check your school&apos;s official WhatsApp broadcast or the SED Punjab website on Sunday evening before the reopening Monday.
            </p>
          </div>

          <div className="doc-card p-6 rounded-2xl border border-slate-200 dark:border-slate-800 space-y-3">
            <div className="flex items-center gap-2 text-doc-ink dark:text-white font-serif font-bold text-lg">
              <MapPin className="w-5 h-5 text-emerald-500" />
              <h3>KP &amp; Balochistan Dual-Zone Rules</h3>
            </div>
            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed font-sans">
              Parents in KP and Balochistan sometimes confuse plain-area and snowfall-area notifications. In KP, Peshawar, Mardan, Charsadda, Swabi, Nowshera, Kohat, and D.I. Khan fall in the summer/plain zone (two-week January break), while Swat, Upper/Lower Dir, Chitral, Shangla, Kohistan, and snowy tehsils observe the long December-to-February winter break. Balochistan uses a similar cold-zone (Quetta, Ziarat, Kalat, Pishin) versus warm-zone (Gwadar, Turbat, Sibi) split.
            </p>
          </div>
        </section>

        {/* Board Exam Students Tip */}
        <section className="p-6 rounded-2xl bg-amber-50 dark:bg-amber-950/20 border border-amber-300/60 space-y-3">
          <div className="flex items-center gap-2 text-amber-900 dark:text-amber-200 font-serif font-bold text-lg">
            <AlertTriangle className="w-5 h-5 text-amber-600" />
            <h3>Important Note for Class 9, 10, 11 &amp; 12 Board Candidates</h3>
          </div>
          <p className="text-sm text-amber-900/90 dark:text-amber-100/90 leading-relaxed font-sans">
            Winter vacation dates apply to regular classroom teaching, <strong>not</strong> to BISE admission deadlines. If you are a private or regular candidate appearing in the 2027 Matric or Inter annual exams, Punjab BISEs and FBISE admission windows (single, double, and triple fee dates) fall right inside December 2026 and early January 2027. Check our{' '}
            <Link href="/education/matric-inter-exam-schedule" className="underline font-semibold">
              Matric &amp; Inter 2027 Admission Schedule Guide
            </Link>{' '}
            so you do not miss your challan due date while schools are closed.
          </p>
        </section>

        {/* Related Education Guides */}
        <section className="space-y-4">
          <h2 className="text-xl font-serif font-bold text-doc-ink dark:text-white">Related Education Guides</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {[
              {
                title: 'Matric & Inter Exams 2027 Schedule',
                desc: 'Single, double, and triple fee dates for Punjab BISEs and FBISE.',
                href: '/education/matric-inter-exam-schedule',
              },
              {
                title: 'BISE Result Check Hub (All Boards)',
                desc: 'Official portals, SMS codes, and gazette lookup for 9th–12th.',
                href: '/education/bise-result-check',
              },
              {
                title: '40% Passing Marks Rule 2026–27',
                desc: 'Updated SSC and HSSC passing percentage and grading policy.',
                href: '/education/matric-40-percent-passing-marks-rule-2026',
              },
            ].map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="doc-card p-4 rounded-xl border border-slate-200 dark:border-slate-800 hover:border-doc-brass transition space-y-1.5 group"
              >
                <div className="flex items-center justify-between">
                  <span className="font-serif font-bold text-sm text-doc-ink dark:text-white group-hover:text-doc-brass">
                    {item.title}
                  </span>
                  <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-doc-brass" />
                </div>
                <p className="text-xs text-slate-500 dark:text-slate-400">{item.desc}</p>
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
            <a href="https://schools.punjab.gov.pk/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 hover:text-doc-seal">
              <ExternalLink className="w-3 h-3" /> SED Punjab (schools.punjab.gov.pk)
            </a>
            <a href="https://sindheducation.gov.pk/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 hover:text-doc-seal">
              <ExternalLink className="w-3 h-3" /> SELD Sindh (sindheducation.gov.pk)
            </a>
            <a href="https://fde.gov.pk/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 hover:text-doc-seal">
              <ExternalLink className="w-3 h-3" /> FDE Islamabad (fde.gov.pk)
            </a>
          </div>
          <p className="flex items-start gap-1.5 pt-1">
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
            <span>
              PakistanInfoHub is an independent public-service guide. Always confirm any sudden fog-related extensions with your school administration or provincial education department.
            </span>
          </p>
        </section>
      </div>
    </>
  );
}
