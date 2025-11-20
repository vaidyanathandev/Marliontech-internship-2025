/** @type {import('next').NextConfig} */
const nextConfig = {
  transpilePackages: ['@marlion/ui', '@marlion/config', '@marlion/firebase', '@marlion/types'],
  images: {
    domains: ['firebasestorage.googleapis.com', 'lh3.googleusercontent.com'],
  },
};

module.exports = nextConfig;
