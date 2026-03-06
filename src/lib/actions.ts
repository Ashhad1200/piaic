'use server'
 
import { signIn } from '@/auth'
import { AuthError } from 'next-auth'
import { prisma } from '@/lib/prisma'
import { hash } from 'bcryptjs'
import { redirect } from 'next/navigation'

export async function register(prevState: string | undefined, formData: FormData) {
  try {
    const email = formData.get('email') as string
    const password = formData.get('password') as string
    const name = formData.get('name') as string

    if (!email || !password) return 'Email and password are required.'

    const existingUser = await prisma.user.findUnique({ where: { email } })
    if (existingUser) return 'User already exists.'

    const hashedPassword = await hash(password, 12)
    await prisma.user.create({
      data: {
        email,
        password: hashedPassword,
        name,
      }
    })
  } catch (error: any) {
    if (error.message === 'NEXT_REDIRECT' || error.digest?.includes('NEXT_REDIRECT')) throw error
    return 'Failed to create account.'
  }
  redirect('/login')
}
 
export async function authenticate(
  prevState: string | undefined,
  formData: FormData,
) {
  try {
    console.log("Authenticating user...")
    await signIn('credentials', {
      ...Object.fromEntries(formData),
      redirectTo: '/dashboard',
    })
  } catch (error: any) {
    if (error instanceof AuthError) {
      console.error("Auth Error Type:", error.type)
      switch (error.type) {
        case 'CredentialsSignin':
          return 'Invalid credentials.'
        default:
          return 'Something went wrong.'
      }
    }
    
    if (error.message === 'NEXT_REDIRECT' || error.digest?.includes('NEXT_REDIRECT')) {
      throw error
    }
    
    console.error("Non-Auth Error during signin:", error)
    return 'An unexpected error occurred.'
  }
}