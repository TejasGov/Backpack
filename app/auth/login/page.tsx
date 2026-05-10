'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { Loader2, ArrowLeft } from 'lucide-react'
import { createClient } from '@/lib/supabase/client'
import { toast } from 'sonner'
import { NeoCard, NeoButton, NeoInput } from '@/components/neo-ui'

export default function LoginPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const router = useRouter()

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setIsLoading(true)

    try {
      const supabase = createClient()
      const { error } = await supabase.auth.signInWithPassword({
        email,
        password,
      })

      if (error) {
        toast.error(error.message)
        return
      }

      toast.success('Welcome back!')
      router.push('/inbox')
      router.refresh()
    } catch {
      toast.error('Something went wrong. Please try again.')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#f3f4f6]">
      {/* Header */}
      <header className="h-16 border-b-2 border-black bg-white flex items-center px-4">
        <Link href="/" className="flex items-center gap-2 font-bold text-sm uppercase hover:bg-gray-100 px-3 py-2 -ml-3 transition-colors">
          <ArrowLeft className="w-4 h-4" />
          Back
        </Link>
      </header>

      <div className="flex-1 flex items-center justify-center px-4 py-12">
        <NeoCard className="w-full max-w-md p-0 bg-white">
          {/* Header */}
          <div className="border-b-2 border-black bg-[#bef264] p-6">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-black text-white flex items-center justify-center font-black text-xl shadow-[2px_2px_0px_0px_white]">
                B
              </div>
              <div>
                <h1 className="text-2xl font-black uppercase">Welcome Back</h1>
                <p className="font-mono text-sm">Sign in to your account</p>
              </div>
            </div>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="p-6 space-y-4">
            <div className="space-y-2">
              <label htmlFor="email" className="block font-bold text-sm uppercase">
                Email
              </label>
              <NeoInput
                id="email"
                type="email"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                disabled={isLoading}
                autoComplete="email"
              />
            </div>

            <div className="space-y-2">
              <label htmlFor="password" className="block font-bold text-sm uppercase">
                Password
              </label>
              <NeoInput
                id="password"
                type="password"
                placeholder="Your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                disabled={isLoading}
                autoComplete="current-password"
              />
            </div>

            <NeoButton type="submit" variant="primary" className="w-full" disabled={isLoading}>
              {isLoading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Signing in...
                </>
              ) : (
                'Sign in'
              )}
            </NeoButton>
          </form>

          {/* Footer */}
          <div className="border-t-2 border-black bg-gray-100 p-4 text-center">
            <p className="font-mono text-sm">
              Don&apos;t have an account?{' '}
              <Link href="/auth/sign-up" className="font-bold underline hover:bg-[#bef264] px-1">
                Sign up
              </Link>
            </p>
          </div>
        </NeoCard>
      </div>
    </div>
  )
}
