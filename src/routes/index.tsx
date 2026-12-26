import { createFileRoute } from "@tanstack/react-router"

import { signOut } from "../session"

export const Route = createFileRoute("/")({
  component: () => (
    <button onClick={() => signOut()} type="button">
      Sign out
    </button>
  ),
})
