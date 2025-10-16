import { NextAuthOptions } from "next-auth"
import CredentialsProvider from "next-auth/providers/credentials"
import { PrismaClient } from "@prisma/client"
import bcrypt from "bcryptjs"
import NextAuth from "next-auth"

const prisma = new PrismaClient()

export const authOptions: NextAuthOptions = {
  secret: process.env.NEXTAUTH_SECRET,
  providers: [
    CredentialsProvider({
      name: "credentials",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" }
      },
      async authorize(credentials) {
        console.log('🔐 Credentials received:', { email: credentials?.email, hasPassword: !!credentials?.password })
        
        if (!credentials?.email || !credentials?.password) {
          console.log('❌ Missing credentials')
          return null
        }

        const user = await prisma.user.findUnique({
          where: {
            email: credentials.email
          }
        })

        console.log('👤 User found:', { id: user?.id, email: user?.email, hasPassword: !!user?.password })

        if (!user || !user.password) {
          console.log('❌ User not found or no password')
          return null
        }

        const isPasswordValid = await bcrypt.compare(
          credentials.password,
          user.password
        )

        console.log('🔑 Password valid:', isPasswordValid)

        if (!isPasswordValid) {
          console.log('❌ Invalid password')
          return null
        }

        console.log('✅ Login successful for user:', user.email)
        return {
          id: user.id,
          email: user.email,
          name: user.name,
          image: user.image,
        }
      }
    }),
  ],
  callbacks: {
    async session({ session, token }) {
      if (session.user && token?.sub) {
        session.user.id = token.sub
        // 获取用户的额外信息
        const userData = await prisma.user.findUnique({
          where: { id: token.sub },
          select: {
            image: true,
            evmAddress: true,
            farcasterId: true,
            bio: true,
            website: true,
          }
        })
        
        if (userData) {
          session.user.image = userData.image || undefined
          session.user.evmAddress = userData.evmAddress || undefined
          session.user.farcasterId = userData.farcasterId || undefined
          session.user.bio = userData.bio || undefined
          session.user.website = userData.website || undefined
        }
      }
      return session
    },
    async jwt({ token, user }) {
      if (user) {
        token.sub = user.id
      }
      return token
    },
  },
  pages: {
    signIn: '/auth/signin',
  },
  session: {
    strategy: "jwt",
  },
}

const handler = NextAuth(authOptions)
export const auth = handler.auth
