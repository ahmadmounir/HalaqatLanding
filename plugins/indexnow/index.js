// Tells the IndexNow search engines (Bing, Yandex, Naver, Seznam…, through api.indexnow.org) that the site's pages
// changed, right after a production deploy goes live: Netlify runs onSuccess once the deploy is published. Bing had
// none of the site's pages on 2026-12-17, and ChatGPT's and Copilot's searches read Bing; Yandex matters for /ru and
// /uz. The addresses are the live sitemap's, the key is the file public/<key>.txt. It never fails a deploy: whatever
// goes wrong is only written to the deploy log.
const ENDPOINT = "https://api.indexnow.org/indexnow";
const TIMEOUT_MS = 15000;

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

async function onSuccess({ inputs }) {
  if (process.env.CONTEXT !== "production") {
    console.log(`IndexNow: not a production deploy (${process.env.CONTEXT || "unknown"}), nothing sent`);
    return;
  }

  const site = String(inputs.site).replace(/\/+$/, "");
  const key = String(inputs.key);
  const host = new URL(site).host;
  const keyLocation = `${site}/${key}.txt`;
  const get = (url) => fetch(url, { cache: "no-store", signal: AbortSignal.timeout(TIMEOUT_MS) });

  try {
    // The engines fetch this file to check the key: without it they would refuse (403)
    const keyFile = await get(keyLocation);
    if (!keyFile.ok || (await keyFile.text()).trim() !== key) {
      console.log(`IndexNow: ${keyLocation} does not answer with the key (${keyFile.status}), nothing sent`);
      return;
    }

    const sitemap = await get(`${site}/sitemap.xml`);
    const urlList = sitemap.ok ? sitemapUrls(await sitemap.text(), host) : [];
    if (urlList.length === 0) {
      console.log(`IndexNow: no addresses in ${site}/sitemap.xml (${sitemap.status}), nothing sent`);
      return;
    }

    const answer = await fetch(ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json; charset=utf-8" },
      body: JSON.stringify({ host, key, keyLocation, urlList }),
      signal: AbortSignal.timeout(TIMEOUT_MS),
    });
    // 200 = received, 202 = received and the key is still being checked; anything else is the engines' refusal
    console.log(`IndexNow: ${urlList.length} addresses sent, answer ${answer.status}`);
  } catch (error) {
    console.log(`IndexNow: nothing sent (${error && error.message ? error.message : error})`);
  }
}

module.exports = { onSuccess, sitemapUrls };
