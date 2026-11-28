/** @type {import('next').NextConfig} */
const nextConfig = {
  /* config options here */
  images: {
    dangerouslyAllowLocalIP: true,
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '**', // Matches any and all domains
      },
      {
        protocol: 'http',
        hostname: '**', // Optional: Also matches non-secure domains
      },
    ],
  },


  reactCompiler: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },

  allowedDevOrigins: [
    '10.242.153.26',
    'localhost:3000',
  ],
};

export default nextConfig;
