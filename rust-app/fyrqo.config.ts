import { rustAdapter } from 'fyrqo/adapters/rust'
import { defineConfig } from 'fyrqo/config'
import { securityHeaders } from 'fyrqo/plugins'

export default defineConfig({
  app: {
    lang: 'en',
    head: '<link rel="icon" href="/favicon.svg" type="image/svg+xml"><meta name="theme-color" content="#FF6A00">',
  },
  // The strictest headers: a CSP with Trusted Types, Subresource Integrity, no framing. See /docs/security.
  plugins: [securityHeaders({ preset: 'strict' })],
  adapter: rustAdapter(),
  // Pages, loaders and endpoints compile to Rust. In dev the TypeScript answers until that is ready.
  backend: { runtime: 'rust' },
  create: {"types":"contracts","schema":"fyrqo","apiDir":"api"},
})
