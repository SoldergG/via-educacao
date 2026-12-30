import path from "node:path";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  turbopack: {
    root: path.resolve(__dirname),
  },
  // Endereços do portal que saiu do site: vão para a página inicial.
  async redirects() {
    return [
      { source: "/e-educa/:path*", destination: "/", permanent: false },
      { source: "/certificacoes", destination: "/", permanent: false },
      { source: "/admin/eeduca", destination: "/admin", permanent: false },
    ];
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "bvhlvxaoeiiijokdldep.supabase.co",
        pathname: "/storage/v1/object/public/**",
      },
    ],
  },
};

export default nextConfig;
