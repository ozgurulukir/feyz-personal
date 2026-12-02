/** @type {import('next').NextConfig} */
const isGitHubPages = process.env.DEPLOY_TARGET === 'github-pages'

const nextConfig = {
  reactStrictMode: false,
  images: {
    // GitHub Pages has no image optimizer, so serve source images as-is.
    unoptimized: isGitHubPages,
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '*.airtableusercontent.com'
      },
      {
        protocol: 'https',
        hostname: 'dl.airtable.com'
      }
    ]
  }
}

if (isGitHubPages) {
  nextConfig.output = 'export'
  nextConfig.trailingSlash = true
  // `basePath` must not end with a slash; configure-pages already returns a
  // clean value, but local builds may not.
  nextConfig.basePath =
    process.env.PAGES_BASE_PATH?.replace(/\/+$/, '') || undefined
}

module.exports = nextConfig
