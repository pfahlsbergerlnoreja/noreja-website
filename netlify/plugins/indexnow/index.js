// IndexNow: tell Bing, Yandex, Seznam, Naver & co. which pages changed, right
// after a production deploy is live. Bing's index also feeds the web search of
// ChatGPT and Copilot, so this gets changed pages in front of AI search sooner.
//
// The sitemap cannot tell what changed: scripts/generate-sitemap.ts stamps every
// URL with the build time. So this plugin fingerprints the prerendered HTML of
// every sitemap URL (title, meta description, JSON-LD and the static body;
// content-hashed asset names are ignored, so a code change alone does not count)
// and keeps the fingerprints in Netlify's build cache. On the next production
// deploy only URLs whose fingerprint changed (or that are new) are submitted.
// The first run after the cache is empty submits every URL once.
//
// The key file public/<KEY>.txt proves ownership of the host. The key is public
// by design (IndexNow fetches it from the site); it is not a secret.
//
// Nothing here can fail the build: a network or API error is logged and the
// old fingerprints are kept, so the same URLs are submitted again next time.

import { createHash } from 'node:crypto';
import { existsSync, readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';

const KEY = '30d592e66e1b68fc6f7a694b960d8d9b';
const HOST = 'noreja.com';
const ENDPOINT = 'https://api.indexnow.org/indexnow';
const CACHE_FILE = '.netlify/indexnow/fingerprints.json';
const BATCH_SIZE = 10000;

let pending = null;

function sitemapUrls(publishDir) {
  const xml = readFileSync(join(publishDir, 'sitemap.xml'), 'utf8');
  return [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1].trim());
}

function htmlFileFor(publishDir, url) {
  const path = new URL(url).pathname.replace(/\/$/, '');
  return path ? join(publishDir, path, 'index.html') : join(publishDir, 'index.html');
}

export function fingerprint(html) {
  const pick = (pattern) => [...html.matchAll(pattern)].map((match) => match[0]).join('\n');
  const relevant = [
    pick(/<title>[\s\S]*?<\/title>/g),
    pick(/<meta name="description"[^>]*>/g),
    pick(/<script type="application\/ld\+json">[\s\S]*?<\/script>/g),
    (html.match(/<!--PRERENDER-BODY-START-->[\s\S]*?<!--PRERENDER-BODY-END-->/) || [''])[0],
  ].join('\n');
  // Vite's content hashes (logo-AbC123xy.webp) change with every rebuild of
  // the asset, not of the page.
  const stable = relevant.replace(/-[A-Za-z0-9_-]{8}\.(js|css|webp|png|jpe?g|svg|avif|gif)/g, '.$1');
  return createHash('sha256').update(stable).digest('hex');
}

async function submit(urls) {
  for (let i = 0; i < urls.length; i += BATCH_SIZE) {
    const urlList = urls.slice(i, i + BATCH_SIZE);
    const response = await fetch(ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json; charset=utf-8' },
      body: JSON.stringify({ host: HOST, key: KEY, keyLocation: `https://${HOST}/${KEY}.txt`, urlList }),
    });
    // 200 = accepted, 202 = accepted, key validation pending.
    if (response.status !== 200 && response.status !== 202) {
      throw new Error(`IndexNow answered ${response.status}: ${(await response.text()).slice(0, 200)}`);
    }
  }
}

export const onPostBuild = async ({ constants, utils }) => {
  if (process.env.CONTEXT !== 'production') {
    console.log(`IndexNow: skipped (deploy context "${process.env.CONTEXT ?? 'unknown'}")`);
    return;
  }
  const publishDir = constants.PUBLISH_DIR;
  const current = {};
  for (const url of sitemapUrls(publishDir)) {
    const file = htmlFileFor(publishDir, url);
    if (existsSync(file)) current[url] = fingerprint(readFileSync(file, 'utf8'));
  }

  await utils.cache.restore(CACHE_FILE);
  const previous = existsSync(CACHE_FILE) ? JSON.parse(readFileSync(CACHE_FILE, 'utf8')) : {};
  const changed = Object.keys(current).filter((url) => previous[url] !== current[url]);
  pending = { current, changed };
  console.log(`IndexNow: ${changed.length} of ${Object.keys(current).length} URLs changed since the last production deploy`);
};

export const onSuccess = async ({ utils }) => {
  if (!pending) return;
  const { current, changed } = pending;
  try {
    if (changed.length) await submit(changed);
    mkdirSync(dirname(CACHE_FILE), { recursive: true });
    writeFileSync(CACHE_FILE, JSON.stringify(current));
    await utils.cache.save(CACHE_FILE);
    console.log(`IndexNow: submitted ${changed.length} URLs`);
    if (changed.length) utils.status.show({ title: 'IndexNow', summary: `Submitted ${changed.length} changed URLs` });
  } catch (error) {
    console.warn(`IndexNow: submission failed, will retry on the next deploy. ${error.message}`);
  }
};
