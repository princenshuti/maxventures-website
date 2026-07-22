import type { NextConfig } from "next";

const nextConfig: NextConfig = {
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
};

export default nextConfig;
