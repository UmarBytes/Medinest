import type { NextConfig } from "next";
import path from "node:path";

const config: NextConfig = {
  // The parent Downloads folder is itself a git repo, so pin the root here.
  poweredByHeader: false,
  // Other websites may not show this one inside a frame: it has logins and patient records.
  // X-Robots-Tag keeps the site out of search results while its reviews, awards and prices are samples. Remove it at launch.
  headers: async () => [{ source: "/:path*", headers: [{ key: "X-Robots-Tag", value: "noindex" }, { key: "X-Frame-Options", value: "SAMEORIGIN" }, { key: "X-Content-Type-Options", value: "nosniff" }, { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" }] }],
  turbopack: { root: path.resolve(".") },
};
export default config;
