import site from './site.config.js';

const todo = JSON.stringify(site).match(/YOUR_[A-Z_]+/g);
if (todo) {
  console.warn(`\n⚠  site.config.js still has placeholders: ${[...new Set(todo)].join(', ')}\n`);
}

/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  trailingSlash: true,
  images: { unoptimized: true },
};

export default nextConfig;
