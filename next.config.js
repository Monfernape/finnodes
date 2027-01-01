/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    // Reuse recently viewed pages within this browser session.
    staleTimes: { dynamic: 30, static: 30 },
  },
};

module.exports = nextConfig;
