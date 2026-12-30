# Fyrqo app

```sh
bun run dev      # http://localhost:3977 or the next free port
bun run typecheck
bun run lint
bun run test
bun run build    # production build into dist/
bun run preview  # serve the build
```

- Pages live in `src/routes` (`+page.tsx`, `+layout.tsx`, `+server.ts`, `+404.tsx`).
- Components that use `signal()` or event handlers become islands automatically. Everything else ships as HTML only.

Read the project's `create` settings before adding an endpoint. Preview with
`bunx fyrqo g route '/users/[id]' --methods GET,PATCH --dry-run`. In a service project supply
`--service <name>`. Add a feature later with commands such as `bunx fyrqo add i18n --dry-run`.

Run `bunx fyrqo check` to list islands and setup issues. Use `bunx fyrqo generate page /account`
to add a route. See [the guide](https://www.fyrqo.com/docs/quick-start) and
[local assistant tools](https://www.fyrqo.com/docs/ai).

## This app

- single, app-api. Use contracts for API types (fyrqo).
- API example at /api/hello in dev.
- Adapter: Rust (`fyrqo/adapters/rust`). `bun run build` writes one native binary, `dist/server/app`, plus a `Dockerfile`.
- Backend: Rust (`backend: { runtime: 'rust' }`). You still write TypeScript. After a save `bun run dev` answers with it at once, and with the Rust server when that is compiled (needs cargo; `bunx fyrqo dev --runtime ts` stays with Bun). `bun run build` compiles pages, layouts, loaders, actions and endpoints to Rust and lists what stays JavaScript.
- `server/` is a Rust crate. Functions marked `#[fyrqo::export]` in `server/src/lib.rs` are imported in TS from `'rust:rust_app_server'` (types: `.fyrqo/types/rust.d.ts`, written by `fyrqo sync`).
