/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,

  // Compress responses (Gzip/Brotli via Next.js built-in)
  compress: true,

  // Disable X-Powered-By header (minor security + bandwidth)
  poweredByHeader: false,

  images: {
    // Prefer AVIF then WebP — best compression ratios
    formats: ['image/avif', 'image/webp'],
    // Reasonable sizes for responsive layout
    deviceSizes: [375, 640, 750, 828, 1080, 1200, 1920],
    imageSizes: [16, 32, 48, 64, 96, 128, 256],
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '**',
      },
    ],
    // Minimize re-optimization calls
    minimumCacheTTL: 31536000, // 1 year
  },

  async redirects() {
    return [
      // 0. Direct 1-hop apex redirect for retired URL (avoids 2-hop apex -> www -> target chain)
      {
        source: '/tax/how-to-file-income-tax-return-salaried-iris-2026',
        has: [
          {
            type: 'host',
            value: 'pakistaninfohub.com',
          },
        ],
        destination: 'https://www.pakistaninfohub.com/tax/income-tax-return-filing-guide',
        permanent: true,
      },
      // 1. Apex domain to www canonical redirect
      {
        source: '/:path*',
        has: [
          {
            type: 'host',
            value: 'pakistaninfohub.com',
          },
        ],
        destination: 'https://www.pakistaninfohub.com/:path*',
        permanent: true,
      },
      // 2. Legacy category root redirects (exact match, no trailing slash chain)
      {
        source: '/marriage-family',
        destination: '/family-registration',
        permanent: true,
      },
      {
        source: '/marriage-family/:slug+',
        destination: '/family-registration/:slug+',
        permanent: true,
      },
      {
        source: '/disaster-alerts',
        destination: '/alerts',
        permanent: true,
      },
      {
        source: '/disaster-alerts/:slug+',
        destination: '/alerts/:slug+',
        permanent: true,
      },
      // 3. Merged & Alias page redirects (1-hop direct to final live page)
      {
        source: '/education/hec-scholarships-pakistan-2026-eligibility-apply',
        destination: '/education/hec-scholarship-pakistan',
        permanent: true,
      },
      {
        source: '/banking',
        destination: '/finance',
        permanent: true,
      },
      {
        source: '/banking/:slug+',
        destination: '/finance/:slug+',
        permanent: true,
      },
      {
        source: '/passports',
        destination: '/passport',
        permanent: true,
      },
      {
        source: '/passports/:slug+',
        destination: '/passport/:slug+',
        permanent: true,
      },
      {
        source: '/vehicles',
        destination: '/traffic',
        permanent: true,
      },
      {
        source: '/vehicles/:slug+',
        destination: '/traffic/:slug+',
        permanent: true,
      },
      {
        source: '/employment/pessi-sessi-vs-eobi-difference-registration-2026',
        destination: '/welfare/pessi-sessi-vs-eobi-difference-registration-2026',
        permanent: true,
      },
      {
        source: '/legal/police-character-certificate-apply-online',
        destination: '/certificates/police-character-certificate-online-apply-2026',
        permanent: true,
      },
      {
        source: '/legal/police-character-certificate-online-punjab',
        destination: '/certificates/police-character-certificate-online-apply-2026',
        permanent: true,
      },
      {
        source: '/certificates/police-character-certificate-online-punjab',
        destination: '/certificates/police-character-certificate-online-apply-2026',
        permanent: true,
      },
      {
        source: '/health/sehat-card-eligibility-checker-2026',
        destination: '/health/sehat-card-eligibility-check-by-cnic',
        permanent: true,
      },
      {
        source: '/finance/withholding-tax-rates-filers-non-filers',
        destination: '/tax/withholding-tax-rates-filers-non-filers',
        permanent: true,
      },
      {
        source: '/finance/iban-validator-pakistan-2026',
        destination: '/finance/pakistan-iban-number-check-validator-2026',
        permanent: true,
      },
      {
        source: '/loans/government-loan-emi-calculator-2026',
        destination: '/loans/emi-calculator-2026',
        permanent: true,
      },
      {
        source: '/overseas/opf-membership-card-benefits-2026',
        destination: '/overseas/opf-scholarship-children-spouses-overseas-pakistanis-2026',
        permanent: true,
      },
      {
        source: '/certificates/domicile-certificate-online-apply-punjab-sindh-kp-2026',
        destination: '/certificates/domicile-certificate-apply-online',
        permanent: true,
      },
      {
        source: '/jobs/fpsc-online-apply-step-by-step',
        destination: '/jobs/fpsc-online-apply-procedure',
        permanent: true,
      },
      {
        source: '/business/secp-company-registration-online-guide-2026',
        destination: '/business/secp-company-registration-online-2026',
        permanent: true,
      },
      {
        source: '/certificates/birth-certificate-union-council-online-apply-2026',
        destination: '/certificates/birth-certificate-union-council-online',
        permanent: true,
      },
      {
        source: '/education/roll-number-slip-checker',
        destination: '/jobs/roll-number-slip-checker-2026',
        permanent: true,
      },
      {
        source: '/education/mdcat-aggregate-calculator-2026',
        destination: '/education/university-entry-test-guide-nust-fast-comsats-2026',
        permanent: true,
      },
      {
        source: '/hajj-umrah/hajj-eligibility-checker-2026',
        destination: '/hajj-umrah/hajj-application-eligibility-checker-2026',
        permanent: true,
      },
      {
        source: '/hajj-umrah/hajj-balloting-result-2026',
        destination: '/hajj-umrah/hajj-balloting-result-check-online',
        permanent: true,
      },
      {
        source: '/hajj-umrah/hajj-policy-2026-pakistan-application-guide',
        destination: '/hajj-umrah/hajj-registration-portal-pakistan-2026',
        permanent: true,
      },
      {
        source: '/family-registration/family-registration-certificate-frc-apply',
        destination: '/nadra/family-registration-certificate',
        permanent: true,
      },
      {
        source: '/nadra/family-registration-certificate-frc-apply',
        destination: '/nadra/family-registration-certificate',
        permanent: true,
      },
      // 4. Consolidated Utility Bills duplicate page redirects (Fix cannibalization)
      {
        source: '/bills/wasa-lahore-bill-check-online',
        destination: '/bills/lahore-water-sewerage-bill-guide-2026',
        permanent: true,
      },
      {
        source: '/bills/kwsc-karachi-water-bill-check',
        destination: '/bills/karachi-water-board-bill-guide-2026',
        permanent: true,
      },
      {
        source: '/bills/wasa-faisalabad-bill-check-online',
        destination: '/bills/faisalabad-water-bill-guide-2026',
        permanent: true,
      },
      {
        source: '/bills/kelectric-duplicate-bill',
        destination: '/bills/k-electric-duplicate-bill',
        permanent: true,
      },
      {
        source: '/utility-bill-checker-2026',
        destination: '/bills/utility-bill-checker-2026',
        permanent: true,
      },
      // 5. GSC 404 & Duplicate URL Resolution Redirects
      {
        source: '/property/property-tax-challan-online',
        destination: '/property/property-tax-online-check-pay-2026',
        permanent: true,
      },
      {
        source: '/welfare/bisp-online-registration-form',
        destination: '/welfare/bisp-how-to-register',
        permanent: true,
      },
      {
        source: '/nadra/b-form-frc-status-checker',
        destination: '/nadra/b-form-frc-status-check',
        permanent: true,
      },
      {
        source: '/nadra/tracking-id',
        destination: '/nadra/nadra-tracking-id-check-online-2026',
        permanent: true,
      },
      // 6. GSC Duplicate URL Merges (Phase 2)
      {
        source: '/tax/how-to-file-income-tax-return-salaried-iris-2026',
        destination: '/tax/income-tax-return-filing-guide',
        permanent: true,
      },
      {
        source: '/education/bise-rawalpindi-result-2026',
        destination: '/education/bise-rawalpindi-result',
        permanent: true,
      },
      {
        source: '/education/bise-faisalabad-result-2026',
        destination: '/education/bise-faisalabad-result',
        permanent: true,
      },
      {
        source: '/education/fbise-federal-board-result-2026',
        destination: '/education/fbise-federal-board-result',
        permanent: true,
      },
      {
        source: '/mobile-pta/imei-check-2026',
        destination: '/mobile-pta/pta-mobile-imei-check',
        permanent: true,
      },
      {
        source: '/mobile-pta/tax-calculator-2026',
        destination: '/mobile-pta/pta-mobile-tax-check-online',
        permanent: true,
      },
      {
        source: '/mobile-pta/how-to-register-phone-pta-dvs-online',
        destination: '/mobile-pta/pta-mobile-registration-guide-2026',
        permanent: true,
      },
      // 8. Task 10 BISE Evergreen Restructure
      {
        source: '/education/bise-result-check-2026',
        destination: '/education/bise-result-check',
        permanent: true,
      },
      {
        source: '/education/bise-result-checker-2026',
        destination: '/education/bise-result-check',
        permanent: true,
      },
      {
        source: '/education/9th-class-result-2026-lahore-board',
        destination: '/education/bise-lahore-result',
        permanent: true,
      },
      {
        source: '/education/bise-lahore-result-2026',
        destination: '/education/bise-lahore-result',
        permanent: true,
      },
      {
        source: '/education/9th-class-result-2026-faisalabad-board',
        destination: '/education/bise-faisalabad-result',
        permanent: true,
      },
      {
        source: '/education/9th-class-result-2026-rawalpindi-board',
        destination: '/education/bise-rawalpindi-result',
        permanent: true,
      },
      {
        source: '/education/9th-class-result-2026-sargodha-board',
        destination: '/education/bise-sargodha-result',
        permanent: true,
      },
      {
        source: '/education/9th-class-result-2026-multan-board',
        destination: '/education/bise-multan-result',
        permanent: true,
      },
      {
        source: '/education/9th-class-result-2026-sahiwal-board',
        destination: '/education/bise-sahiwal-result',
        permanent: true,
      },
      {
        source: '/education/9th-class-result-2026-federal-board',
        destination: '/education/fbise-federal-board-result',
        permanent: true,
      },
      {
        source: '/education/9th-class-result-2026-peshawar-board',
        destination: '/education/bise-peshawar-result',
        permanent: true,
      },
      {
        source: '/education/9th-class-result-2026-abbottabad-board',
        destination: '/education/bise-abbottabad-result',
        permanent: true,
      },
      {
        source: '/education/9th-class-result-2026-dikhan-board',
        destination: '/education/bise-dikhan-result',
        permanent: true,
      },
      {
        source: '/education/9th-class-result-2026-hyderabad-board',
        destination: '/education/bise-hyderabad-result',
        permanent: true,
      },
      {
        source: '/education/9th-class-result-2026-quetta-board',
        destination: '/education/bbise-quetta-result',
        permanent: true,
      },
      {
        source: '/education/9th-class-result-2026-gujranwala-board',
        destination: '/education/bise-result-check',
        permanent: true,
      },
      {
        source: '/education/9th-class-result-2026-bahawalpur-board',
        destination: '/education/bise-result-check',
        permanent: true,
      },
      {
        source: '/education/9th-class-result-2026-ajk-mirpur-board',
        destination: '/education/bise-result-check',
        permanent: true,
      },
      {
        source: '/education/9th-class-result-2026-kohat-bannu-board',
        destination: '/education/bise-result-check',
        permanent: true,
      },
      {
        source: '/education/9th-class-result-2026-malakand-board',
        destination: '/education/bise-result-check',
        permanent: true,
      },
      {
        source: '/education/9th-class-result-2026-sukkur-board',
        destination: '/education/bise-result-check',
        permanent: true,
      },
      {
        source: '/education/9th-class-result-2026-larkana-board',
        destination: '/education/bise-result-check',
        permanent: true,
      },
      {
        source: '/education/9th-class-result-2026-sindh-board-general',
        destination: '/education/bise-result-check',
        permanent: true,
      },
      // 7. Task 6 Duplicate-Cluster Consolidation Merges
      {
        source: '/loans/cm-punjab-kisan-card-apply-2026',
        destination: '/agriculture/cm-punjab-kissan-card-registration-eligibility-2026',
        permanent: true,
      },
      {
        source: '/welfare/kisan-card-punjab-apply-online',
        destination: '/agriculture/cm-punjab-kissan-card-registration-eligibility-2026',
        permanent: true,
      },
      {
        source: '/health/himmat-card-punjab-disabled-persons-apply-2026',
        destination: '/welfare/punjab-himmat-card-registration',
        permanent: true,
      },
      {
        source: '/welfare/sehat-card-eligibility-check',
        destination: '/health/sehat-card-eligibility-check-by-cnic',
        permanent: true,
      },
      {
        source: '/welfare/sehat-card-eligibility-checker-2026',
        destination: '/health/sehat-card-eligibility-check-by-cnic',
        permanent: true,
      },
      {
        source: '/certificates/succession-certificate-nadra-legal-heirs',
        destination: '/nadra/succession-certificate-online',
        permanent: true,
      },
      {
        source: '/legal/succession-certificate-legal-heir-nadra-2026',
        destination: '/nadra/succession-certificate-online',
        permanent: true,
      },
      {
        source: '/traffic/token-tax-calculator-2026',
        destination: '/traffic/token-tax-check',
        permanent: true,
      },
      {
        source: '/loans/pm-youth-loan-scheme',
        destination: '/loans/kamyab-jawan-program',
        permanent: true,
      },
      {
        source: '/loans/kamyab-jawan-pm-youth-loan-current-status-2026',
        destination: '/loans/kamyab-jawan-program',
        permanent: true,
      },
      {
        source: '/certificates/death-certificate-registration-process-2026',
        destination: '/certificates/death-certificate-registration-process',
        permanent: true,
      },
      {
        source: '/tax/fbr-active-taxpayer-status-helper-2026',
        destination: '/tax/fbr-filer-status-check-cnic',
        permanent: true,
      },
      {
        source: '/tax/fbr-active-taxpayer-atl-check-sim-block-2026',
        destination: '/tax/fbr-filer-status-check-cnic',
        permanent: true,
      },
      {
        source: '/tax/income-tax-calculator-salaried-2026',
        destination: '/tax/income-tax-on-salary-slabs-calculator-pakistan-2026',
        permanent: true,
      },
      {
        source: '/bills/fesco-bill-check-online-duplicate-2026',
        destination: '/bills/fesco-bill-check-online',
        permanent: true,
      },
      {
        source: '/tax/fbr-pos-invoice-verification-prize-scheme-2026',
        destination: '/tax/fbr-pos-invoicing-prize-scheme',
        permanent: true,
      },
      {
        source: '/property/e-stamping-challan-32a-online-guide-2026',
        destination: '/property/stamp-duty-challan-32a-online-payment',
        permanent: true,
      },
      {
        source: '/business/pseb-freelancer-registration-tax-benefits-2026',
        destination: '/business/pseb-freelancer-it-company-registration',
        permanent: true,
      },
      {
        source: '/alerts/pakistan-emergency-helpline-numbers-directory-2026',
        destination: '/alerts/emergency-helpline-numbers-pakistan',
        permanent: true,
      },
      {
        source: '/legal/police-khidmat-markaz-services-guide-2026',
        destination: '/legal/punjab-khidmat-markaz-police-services',
        permanent: true,
      },
      {
        source: '/welfare/benazir-taleemi-wazaif-check-online-registration-2026',
        destination: '/welfare/taleemi-wazaif',
        permanent: true,
      },
      {
        source: '/property/punjab-land-record-fard-verifier-2026',
        destination: '/property/patwari-record-online-check',
        permanent: true,
      },
      {
        source: '/overseas/power-of-attorney-attestation-overseas',
        destination: '/legal/power-of-attorney-online-overseas-pakistanis-2026',
        permanent: true,
      },
      {
        source: '/overseas/nicop-fee-usa-uk-saudi-uae-2026',
        destination: '/nadra/nicop-fee-calculator',
        permanent: true,
      },
          // Bills category consolidation (thin stubs folded into utility-bill-checker-2026 & wapda-complaint-status-tracker-2026)
      { source: '/bills/hazeco-bill-check-online', destination: '/bills/utility-bill-checker-2026', permanent: true },
      { source: '/bills/sepco-bill-check-online', destination: '/bills/utility-bill-checker-2026', permanent: true },
      { source: '/bills/tesco-bill-check-online', destination: '/bills/utility-bill-checker-2026', permanent: true },
      { source: '/bills/wasa-gujranwala-bill-check-online', destination: '/bills/utility-bill-checker-2026', permanent: true },
      { source: '/bills/wasa-multan-bill-check-online', destination: '/bills/utility-bill-checker-2026', permanent: true },
      { source: '/bills/wasa-rawalpindi-bill-check-online', destination: '/bills/utility-bill-checker-2026', permanent: true },
      { source: '/bills/lesco-vs-fesco-bill-comparison', destination: '/bills/utility-bill-checker-2026', permanent: true },
      { source: '/bills/wapda-bill-complaint-number', destination: '/bills/wapda-complaint-status-tracker-2026', permanent: true },
          // Step 2 Duplicate Consolidation
      { source: '/legal/legal-heir-certificate-nadra-court', destination: '/nadra/succession-certificate-online', permanent: true },
      { source: '/welfare/laptop-scheme-registration', destination: '/education/pm-laptop-scheme-2026-eligibility-status-check', permanent: true },
      { source: '/education/hec-scholarship-status-2026', destination: '/education/hec-scholarship-pakistan', permanent: true },
      { source: '/education/hec-degree-attestation-new-blockchain-system-2026', destination: '/education/hec-degree-attestation-process', permanent: true },
      { source: '/health/medical-board-disability-certificate-pakistan', destination: '/health/disability-certificate-special-cnic-apply-2026', permanent: true },
      { source: '/legal/how-to-get-fir-copy-online-pakistan-2026', destination: '/legal/how-to-check-fir-status-online', permanent: true },
      { source: '/passport/fee-2026', destination: '/passport/fee-calculator', permanent: true },
      { source: '/traffic/vehicle-ownership-transfer-online-punjab-2026', destination: '/traffic/vehicle-registration-transfer', permanent: true },
    ];
  },

  async headers() {
    return [
      // Security headers on all routes
      {
        source: '/:path*',
        headers: [
          { key: 'Strict-Transport-Security', value: 'max-age=63072000; includeSubDomains; preload' },
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
          { key: 'X-XSS-Protection', value: '1; mode=block' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=(), browsing-topics=()' },
        ],
      },
      // Long-lived cache for immutable Next.js static chunks
      {
        source: '/_next/static/:path*',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=31536000, immutable',
          },
        ],
      },
      // Cache public assets (fonts, icons, manifest) for 1 week
      {
        source: '/:file((?!api/).*\\.(?:ico|png|webp|svg|woff2?|ttf|eot))',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=604800, stale-while-revalidate=86400',
          },
        ],
      },
      // Block search indexing of technical system files and media
      {
        source: '/_next/static/media/:path*',
        headers: [
          { key: 'X-Robots-Tag', value: 'noindex, nofollow' },
        ],
      },
      {
        source: '/:manifest(manifest\\.json|site\\.webmanifest)',
        headers: [
          { key: 'Cache-Control', value: 'public, max-age=604800, stale-while-revalidate=86400' },
          { key: 'X-Robots-Tag', value: 'noindex, nofollow' },
        ],
      },
      {
        source: '/opengraph-image:path*',
        headers: [
          { key: 'X-Robots-Tag', value: 'noindex, nofollow' },
        ],
      },
      // GSC verification file — must be accessible, no caching issues
      {
        source: '/google:file*',
        headers: [
          { key: 'Cache-Control', value: 'public, max-age=86400' },
        ],
      },
      // robots.txt and sitemap.xml — short cache for fast search engine re-crawling
      {
        source: '/robots.txt',
        headers: [
          { key: 'Cache-Control', value: 'public, max-age=3600, stale-while-revalidate=86400' },
        ],
      },
      {
        source: '/sitemap.xml',
        headers: [
          { key: 'Cache-Control', value: 'public, max-age=3600, stale-while-revalidate=86400' },
          { key: 'X-Robots-Tag', value: 'noindex, nofollow' },
        ],
      },
    ];
  },
};

export default nextConfig;
