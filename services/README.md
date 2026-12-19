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

- services, app-api. Use contracts for API types (fyrqo).
- API example at /api/hello in dev.
- Use `bunx fyrqo dev --all` for the gateway and `bunx fyrqo build --all` for both outputs. Add `--parallel=2` for concurrent builds.
- Use `--service <name>` when adding files. Each service owns the routes next to its server entry. See https://www.fyrqo.com/docs/services.
Each service builds into its own dist/<service> directory. Use bunx fyrqo start to run the builds.
- Backend: TypeScript (`backend.runtime` `ts`, the default).
