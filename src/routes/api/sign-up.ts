import { createFileRoute } from "@tanstack/react-router"

import { auth } from "../../auth"

export const Route = createFileRoute("/api/sign-up")({
  server: {
    handlers: {
      GET: async () => {
        const { user } = await auth.api.signUpEmail({
          body: { email: `${crypto.randomUUID()}@example.com`, name: "Someone", password: "a-long-password" },
        })

        return Response.json({ user: user.email })
      },
    },
  },
})
