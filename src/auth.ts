import { betterAuth } from "better-auth"
import { tanstackStartCookies } from "better-auth/tanstack-start"

export const auth = betterAuth({
  baseURL: "http://localhost",
  emailAndPassword: { enabled: true },
  plugins: [tanstackStartCookies()],
  secret: "a-secret-that-is-only-used-by-this-reproduction",
})
