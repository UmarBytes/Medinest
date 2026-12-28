import type { NextConfig } from "next";
import path from "node:path";

const config: NextConfig = {
  // The parent Downloads folder is itself a git repo, so pin the root here.
  turbopack: { root: path.resolve(".") },
};
export default config;
