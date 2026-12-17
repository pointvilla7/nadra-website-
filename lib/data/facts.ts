/**
 * Shared verified BISP constants (December 2026).
 * Single source of truth used across all 7 BISP pages and lib/data/articles.ts.
 */
export const BISP_FACTS = {
  kafaalatAmountPkr: 14500,
  kafaalatAmountFormatted: 'Rs. 14,500',
  kafaalatPreviousAmountFormatted: 'Rs. 13,500',
  kafaalatPlanned2027Formatted: 'Rs. 18,000',
  quarterLabel: 'Oct–Dec 2026',
  nextQuarterLabel: 'Jan–Mar 2027',
  lastVerified: 'December 17, 2026',
  lastVerifiedIso: '2026-12-17',
  helpline: '0800-26477',
  smsCode: '8171',
  portalUrl: 'https://8171.bisp.gov.pk/',
  officialSiteUrl: 'https://bisp.gov.pk/',
  pressReleases2026Url: 'https://bisp.gov.pk/Detail/NjE5MDc1OGUtZWIxOS00OTljLWFkM2ItZmFkYmUwZTc3MTY4',
  age45PolicyDate: 'November 17, 2026',
  walletCountLabel: 'over 10 million Digital Wallets (Social Protection Wallets)',
} as const;
