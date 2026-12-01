import type { NextConfig } from "next"

// GitHub Pages serves the site from /pinea-ui-kit; set NEXT_PUBLIC_BASE_PATH there.
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || undefined

const nextConfig: NextConfig = {
  output: "export",
  basePath,
  trailingSlash: true,
  images: { unoptimized: true },
}

export default nextConfig
