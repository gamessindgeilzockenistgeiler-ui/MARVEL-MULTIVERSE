import type { NextConfig } from "next";

const isDesktopExport = process.env.MARVEL_DESKTOP_BUILD === "1";

const nextConfig: NextConfig = {
  ...(isDesktopExport
    ? {
        output: "export",
        distDir: ".next-desktop",
      }
    : {
        cacheComponents: true,
        partialPrefetching: true,
      }),
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
