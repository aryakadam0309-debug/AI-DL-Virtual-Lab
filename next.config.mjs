
/** @type {import('next').NextConfig} */
const nextConfig = {
  allowedDevOrigins: ["10.10.127.132"],
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
}

export default nextConfig
