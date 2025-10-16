import { DefaultSession } from "next-auth"

declare module "next-auth" {
  interface Session {
    user: {
      id: string
      evmAddress?: string
      farcasterId?: string
      bio?: string
      website?: string
    } & DefaultSession["user"]
  }

  interface User {
    evmAddress?: string
    farcasterId?: string
    bio?: string
    website?: string
  }
}

declare module "next-auth/jwt" {
  interface JWT {
    id: string
  }
}
