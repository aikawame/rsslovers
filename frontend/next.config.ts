import type { NextConfig } from 'next'
import path from 'path'

const rootDir = path.join(__dirname, '..')
const stylesDir = path.join(__dirname, 'styles')

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  reactStrictMode: true,
  outputFileTracingRoot: rootDir,
  sassOptions: {
    includePaths: [stylesDir],
    additionalData: `@use "${stylesDir}/variables" as *;`,
    quietDeps: true
  },
  turbopack: {
    root: rootDir,
    rules: {
      '*.yml': {
        loaders: ['yaml-loader'],
        as: '*.js'
      }
    }
  }
}

export default nextConfig
