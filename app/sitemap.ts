import fs from 'fs';
import path from 'path';
import { MetadataRoute } from 'next';
import { ARTICLES } from '@/lib/data/articles';
import { CATEGORIES } from '@/lib/data/categories';
import { AUTHORS } from '@/lib/data/authors';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://www.pakistaninfohub.com';

  // Set of all article paths to guarantee no double-listing between static and dynamic articles
  const articlePathSet = new Set(Object.values(ARTICLES).map((art) => art.fullPath));

  // Static standalone pages, hubs, calculators, and board result pages that are NOT part of ARTICLES
  const rawStaticRoutes = [
    '',
    '/about',
    '/how-we-verify',
    '/editorial-team',
    '/tracker',
    '/education/bise-result-check',
    '/education/winter-vacations-pakistan',
    '/education/matric-inter-exam-schedule',
    '/welfare/bisp-8171-fake-sms-scam-alert',
    '/education/bise-lahore-result',
    '/education/bise-faisalabad-result',
    '/education/bise-rawalpindi-result',
    '/education/bise-sargodha-result',
    '/education/bise-multan-result',
    '/education/bise-sahiwal-result',
    '/education/fbise-federal-board-result',
    '/education/bise-peshawar-result',
    '/education/bise-abbottabad-result',
    '/education/bise-dikhan-result',
    '/education/bise-hyderabad-result',
    '/education/bbise-quetta-result',
    '/passport/urgent-passport-fee-and-time-in-pakistan-2026',
    '/traffic/driving-license-status-check-online-2026',
    '/traffic/international-driving-permit-pakistan-2026',
    '/traffic/vehicle-ownership-transfer-online-punjab-2026',
    '/traffic/mtmis-token-tax-check-online-punjab-karachi-islamabad-2026',
    '/property/government-employee-housing-schemes-pakistan-2026',
    '/property/apni-zameen-apna-ghar-punjab-free-plot-scheme-2026',
    '/loans/cm-punjab-e-taxi-scheme-eligibility-apply-2026',
    '/education/cm-punjab-tabeer-program-2026',
    '/property/property-tax-online-check-pay-2026',
    '/jobs/verified-govt-jobs-sources-avoid-scams-2026',
    '/jobs/fbr-jobs-syllabus-past-papers-test-prep-2026',
    '/traffic/punjab-excise-vehicle-verification-2026',
    '/traffic/sindh-excise-vehicle-verification-2026',
    '/traffic/islamabad-vehicle-verification-2026',
    '/legal/pakistan-court-case-status-check-online-2026',
    '/education/hec-degree-attestation-new-blockchain-system-2026',
    '/education/ibcc-matric-intermediate-attestation-guide-2026',
    '/welfare/pessi-sessi-vs-eobi-difference-registration-2026',
    '/overseas/overseas-pakistanis-voting-rights-current-status-2026',
    '/health/sehat-card-hospital-list-lahore-2026',
    '/tax/income-tax-on-salary-slabs-calculator-pakistan-2026',
    '/tax/foreign-remittance-tax-pakistan-overseas-2026',
    '/education/pm-laptop-scheme-2026-eligibility-status-check',
    '/nadra/senior-citizen-card-pakistan-explained-2026',
    '/nadra/pta-sim-check-how-many-sims-on-cnic-2026',
    '/nadra/voter-registration-check-cnic-ecp-2026',
    '/traffic/arms-license-renewal-punjab-online-2026',
    '/legal/right-to-information-act-pakistan-how-to-file-2026',
    '/legal/consumer-court-complaint-how-to-file-pakistan-2026',
    '/legal/anti-encroachment-complaint-tribunal-pakistan-2026',
    '/legal/suthra-punjab-anti-littering-squad-fines-explained-2026',
    '/legal/tenant-police-verification-online-2026',
    '/legal/how-to-get-fir-copy-online-pakistan-2026',
    '/legal/cybercrime-complaint-nccia-guide-2026',
    '/legal/women-protection-domestic-violence-helplines-pakistan-2026',
    '/welfare/ehsaas-rashan-riayat-program-8123-2026',
    '/bills/roshan-gharana-solar-panel-scheme-punjab-2026',
    '/bills/petrol-relief-scheme-100-rupees-registration-2026',
    '/pakistan-post',
    '/finance',
    '/finance/roshan-digital-account-2026-eligibility-apply',
    '/finance/currency-exchange-rate-pakistan-open-market-interbank-2026',
    '/agriculture/cm-punjab-kissan-card-registration-eligibility-2026',
    '/offices/locator',
    '/alerts/subscribe',
    '/alerts/manage',
    '/contact',
    '/privacy',
    '/terms',
    '/disclaimer',
  ];

  // Strictly filter out any route that already exists in ARTICLES
  const staticPages = rawStaticRoutes
    .filter((route) => !articlePathSet.has(route))
    .map((route) => ({
      url: `${baseUrl}${route}`,
      lastModified: new Date('2026-08-22'),
      changeFrequency: 'weekly' as const,
      priority: route === '' ? 1.0 : (route.includes('/') ? 0.9 : 0.6),
    }));

  const categoryPages = CATEGORIES.map((cat) => ({
    url: `${baseUrl}/${cat.slug}`,
    lastModified: new Date('2026-08-20'),
    changeFrequency: 'daily' as const,
    priority: 0.9,
  }));

  const authorPages = Object.keys(AUTHORS).map((slug) => ({
    url: `${baseUrl}/authors/${slug}`,
    lastModified: new Date('2026-08-20'),
    changeFrequency: 'monthly' as const,
    priority: 0.7,
  }));

  const articlePages = Object.values(ARTICLES).map((art) => {
    const verifiedDate = art.lastVerified ? new Date(art.lastVerified) : new Date('2026-08-20');
    const safeDate = !isNaN(verifiedDate.getTime()) ? verifiedDate : new Date('2026-08-20');

    return {
      url: `${baseUrl}${art.fullPath}`,
      lastModified: safeDate,
      changeFrequency: 'weekly' as const,
      priority: 0.85,
    };
  });

  // Strict validator: ensure ONLY genuine content pages are admitted (no system files, assets, or technical endpoints)
  const EXCLUDED_EXTENSIONS = /\.(xml|json|webmanifest|woff2?|ttf|eot|png|jpg|jpeg|gif|webp|svg|ico|txt|map)$/i;
  const EXCLUDED_PREFIXES = /^\/(_next|api|opengraph-image|twitter-image|icon|apple-icon|favicon|manifest|site\.webmanifest|sitemap|sw\.js)/i;

  const isValidContentUrl = (fullUrl: string): boolean => {
    try {
      const pathname = new URL(fullUrl).pathname;
      if (EXCLUDED_EXTENSIONS.test(pathname)) return false;
      if (EXCLUDED_PREFIXES.test(pathname)) return false;
      return true;
    } catch {
      return false;
    }
  };

  // Consolidate into a unique Map keyed by URL to ensure zero duplicate entries and no technical/system files
  const sitemapMap = new Map<string, MetadataRoute.Sitemap[number]>();
  for (const page of [...staticPages, ...categoryPages, ...authorPages, ...articlePages]) {
    if (isValidContentUrl(page.url) && !sitemapMap.has(page.url)) {
      sitemapMap.set(page.url, page);
    }
  }

  // Build-time guard: throw if any sitemap URL matches a redirect source in next.config.mjs
  try {
    const cfgPath = path.join(process.cwd(), 'next.config.mjs');
    if (fs.existsSync(cfgPath)) {
      const cfg = fs.readFileSync(cfgPath, 'utf8');
      const redirectSources = new Set<string>();
      const sourceRe = /source:\s*['"]([^'"]+)['"]/g;
      let m: RegExpExecArray | null;
      while ((m = sourceRe.exec(cfg)) !== null) {
        if (!m[1].includes(':') && !m[1].includes('*')) {
          redirectSources.add(m[1]);
        }
      }
      const urls = Array.from(sitemapMap.keys());
      for (let i = 0; i < urls.length; i++) {
        const pathname = new URL(urls[i]).pathname;
        if (redirectSources.has(pathname)) {
          throw new Error(`Sitemap build guard failed: ${pathname} is a redirect source in next.config.mjs`);
        }
      }
    }
  } catch (err) {
    if (err instanceof Error && err.message.startsWith('Sitemap build guard failed:')) {
      throw err;
    }
  }

  return Array.from(sitemapMap.values());
}
