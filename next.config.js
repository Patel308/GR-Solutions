const mergedServicePages = require('./data/mergedServicePages.json');

/** @type {import('next').NextConfig} */
const nextConfig = {
  devIndicators: false,
  images: {
    // AVIF first (about 20-50% smaller than WebP), WebP for browsers without
    // AVIF support. Chosen per request from the Accept header; image URLs in
    // the HTML do not change.
    formats: ['image/avif', 'image/webp'],
  },
  experimental: {
    // Next.js 16.4 defaults to one shared browser runtime plus an inline
    // bootstrap script per page. That inline script waits for the stylesheet,
    // so the small entry chunk runs after the large framework chunks and
    // Lighthouse's simulated LCP then counts the 72 KB React chunk as
    // render-blocking. false keeps the per-page runtime that 16.2 used.
    turbopackSharedRuntime: false,
  },
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          {
            // Blocks framing by other sites, plugins, and an injected <base> or form that would
            // send visitors' data elsewhere. Scripts are not listed here on purpose: the
            // analytics and ads tags load from several hosts.
            key: 'Content-Security-Policy',
            value: "base-uri 'self'; object-src 'none'; frame-ancestors 'none'; form-action 'self'",
          },
        ],
      },
    ];
  },
  async redirects() {
    const rootPages = [
      ['index', '/'],
      ['about', '/about'],
      ['services', '/services'],
      ['blog', '/blog'],
      ['contact', '/contact'],
      ['landing', '/landing'],
      ['privacy', '/privacy'],
      ['terms', '/terms'],
    ];

    const legacyIndexedPages = [
      ['led-tv', '/services/led-tv-repair'],
      ['lcd-tv', '/services/lcd-tv-repair'],
      ['oled-tv', '/services/oled-qled-tv-repair'],
      ['blog-details', '/blog'],
      ['projects', '/services'],
      ['fridge', '/services'],
      ['shop', '/services'],
      ['single-shop', '/services'],
    ];

    const serviceHtmlRedirects = [
      ['led-tv-repair', '/services/led-tv-repair'],
      ['oled-qled-tv-repair', '/services/oled-qled-tv-repair'],
      ['lcd-tv-repair', '/services/lcd-tv-repair'],
      ['plasma-tv-repair', '/services/plasma-tv-repair'],
      ['curved-tv-repair', '/services/curved-tv-repair'],
      ['oled-qled-repair', '/services/oled-qled-tv-repair'],
      ['panel-bonding', '/services/led-tv-repair'],
      ['smart-tv-setup', '/services/led-tv-repair'],
      ['cctv-repair', '/services'],
      ['dth-services', '/services'],
      ['laptop-repair', '/services'],
      ['mobile-repair', '/services'],
    ];

    const legacyServiceRedirects = [
      ['/services/oled-qled-repair', '/services/oled-qled-tv-repair'],
      ['/services/mi-xiaomi-tv-repair-delhi', '/services/mi-tv-repair-delhi'],
      ['/services/mi-xiaomi-tv-repair-noida', '/services/mi-tv-repair-noida'],
      ['/services/mi-xiaomi-tv-repair-greater-noida', '/services/mi-tv-repair-greater-noida'],
      ['/services/mi-xiaomi-tv-repair-ghaziabad', '/services/mi-tv-repair-ghaziabad'],
      ['/services/panel-bonding', '/services/led-tv-repair'],
      ['/services/smart-tv-setup', '/services/led-tv-repair'],
      ['/services/cctv-repair', '/services'],
      ['/services/dth-services', '/services'],
      ['/services/laptop-repair', '/services'],
      ['/services/mobile-repair', '/services'],
    ];

    return [
      {
        source: '/:path*',
        has: [{ type: 'host', value: 'www.grsolution.co.in' }],
        destination: 'https://grsolution.co.in/:path*',
        permanent: true,
      },
      ...rootPages.map(([page, destination]) => ({
        source: `/${page}.html`,
        destination,
        permanent: true,
      })),
      ...legacyIndexedPages.map(([page, destination]) => ({
        source: `/${page}.html`,
        destination,
        permanent: true,
      })),
      ...serviceHtmlRedirects.map(([slug, destination]) => ({
        source: `/services/${slug}.html`,
        destination,
        permanent: true,
      })),
      // Thin city pages merged on 24 Dec 2026 (data/mergedServicePages.js).
      ...mergedServicePages.map(({ from, to }) => ({
        source: `/services/${from}`,
        destination: `/services/${to}`,
        permanent: true,
      })),
      ...legacyServiceRedirects.map(([source, destination]) => ({
        source,
        destination,
        permanent: true,
      })),
    ];
  },
};

module.exports = nextConfig;
