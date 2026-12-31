import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  output: 'export',
  images: {
    unoptimized: true
  },
  transpilePackages: ['@nftr/icons', '@nftr/tokens']
};

export default nextConfig;
