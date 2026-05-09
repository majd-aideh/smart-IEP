/** @type {import('next').NextConfig} */
const nextConfig = {
  // PWA-ready — works on iOS & Android via browser
  reactStrictMode: true,
  // Optimised images
  images: { unoptimized: true },
  // Arabic RTL support
  i18n: undefined,
}

module.exports = nextConfig
