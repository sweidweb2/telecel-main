#!/usr/bin/env node
/**
 * Seeds one Insights article per use case (tagged "Use Cases"), shown in the
 * insights strip on /use-cases.
 *
 * For each article it downloads a free Unsplash License photo through the
 * public unsplash.com download link, uploads it to the public `insights`
 * bucket under `seed/<slug>.jpg`, then upserts the `blogs` row (matched on
 * slug). Re-running replaces the same rows and images; other articles and
 * the featured flag are untouched.
 *
 * Usage: npm run db:seed:use-case-insights   (reads .env for the service role key)
 */

import { ARTICLES } from "./seed-use-case-insights-content.mjs";

const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL;
const SERVICE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY;
const BUCKET = "insights";
const AUTHOR = "Telecel Global Team";
const MAX_BYTES = 5 * 1024 * 1024;

if (!SUPABASE_URL || !SERVICE_KEY) {
  console.error(
    "Missing NEXT_PUBLIC_SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY (run with --env-file=.env).",
  );
  process.exit(1);
}

const headers = { apikey: SERVICE_KEY, Authorization: `Bearer ${SERVICE_KEY}` };

function readingMinutes(html) {
  const words = html
    .replace(/<[^>]+>/g, " ")
    .split(/\s+/)
    .filter(Boolean);
  return Math.max(1, Math.round(words.length / 200));
}

/** Resolve the photo's image URL, then fetch a 1600x1000 JPEG crop. */
async function downloadPhoto(photoId) {
  const page = await fetch(
    `https://unsplash.com/photos/${photoId}/download?force=true`,
    { redirect: "follow" },
  );
  if (!page.ok) throw new Error(`resolve ${photoId}: HTTP ${page.status}`);
  await page.arrayBuffer();
  const image = new URL(page.url);
  if (image.hostname !== "images.unsplash.com")
    throw new Error(`resolve ${photoId}: unexpected host ${image.hostname}`);
  for (const [key, value] of Object.entries({
    fm: "jpg",
    fit: "crop",
    w: "1600",
    h: "1000",
    q: "75",
  })) {
    image.searchParams.set(key, value);
  }
  image.searchParams.delete("force");
  const res = await fetch(image);
  if (!res.ok) throw new Error(`download ${photoId}: HTTP ${res.status}`);
  const bytes = Buffer.from(await res.arrayBuffer());
  if (bytes.length > MAX_BYTES)
    throw new Error(`download ${photoId}: ${bytes.length} bytes over limit`);
  return bytes;
}

async function uploadPhoto(slug, photoId) {
  const bytes = await downloadPhoto(photoId);
  const path = `seed/${slug}.jpg`;
  const up = await fetch(
    `${SUPABASE_URL}/storage/v1/object/${BUCKET}/${path}`,
    {
      method: "POST",
      headers: { ...headers, "Content-Type": "image/jpeg", "x-upsert": "true" },
      body: bytes,
    },
  );
  if (!up.ok)
    throw new Error(`upload ${path}: ${up.status} ${await up.text()}`);
  return {
    url: `${SUPABASE_URL}/storage/v1/object/public/${BUCKET}/${path}`,
    kb: Math.round(bytes.length / 1024),
  };
}

async function main() {
  const rows = [];
  for (const article of ARTICLES) {
    const { url, kb } = await uploadPhoto(article.slug, article.photo);
    console.log(`uploaded ${article.slug}.jpg (${kb} KB)`);
    const body_html = article.body.join("\n");
    const published = new Date(Date.now() - article.daysAgo * 86_400_000);
    rows.push({
      slug: article.slug,
      title: article.title,
      summary: article.summary,
      body_html,
      categories: article.categories,
      thumbnail_url: url,
      author_name: AUTHOR,
      status: "published",
      is_featured: false,
      reading_time_minutes: readingMinutes(body_html),
      published_at: published.toISOString(),
    });
  }

  const res = await fetch(`${SUPABASE_URL}/rest/v1/blogs?on_conflict=slug`, {
    method: "POST",
    headers: {
      ...headers,
      "Content-Type": "application/json",
      Prefer: "resolution=merge-duplicates,return=minimal",
    },
    body: JSON.stringify(rows),
  });
  if (!res.ok)
    throw new Error(`upsert blogs: ${res.status} ${await res.text()}`);
  console.log(`upserted ${rows.length} use-case insights`);
}

main().catch((error) => {
  console.error(error.message ?? error);
  process.exit(1);
});
