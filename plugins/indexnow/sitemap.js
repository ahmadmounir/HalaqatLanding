// Kept apart from index.js: Netlify loads a plugin's main module and refuses any export that is not an event handler
// (onPreBuild, onSuccess…) — a helper exported there fails the whole build.

/** The sitemap's page addresses (`<loc>`, not `<image:loc>`) on this host only. */
function sitemapUrls(xml, host) {
  return [...xml.matchAll(/<loc>\s*([^<\s]+)\s*<\/loc>/g)]
    .map((match) => match[1])
    .filter((url) => {
      try {
        return new URL(url).host === host;
      } catch {
        return false;
      }
    });
}

module.exports = { sitemapUrls };
