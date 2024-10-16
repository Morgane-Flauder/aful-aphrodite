import createNextIntlPlugin from 'next-intl/plugin';

const withNextIntl = createNextIntlPlugin();

/** @type {import('next').NextConfig} */

const nextConfig = {
  webpack: (config) => {
       config.resolve.alias.canvas = false;
       return config;
     },
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'cdn.sanity.io',
        port: '',
      },
    ],
  },
  productionBrowserSourceMaps: true,
};

export default withNextIntl(nextConfig);
