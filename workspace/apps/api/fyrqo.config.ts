import { defineConfig } from 'fyrqo/config'
import { securityHeaders } from 'fyrqo/plugins'

export default defineConfig({
  // The strictest headers: a CSP with Trusted Types, Subresource Integrity, no framing. See /docs/security.
  plugins: [securityHeaders({ preset: 'strict' })],
  create: {"types":"contracts","schema":"fyrqo","apiDir":"api","contractsPackage":"@workspace/contracts"},
})
