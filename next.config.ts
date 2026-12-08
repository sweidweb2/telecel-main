import { existsSync } from "node:fs";
import path from "node:path";

import type { NextConfig } from "next";

import { LEGACY_REDIRECTS } from "./constants/redirects";

/**
 * Official Telecel artwork is confidential (RFQ: no publishing brand assets
 * without written approval) and this repo is public, so it is git-ignored.
 * `npm run brand:extract` copies it from the RFQ in docs/client/; without it
 * the UI falls back to a neutral text lockup.
 */
const hasBrandLogo = existsSync(
  path.join(process.cwd(), "public", "brand", "telecel-wordmark.png"),
);

/** Never let a browser or shared cache keep a copy of protected responses. */
const NO_STORE = [
  {
    key: "Cache-Control",
    value: "private, no-cache, no-store, must-revalidate",
  },
];

/** Baseline hardening for every response. A full CSP needs a nonce for the
 * inline intro script, so only `frame-ancestors` is enforced for now. */
const SECURITY_HEADERS = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  {
    key: "Strict-Transport-Security",
    value: "max-age=63072000; includeSubDomains",
  },
  { key: "Content-Security-Policy", value: "frame-ancestors 'self'" },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=(), payment=()",
  },
];

const nextConfig: NextConfig = {
  /** Old-site URLs, kept in constants/redirects.ts. */
  async redirects() {
    return LEGACY_REDIRECTS.map((r) => ({ ...r, permanent: true }));
  },
  /**
   * Hashed /_next/static assets already get `immutable` from Next (not
   * overridable). These cover un-hashed public/ files and protected routes.
   * See Docs/02-architecture/caching.md.
   */
  async headers() {
    return [
      { source: "/:path*", headers: SECURITY_HEADERS },
      {
        // Un-hashed globe runtime; filenames are versioned by deploy, so a
        // day of freshness plus revalidation is safe.
        source: "/fx/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=86400, stale-while-revalidate=604800",
          },
        ],
      },
      {
        source: "/brand/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=86400, stale-while-revalidate=604800",
          },
        ],
      },
      { source: "/dashboard", headers: NO_STORE },
      { source: "/dashboard/:path*", headers: NO_STORE },
      { source: "/login", headers: NO_STORE },
      { source: "/update-password", headers: NO_STORE },
      { source: "/auth/:path*", headers: NO_STORE },
      { source: "/maintenance", headers: NO_STORE },
    ];
  },

  env: {
    NEXT_PUBLIC_HAS_BRAND_LOGO: hasBrandLogo ? "true" : "false",
  },
  images: {
    formats: ["image/avif", "image/webp"],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "*.supabase.co",
        pathname: "/storage/v1/object/public/**",
      },
      // Free Unsplash photos (Unsplash License), hotlinked as Unsplash asks.
      { protocol: "https", hostname: "images.unsplash.com", pathname: "/**" },
    ],
  },
};

export default nextConfig;
