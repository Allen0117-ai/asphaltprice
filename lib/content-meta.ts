import { siteConfig } from "@/lib/site";

export const editorialTeam = {
  name: "Asphalt Calculator Editorial Team",
  url: `${siteConfig.url}/about`,
  email: "hello@asphaltprice.com"
} as const;

type ContentDates = {
  publishedAt: string;
  modifiedAt: string;
};

const firstPublishedAt = "2026-05-11";
const currentReviewDate = "2026-08-05";
const latestReviewDate = "2026-08-12";
const batchReviewDate = "2026-11-24";
const texasReleaseDate = "2026-11-28";

const contentDatesByPath: Record<string, ContentDates> = {
  "/": { publishedAt: firstPublishedAt, modifiedAt: batchReviewDate },
  "/about": { publishedAt: "2026-05-15", modifiedAt: currentReviewDate },
  "/privacy": { publishedAt: firstPublishedAt, modifiedAt: currentReviewDate },
  "/terms": { publishedAt: firstPublishedAt, modifiedAt: currentReviewDate },
  "/disclaimer": { publishedAt: firstPublishedAt, modifiedAt: currentReviewDate },
  "/contact": { publishedAt: firstPublishedAt, modifiedAt: currentReviewDate },
  "/methodology": { publishedAt: currentReviewDate, modifiedAt: currentReviewDate },
  "/asphalt-cost-calculator": { publishedAt: "2026-05-31", modifiedAt: batchReviewDate },
  "/asphalt-driveway-cost-calculator": { publishedAt: firstPublishedAt, modifiedAt: batchReviewDate },
  "/asphalt-driveway-replacement-cost-calculator": { publishedAt: currentReviewDate, modifiedAt: batchReviewDate },
  "/asphalt-driveway-resurfacing-cost-calculator": { publishedAt: currentReviewDate, modifiedAt: batchReviewDate },
  "/asphalt-driveway-thickness": { publishedAt: currentReviewDate, modifiedAt: batchReviewDate },
  "/asphalt-tonnage-calculator": { publishedAt: "2026-05-12", modifiedAt: batchReviewDate },
  "/asphalt-vs-concrete-driveway-cost-calculator": { publishedAt: "2026-05-15", modifiedAt: batchReviewDate },
  "/driveway-cost-calculator": { publishedAt: "2026-05-12", modifiedAt: batchReviewDate },
  "/asphalt-road-cost-calculator": { publishedAt: latestReviewDate, modifiedAt: batchReviewDate },
  "/parking-lot-paving-cost-calculator": { publishedAt: "2026-05-22", modifiedAt: batchReviewDate },
  "/driveway-sealing-cost-calculator": { publishedAt: currentReviewDate, modifiedAt: batchReviewDate },
  "/asphalt-millings-calculator": { publishedAt: currentReviewDate, modifiedAt: batchReviewDate },
  "/asphalt-millings-vs-gravel": { publishedAt: currentReviewDate, modifiedAt: batchReviewDate },
  "/tarmac-driveway-cost-calculator": { publishedAt: "2026-05-15", modifiedAt: batchReviewDate },
  "/asphalt-paving-cost-calculator": { publishedAt: "2026-05-31", modifiedAt: batchReviewDate },
  "/blacktop-cost-per-ton": { publishedAt: "2026-05-31", modifiedAt: batchReviewDate },
  "/tarmac-calculator": { publishedAt: "2026-05-31", modifiedAt: batchReviewDate },
  "/hot-mix-asphalt-cost-per-ton": { publishedAt: "2026-05-22", modifiedAt: batchReviewDate },
  "/asphalt-price-per-yard": { publishedAt: "2026-05-15", modifiedAt: batchReviewDate },
  "/asphalt-driveway-cost-by-state": { publishedAt: "2026-05-15", modifiedAt: texasReleaseDate },
  "/tar-and-chip-driveway-cost-calculator": { publishedAt: "2026-05-22", modifiedAt: batchReviewDate },
  "/asphalt-cost-guide": { publishedAt: firstPublishedAt, modifiedAt: batchReviewDate },
  "/asphalt-prices-by-state": { publishedAt: firstPublishedAt, modifiedAt: texasReleaseDate },
  "/asphalt-prices-by-state/texas": { publishedAt: texasReleaseDate, modifiedAt: texasReleaseDate },
  "/how-much-asphalt-do-i-need": { publishedAt: firstPublishedAt, modifiedAt: batchReviewDate },
  "/asphalt-contractor-guide": { publishedAt: firstPublishedAt, modifiedAt: batchReviewDate },
  "/asphalt-cost-per-square-foot": { publishedAt: "2026-05-22", modifiedAt: batchReviewDate }
};

export function getContentDates(path: string): ContentDates {
  return contentDatesByPath[path] ?? { publishedAt: firstPublishedAt, modifiedAt: "2026-07-27" };
}

export function formatContentDate(date: string) {
  return new Intl.DateTimeFormat("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC"
  }).format(new Date(`${date}T00:00:00.000Z`));
}

export const methodologySources = [
  {
    name: "FHWA asphalt pavement density research",
    href: "https://www.fhwa.dot.gov/pavement/asphalt/pubs/hif20003.pdf"
  },
  {
    name: "U.S. Bureau of Labor Statistics Producer Price Index",
    href: "https://www.bls.gov/ppi/"
  },
  {
    name: "U.S. Energy Information Administration diesel prices",
    href: "https://www.eia.gov/petroleum/gasdiesel/"
  }
] as const;
