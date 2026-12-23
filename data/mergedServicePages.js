// Service, city and brand URLs merged into a stronger page on 24 Dec 2026.
//
// Why: none of the ten had more than 1 click in the 120 days to 24 Dec 2026
// (GSC), most were "crawled, not indexed", and Keyword Planner shows no demand
// for the city versions. Their useful local advice moved to the destination page.
//
// The JSON list is the single source: next.config.js turns it into permanent
// redirects, and the page generators skip these slugs, so sitemap.xml, llms.txt
// and every internal link list leave them out automatically.
import merged from './mergedServicePages.json';

const destinations = new Map(merged.map((item) => [item.from, item.to]));

export function isMergedServicePage(slug) {
  return destinations.has(slug);
}

/** Path for a service or brand slug; a merged slug resolves to the page that replaced it. */
export function servicePath(slug) {
  return `/services/${destinations.get(slug) || slug}`;
}
