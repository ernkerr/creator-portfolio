import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  turbopack: {
    root: __dirname,
  },
  // Serve the private tools hub (separate app) under erin-codes.com/admin.
  async rewrites() {
    return [
      { source: "/admin", destination: "https://brand-manager-web.vercel.app/admin" },
      { source: "/admin/:path*", destination: "https://brand-manager-web.vercel.app/admin/:path*" },
    ];
  },
  // Crossposter is a full app with its own login; redirect (not rewrite) so
  // OAuth callbacks and session cookies live on its own host.
  async redirects() {
    return [
      { source: "/crossposter", destination: "https://crossposter-nine.vercel.app", permanent: false },
      { source: "/crossposter/:path*", destination: "https://crossposter-nine.vercel.app/:path*", permanent: false },
      // Her link in bio moved to Goose Tools (sections, pinned links, links by text, visit and
      // tap counts). The bio link stays erin-codes.com/links; the query string (utm tags) goes
      // along. Temporary, so it can come back here without browsers holding on to it.
      { source: "/links", destination: "https://goosetools.com/@erin.codes", permanent: false },
    ];
  },
};

export default nextConfig;
