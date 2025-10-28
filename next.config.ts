// import type { NextConfig } from "next";

// const nextConfig: NextConfig = {
//   reactStrictMode: true,
//   i18n: {
//     locales: ["en", "hi"],
//     defaultLocale: "en"
//   }
// };

// export default nextConfig;

import type { NextConfig } from "next";
const isProd = process.env.NODE_ENV === "production";

const nextConfig: NextConfig = {
  eslint: {
    ignoreDuringBuilds: isProd, // Skip ESLint in production builds
  },
  typescript: {
    ignoreBuildErrors: isProd, // Skip TypeScript errors in production builds
  },
  images: {
    // domains: ['lon1.digitaloceanspaces.com'],
  },
};

export default nextConfig;
