import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  redirects() {
    return [
      { source: "/academy", destination: "/links", permanent: false },
      { source: "/manager", destination: "/about", permanent: false },
      { source: "/players", destination: "/works", permanent: false },
      { source: "/shop", destination: "/clothes", permanent: false },
      { source: "/uniforms", destination: "/clothes", permanent: false },
    ];
  },
};

export default nextConfig;
