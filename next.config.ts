// next.config.js - SIMPLE CONFIG
/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '**',
      },
    ],
  },
  // Disable TypeScript errors during build
  typescript: {
    ignoreBuildErrors: true,
  },
  experimental: {
    middleware: true, // Keep this for backward compatibility
  },
};

module.exports = nextConfig;
