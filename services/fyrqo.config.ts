import { defineConfig } from 'fyrqo/config'
import { securityHeaders } from 'fyrqo/plugins'

export default defineConfig({
  app: {
    lang: 'en',
    head: '<link rel="icon" href="/favicon.svg" type="image/svg+xml"><meta name="theme-color" content="#FF6A00">',
  },
  // The strictest headers: a CSP with Trusted Types, Subresource Integrity, no framing. See /docs/security.
  plugins: [securityHeaders({ preset: 'strict' })],
  // Each entry has its own routes and production listener.
  services: {
    web: { entry: 'src/server.ts', port: 3100 },
    api: { entry: 'services/api/server.ts', port: 3101 },
  },
  isolation: 'error',
  create: {"types":"contracts","schema":"fyrqo","apiDir":""},
})
