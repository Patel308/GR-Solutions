import { repairLandingPages } from '@/data/repairLandingPages';
import { services } from '@/data/services';
import { localServicePages } from '@/data/localServicePages';
import { brandServicePages } from '@/data/brandServicePages';
import { localityPages } from '@/data/localityPages';
import { blogArticles } from '@/data/blogArticles';
import { pageMetadata } from '@/data/pages';
import { siteConfig } from '@/data/siteConfig';
import { getServicePageRevision, serviceContentReviewedAt } from '@/data/servicePageRevisions';
import { keyFactsReviewedAt } from '@/data/keyFacts';

// Google ignores <changefreq> and <priority>; it reads <lastmod>. These dates
// track the last substantive content revision for each page group, so bump the
// relevant constant whenever that group's copy actually changes.
// <lastmod> also drives IndexNow: after every deploy, scripts/indexnow.mjs
// submits each URL that is new or whose <lastmod> changed (deploy.yml).
const LAST_REVIEWED = {
  static: '2026-09-25',
  service: keyFactsReviewedAt,
  local: keyFactsReviewedAt,
  locality: '2026-09-25',
  brand: keyFactsReviewedAt,
};

// Static pages whose copy changed after the group date above.
const STATIC_UPDATED = {
  '/': '2026-12-29',
  '/about': '2026-12-29',
};

// Pages whose search title changed after their own date. The dates shown on the pages stay as they are.
const TITLE_UPDATED = {
  '/pricing': '2026-12-30',
  '/blog/tv-screen-replacement-cost-delhi-ncr': '2026-12-30',
  '/services/samsung-tv-repair-delhi': '2026-12-30',
  '/services/sony-tv-repair-noida': '2026-12-30',
};

// The later of two YYYY-MM-DD dates.
const latest = (a, b) => (a > b ? a : b);

// A page's own review date, its revision's date, or its group's date: the latest wins.
function lastReviewed(page, groupDate) {
  const revision = getServicePageRevision(page.slug);
  const own = revision ? revision.reviewedAt || serviceContentReviewedAt : page.reviewedAt || '';
  return latest(own, groupDate);
}

export default function sitemap() {
  const staticPages = Object.values(pageMetadata)
    // /landing is a conversion page with no unique organic value and no internal
    // inbound links. It is noindex, so it must not appear in the sitemap.
    .filter((page) => !page.excludeFromSitemap)
    .map((page) => ({
      url: `${siteConfig.url}${page.path}`,
      lastModified: STATIC_UPDATED[page.path] || LAST_REVIEWED.static,
      changeFrequency: page.path === '/' ? 'weekly' : 'monthly',
      priority: page.path === '/' ? 1 : 0.8,
    }));

  const servicePages = services.map((service) => ({
    url: `${siteConfig.url}/services/${service.slug}`,
    lastModified: latest(service.reviewedAt || '', LAST_REVIEWED.service),
    changeFrequency: 'monthly',
    priority: 0.9,
  }));

  const localPages = localServicePages.map((page) => ({
    url: `${siteConfig.url}/services/${page.slug}`,
    lastModified: lastReviewed(page, LAST_REVIEWED.local),
    changeFrequency: 'monthly',
    priority: 0.85,
  }));

  const localityUrls = localityPages.map((page) => ({
    url: `${siteConfig.url}/services/${page.slug}`,
    lastModified: page.reviewedAt || LAST_REVIEWED.locality,
    changeFrequency: 'monthly',
    priority: 0.8,
  }));

  const brandPages = brandServicePages.map((page) => ({
    url: `${siteConfig.url}/services/${page.slug}`,
    lastModified: lastReviewed(page, LAST_REVIEWED.brand),
    changeFrequency: 'monthly',
    priority: 0.8,
  }));

  const blogArticlePages = blogArticles.map((article) => ({
    url: `${siteConfig.url}/blog/${article.slug}`,
    lastModified: article.updatedAt || article.publishedAt,
    changeFrequency: 'monthly',
    priority: 0.75,
  }));

  const repairPages = repairLandingPages.map((page) => ({ url: `${siteConfig.url}/services/${page.slug}`, lastModified: page.reviewedAt, changeFrequency: 'monthly', priority: 0.85 }));
  return [...staticPages, ...servicePages, ...localPages, ...localityUrls, ...brandPages, ...blogArticlePages, ...repairPages]
    .map((entry) => ({ ...entry, lastModified: latest(entry.lastModified, TITLE_UPDATED[entry.url.slice(siteConfig.url.length)] || '') }));
}
