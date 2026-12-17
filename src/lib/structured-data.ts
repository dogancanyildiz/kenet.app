import { getTranslations } from "next-intl/server";
import type { AppLocale } from "@/i18n/routing";
import { siteUrl } from "@/lib/env";
import { absoluteUrl, OG_IMAGES } from "@/lib/seo";
import { SCREENS_DIR } from "@/lib/screens";
import { site } from "@/lib/site";

/**
 * schema.org JSON-LD for the pages. Every string a reader sees comes from the
 * same message keys the page renders, so the markup cannot drift from the
 * visible text. Deliberately absent: aggregateRating, review (no rating
 * exists; a made up one is structured data spam) and macOS in operatingSystem
 * (the Mac app reaches the store later, docs/product.md).
 */

type JsonLdNode = Record<string, unknown>;

/**
 * The store lists the app under Productivity, then Lifestyle. Google accepts
 * only its own applicationCategory list, which has no productivity value, so
 * Lifestyle goes there and Productivity into the free-text subcategory.
 * Change both together with the store listing.
 */
export const APPLICATION_CATEGORY = "LifestyleApplication";
export const APPLICATION_SUBCATEGORY = "Productivity";

/** Platforms the store build runs on today. */
export const OPERATING_SYSTEM = "iOS, iPadOS";

/** Real screens the app markup lists; files under SCREENS_DIR per locale. */
const SCREENSHOTS = [
  "today-light.webp",
  "person-light.webp",
  "ipad-today-light.webp",
];

/** GitHub profile of the owner, derived from the app repository url. */
function ownerGithubUrl(): string {
  const { origin, pathname } = new URL(site.appRepoUrl);
  return `${origin}/${pathname.split("/")[1]}`;
}

export function nodeIds(origin: string) {
  return {
    website: `${origin}/#website`,
    app: `${origin}/#app`,
    developer: `${origin}/#developer`,
  };
}

/**
 * Home page graph. WebSite only on the Turkish root: Google reads the site
 * name from the domain's home page, and /en is not one.
 */
export function buildHomeGraph(options: {
  locale: AppLocale;
  origin: string;
  homeUrl: string;
  siteName: string;
  description: string;
}): JsonLdNode {
  const { locale, origin, homeUrl, siteName, description } = options;
  const ids = nodeIds(origin);

  const developer: JsonLdNode = {
    "@type": "Person",
    "@id": ids.developer,
    name: site.ownerName,
    url: site.ownerUrl,
    sameAs: [ownerGithubUrl()],
  };

  const app: JsonLdNode = {
    "@type": "SoftwareApplication",
    "@id": ids.app,
    name: siteName,
    description,
    applicationCategory: APPLICATION_CATEGORY,
    applicationSubCategory: APPLICATION_SUBCATEGORY,
    operatingSystem: OPERATING_SYSTEM,
    inLanguage: ["tr", "en"],
    url: homeUrl,
    image: `${origin}${OG_IMAGES[locale].path}`,
    screenshot: SCREENSHOTS.map(
      (file) => `${origin}${SCREENS_DIR[locale]}/${file}`
    ),
    author: { "@id": ids.developer },
    // Free on the App Store; Google asks for an explicit 0.
    offers: { "@type": "Offer", price: 0 },
  };

  const graph: JsonLdNode[] = [];
  if (locale === "tr") {
    graph.push({
      "@type": "WebSite",
      "@id": ids.website,
      url: `${origin}/`,
      name: siteName,
      alternateName: [new URL(origin).host],
      inLanguage: locale,
      publisher: { "@id": ids.developer },
    });
  }
  graph.push(app, developer);

  return { "@context": "https://schema.org", "@graph": graph };
}

/** FAQPage for questions that are visible on the page, word for word. */
export function buildFaqPage(options: {
  locale: AppLocale;
  url: string;
  items: ReadonlyArray<{ question: string; answer: string }>;
}): JsonLdNode {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    url: options.url,
    inLanguage: options.locale,
    mainEntity: options.items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  };
}

/** Home graph with the page's own translated strings. */
export async function homeStructuredData(
  locale: AppLocale
): Promise<JsonLdNode> {
  const tMeta = await getTranslations({ locale, namespace: "metadata" });
  const tHome = await getTranslations({ locale, namespace: "home" });
  return buildHomeGraph({
    locale,
    origin: siteUrl(),
    homeUrl: absoluteUrl(locale, "/"),
    siteName: tMeta("siteName"),
    description: tHome("lead"),
  });
}

/**
 * JSON for an inline <script type="application/ld+json">. "<" is escaped so
 * a string can never close the script element (Next.js JSON-LD guide).
 */
export function serializeJsonLd(data: JsonLdNode): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
