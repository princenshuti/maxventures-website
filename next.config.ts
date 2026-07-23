import type { NextConfig } from "next";

/**
 * Two build modes:
 * - Default (dev / `next start`): Node server with config-level redirects.
 * - NEXT_OUTPUT=export (CI → cPanel): fully static export to /out.
 *   Redirects don't exist in static output — public/.htaccess carries them
 *   on the Apache/cPanel side instead. Keep both lists in sync.
 */
const isStaticExport = process.env.NEXT_OUTPUT === "export";

const nextConfig: NextConfig = {
  // OneDrive kept file locks on the default ".next" dir on this machine, so
  // local server builds use ".build". Export builds (CI) must keep the
  // default distDir — a custom one redirects the static export away from
  // the "out" directory the workflow publishes.
  ...(isStaticExport ? {} : { distDir: ".build" }),
  ...(isStaticExport
    ? { output: "export" as const }
    : {
        async redirects() {
          return [
            // Locale entry
            { source: "/", destination: "/en", permanent: false },
            // 301s from the old template site's camelCase routes (SEO audit §05)
            { source: "/services/userSupport", destination: "/en/services/managed-it-support", permanent: true },
            { source: "/services/cyberSecurity", destination: "/en/services/cybersecurity", permanent: true },
            { source: "/services/cloud", destination: "/en/services/cloud-backup-dr", permanent: true },
            { source: "/services/consultant", destination: "/en/services/managed-it-support", permanent: true },
            { source: "/services/technical", destination: "/en/services/managed-it-support", permanent: true },
            { source: "/services/trading", destination: "/en/services/general-trading", permanent: true },
            { source: "/blog", destination: "/en/insights", permanent: true },
            { source: "/blog/:path*", destination: "/en/insights", permanent: true },
            { source: "/about", destination: "/en/about", permanent: true },
            { source: "/testimonial", destination: "/en/sectors", permanent: true },
            { source: "/contact", destination: "/en/contact", permanent: true },
          ];
        },
      }),
};

export default nextConfig;
