import base44 from "@base44/vite-plugin"
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import path from 'path'

// https://vite.dev/config/
export default defineConfig({
  resolve: {
    alias: [
      { find: '@/api/base44Client', replacement: path.resolve(__dirname, 'src/api/api/baseclient.js') },
      { find: '@/components/admin', replacement: path.resolve(__dirname, 'admin') },
      { find: '@/components/ui', replacement: path.resolve(__dirname, 'src/ui') },
      { find: '@/components', replacement: path.resolve(__dirname, 'src/api/components') },
      { find: '@/api', replacement: path.resolve(__dirname, 'src/api') },
      { find: '@/lib', replacement: path.resolve(__dirname, 'lib') },
      { find: '@lib', replacement: path.resolve(__dirname, 'lib') },
      { find: '@components', replacement: path.resolve(__dirname, 'src/api/components') },
      { find: '@', replacement: path.resolve(__dirname, '.') },
    ]
  },
  plugins: [
    base44({
      legacySDKImports: process.env.BASE44_LEGACY_SDK_IMPORTS === 'true',
      hmrNotifier: true,
      navigationNotifier: true,
      analyticsTracker: true,
      visualEditAgent: true
    }),
    react(),
  ]
});