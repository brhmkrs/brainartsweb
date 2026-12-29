import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // the features page repeated the home page and was removed
  redirects: async () => [{ source: "/ozellikler", destination: "/", permanent: true }],
};

export default nextConfig;
