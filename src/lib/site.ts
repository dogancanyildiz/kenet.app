import type { AppLocale } from "@/i18n/routing";

/**
 * Fixed facts about the product the site describes. Anything that can change
 * per deploy belongs in env.ts; anything that is prose belongs in messages/.
 */
export const site = {
  /** Public repository of the app itself; issues are the support channel. */
  appRepoUrl: "https://github.com/dogancanyildiz/kenet",
  appIssuesUrl: "https://github.com/dogancanyildiz/kenet/issues",
  /** Owner's site, linked from the footer. */
  ownerUrl: "https://www.dogancanyildiz.com",
  ownerName: "Doğan Can YILDIZ",
  /**
   * App Store listing per site language: the Turkish pages link the Turkish
   * storefront, the English pages the US one (owner's decision, 2026-12-17).
   * null until the app is published: the badge then renders as a quiet
   * "coming soon" line instead of a dead link.
   */
  appStoreUrls: {
    tr: "https://apps.apple.com/tr/app/kenet/id6820208216",
    en: "https://apps.apple.com/us/app/kenet/id6820208216",
  } as Record<AppLocale, string> | null,
  /**
   * Owner's self-hosted, cookieless Umami. A constant because the CSP in
   * next.config.ts has to name the origin literally. The website id is the
   * UMAMI_WEBSITE_ID build variable, read in the locale layout.
   */
  umamiOrigin: "https://umami.dravcore.com",
  /** Year the product and this site first appeared; the footer range starts here. */
  foundingYear: 2026,
} as const;
