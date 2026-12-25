/** @type {import('next').NextConfig} */
const nextConfig = {
  // Lets a second dev server (e.g. a local test run) use its own build folder.
  distDir: process.env.NEXT_DIST_DIR || '.next',
  compress: true,
  poweredByHeader: false,
  images: { remotePatterns: [] },
  // Old ad links keep working (query strings such as utm_* are carried over).
  async redirects() {
    return [
      { source: '/pawn-software', destination: '/risepledge/free-trial', permanent: true },
      { source: '/pawn-software/pay', destination: '/risepledge/pay', permanent: true },
    ];
  },
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'X-Frame-Options', value: 'DENY' },
          { key: 'X-XSS-Protection', value: '1; mode=block' },
        ],
      },
      {
        source: '/:all*(svg|jpg|png|webp|ico|woff2)',
        headers: [{ key: 'Cache-Control', value: 'public, max-age=31536000, immutable' }],
      },
      {
        source: '/_next/static/(.*)',
        headers: [{ key: 'Cache-Control', value: 'public, max-age=31536000, immutable' }],
      },
    ];
  },
};

module.exports = nextConfig;
