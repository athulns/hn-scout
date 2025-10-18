/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    domains: ['hn.algolia.com'],
  },
};

module.exports = nextConfig;
