import { setupConvexAuthServer } from "@convex-dev/auth/ssr";
import { api } from "@convex/_generated/api";

import { env } from "@/env";

export const auth = setupConvexAuthServer({
  convexUrl: env.NEXT_PUBLIC_CONVEX_URL,
  refreshSession: api.auth.refreshSession,
  signOut: api.auth.signOut,
  // Allowlist of every function that creates a session. Anything else gets a 403.
  signIn: [api.auth.signInWithUsernamePassword, api.auth.signUpWithUsernamePassword],
  cookieOptions: { secure: env.NODE_ENV === "production" },
});
