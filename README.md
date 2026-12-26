# `tanstackStartCookies()` splits TanStack Start's server module into an extra entry

A TanStack Start app on Cloudflare Workers with Better Auth, `tanstackStartCookies()` and one server function.

```sh
bun install
bun run build
bun run count
```

The build prints `[INEFFECTIVE_CHUNK_OPTIMIZATION]` and the Worker has 26 files.

Then edit `node_modules/better-auth/dist/integrations/tanstack-start.mjs`: remove `const { setCookie } = await import("@tanstack/react-start/server")` from the hook and add `import { setCookie } from "@tanstack/react-start/server"` at the top. Build again: no warning, and 20 files.

`bun run preview` and a request to `/api/sign-up` return the `better-auth.session_token` cookie both ways.
