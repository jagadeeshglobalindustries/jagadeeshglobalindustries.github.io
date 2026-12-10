/** @type {import('next').NextConfig} */
const repo = process.env.GITHUB_REPOSITORY?.split('/')[1] || '';
const owner = process.env.GITHUB_REPOSITORY_OWNER?.toLowerCase() || '';
const isUserSite = owner ? repo.toLowerCase() === `${owner}.github.io` : false;
const basePath = process.env.GITHUB_ACTIONS && !isUserSite && repo ? `/${repo}` : '';

const nextConfig = {
  output: 'export',
  trailingSlash: true,
  images: { unoptimized: true },
  basePath,
  assetPrefix: basePath || undefined,
};

module.exports = nextConfig;
