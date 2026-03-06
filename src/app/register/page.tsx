'use client'
 
import { useActionState } from 'react'
import { useFormStatus } from 'react-dom'
import { register } from '@/lib/actions'
import Link from 'next/link'
 
export default function RegisterPage() {
  const [errorMessage, dispatch] = useActionState(register, undefined)
 
  return (
    <div className="flex min-h-screen items-center justify-center">
      <form action={dispatch} className="flex flex-col gap-4 p-8 border rounded shadow-lg w-full max-w-md">
        <h1 className="text-3xl font-bold mb-6">Create Account</h1>
        <div>
          <label className="block text-sm font-medium mb-1" htmlFor="name">
            Full Name
          </label>
          <input
            className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
            id="name"
            type="text"
            name="name"
            placeholder="John Doe"
          />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1" htmlFor="email">
            Email
          </label>
          <input
            className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
            id="email"
            type="email"
            name="email"
            placeholder="user@example.com"
            required
          />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1" htmlFor="password">
            Password
          </label>
          <input
            className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
            id="password"
            type="password"
            name="password"
            required
            minLength={6}
          />
        </div>
        <div aria-live="polite" aria-atomic="true">
          {errorMessage && <p className="text-sm text-red-500">{errorMessage}</p>}
        </div>
        <RegisterButton />
        <p className="text-sm text-center text-muted-foreground mt-4">
          Already have an account?{' '}
          <Link href="/login" className="text-primary hover:underline">
            Login
          </Link>
        </p>
      </form>
    </div>
  )
}
 
function RegisterButton() {
  const { pending } = useFormStatus()
 
  return (
    <button className="inline-flex h-10 items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground shadow transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50" aria-disabled={pending}>
      {pending ? 'Creating account...' : 'Register'}
    </button>
  )
}
