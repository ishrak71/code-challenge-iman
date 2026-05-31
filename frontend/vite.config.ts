import path from 'path'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],

  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
      '@shared': path.resolve(__dirname, '../shared/src'),
    },
  },

  // Pre-bundle heavy dependencies so dev-server HMR stays fast
  optimizeDeps: {
    include: [
      'react',
      'react-dom',
      'react-router-dom',
      'antd',
      '@ant-design/icons',
      'styled-components',
      '@tanstack/react-query',
      'zustand',
      'axios',
      'js-cookie',
    ],
  },

  // Strip console/debugger calls from production output
  esbuild: {
    drop: process.env.NODE_ENV === 'production' ? ['console', 'debugger'] : [],
  },

  build: {
    target: 'esnext',           // modern output — no unnecessary transpilation
    minify: 'esbuild',          // fastest minifier
    cssMinify: true,
    sourcemap: false,
    reportCompressedSize: false, // skip gzip reporting for faster CI builds
    chunkSizeWarningLimit: 1000, // antd chunks are large by nature

    rollupOptions: {
      output: {
        // Keep entry and async-page chunks easy to identify
        chunkFileNames: 'assets/[name]-[hash].js',
        entryFileNames: 'assets/[name]-[hash].js',
        assetFileNames: 'assets/[name]-[hash][extname]',

        manualChunks(id) {
          if (!id.includes('node_modules')) return

          // Extract the exact package name to avoid false path matches
          const scoped = id.match(/node_modules\/@([^/]+)\/([^/]+)/)
          const pkg    = scoped
            ? `@${scoped[1]}/${scoped[2]}`
            : (id.match(/node_modules\/([^/]+)/) ?? [])[1]

          if (!pkg) return

          // Antd isolated — heaviest chunk (~215 kB), rarely changes → long-lived cache
          if (pkg === 'antd' || pkg.startsWith('@ant-design')) return 'chunk-antd'

          // React ecosystem in one chunk (~285 kB).
          // Rollup emits "circular chunk" warnings here because React's own
          // sub-packages (scheduler, loose-envify, etc.) have internal cycles
          // that are impossible to split cleanly — the warnings are harmless
          // and the output is correct.
          if (
            ['react', 'react-dom', 'react-router', 'react-router-dom',
             'zustand', 'styled-components'].includes(pkg) ||
            pkg.startsWith('@tanstack')
          ) return 'chunk-react'

          // Pure utilities with no React dependency (axios, js-cookie, etc.)
          return 'chunk-vendor'
        },
      },
    },
  },

  server: {
    port: 5173,
    proxy: {
      '/api': {
        target: 'http://localhost:3000',
        changeOrigin: true,
      },
      '/socket.io': {
        target: 'http://localhost:3000',
        changeOrigin: true,
        ws: true,
      },
    },
  },
})
