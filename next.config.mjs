/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  basePath: '/PersonalWebsite',
  turbopack: {
    root: process.cwd(),
  },
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
}

export default nextConfig
