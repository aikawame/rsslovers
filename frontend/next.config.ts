import type { NextConfig } from 'next'
import path from 'path'

const appDir = __dirname
const stylesDir = path.join(appDir, 'styles')

const nextConfig: NextConfig = {
  reactStrictMode: true,
  outputFileTracingRoot: appDir,
  sassOptions: {
    includePaths: [stylesDir],
    additionalData: `@use "${stylesDir}/variables" as *;`,
    quietDeps: true
  },
  turbopack: {
    root: appDir,
    rules: {
      '*.yml': {
        loaders: ['yaml-loader'],
        as: '*.js'
      }
    }
  },
  images: {
    unoptimized: true
  }
}

export default nextConfig
