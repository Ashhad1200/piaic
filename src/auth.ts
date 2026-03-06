import NextAuth from "next-auth"
import Credentials from "next-auth/providers/credentials"
import { compare } from "bcryptjs"
import { z } from "zod"
import { prisma } from "@/lib/prisma"
import { authConfig } from "@/auth.config"

const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(6),
})

export const { handlers, auth, signIn, signOut } = NextAuth({
  ...authConfig,
  trustHost: true,
  providers: [
    Credentials({
      async authorize(credentials) {
        try {
          console.log("Authorize attempt for:", credentials?.email)
          const parsedCredentials = loginSchema.safeParse(credentials)

          if (parsedCredentials.success) {
            const { email, password } = parsedCredentials.data
            const user = await prisma.user.findUnique({ where: { email } })
            
            if (!user) {
              console.log("User not found in DB:", email)
              return null
            }
            
            const passwordsMatch = await compare(password, user.password)
            console.log("Passwords match:", passwordsMatch)

            if (passwordsMatch) {
              return {
                id: user.id,
                email: user.email,
                name: user.name,
                role: user.role,
              }
            }
          }

          console.log("Invalid credentials format or password mismatch")
          return null
        } catch (error) {
          console.error("Authorize error:", error)
          return null
        }
      },
    }),
  ],
})
