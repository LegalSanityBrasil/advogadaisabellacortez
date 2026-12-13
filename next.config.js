/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    formats: ["image/avif", "image/webp"],
  },
  async rewrites() {
    return [
      { source: "/agentes", destination: "/agentes/index.html" },
      { source: "/triagem", destination: "/triagem/index.html" },
    ];
  },
};

module.exports = nextConfig;
