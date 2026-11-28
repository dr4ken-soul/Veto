import type { NextConfig } from 'next';

const config: NextConfig = {
  transpilePackages: ['@veto/shared'],
  reactStrictMode: true,
};

export default config;
