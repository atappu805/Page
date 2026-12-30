import fs from 'node:fs'
import path from 'node:path'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

function copyRootStaticAssets() {
  const staticExts = new Set(['.jpg', '.jpeg', '.png', '.webp', '.svg', '.ico', '.txt', '.xml'])
  const skipFiles = new Set(['index.html'])
  return {
    name: 'copy-root-static-assets',
    closeBundle() {
      const rootDir = process.cwd()
      const distDir = path.resolve(rootDir, 'dist')
      for (const entry of fs.readdirSync(rootDir, { withFileTypes: true })) {
        if (!entry.isFile()) continue
        const name = entry.name
        if (skipFiles.has(name)) continue
        const ext = path.extname(name).toLowerCase()
        if (staticExts.has(ext) || name === 'jam.html' || name.startsWith('google')) {
          fs.copyFileSync(path.join(rootDir, name), path.join(distDir, name))
        }
      }
    },
  }
}

export default defineConfig({
  plugins: [react(), copyRootStaticAssets()],
  build: {
    outDir: 'dist',
  },
})
