'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { Loader2, ArrowLeft } from 'lucide-react'
import { createClient } from '@/lib/supabase/client'
import { toast } from 'sonner'
import { NeoCard, NeoButton, NeoInput } from '@/components/neo-ui'

export default function SignUpPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const router = useRouter()

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    
    if (password !== confirmPassword) {
      toast.error('Passwords do not match')
      return
    }

    if (password.length < 6) {
      toast.error('Password must be at least 6 characters')
      return
    }

    setIsLoading(true)

    try {
      const supabase = createClient()
      const { data, error } = await supabase.auth.signUp({
        email,
        password,
      })

      if (error) {
        toast.error(error.message)
        return
      }

      toast.success('Account created successfully!')
      
      // If email confirmations are turned off in Supabase, the user is logged in automatically.
      // We can just redirect to the inbox.
      router.push('/inbox')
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
          <div className="border-b-2 border-black bg-[#67e8f9] p-6">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-black text-white flex items-center justify-center font-black text-xl shadow-[2px_2px_0px_0px_white]">
                B
              </div>
              <div>
                <h1 className="text-2xl font-black uppercase">Create Account</h1>
                <p className="font-mono text-sm">Start organizing school chaos</p>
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
                placeholder="At least 6 characters"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                disabled={isLoading}
                autoComplete="new-password"
              />
            </div>

            <div className="space-y-2">
              <label htmlFor="confirmPassword" className="block font-bold text-sm uppercase">
                Confirm Password
              </label>
              <NeoInput
                id="confirmPassword"
                type="password"
                placeholder="Confirm your password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                required
                disabled={isLoading}
                autoComplete="new-password"
              />
            </div>

            <NeoButton type="submit" variant="primary" className="w-full" disabled={isLoading}>
              {isLoading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Creating account...
                </>
              ) : (
                'Create Account'
              )}
            </NeoButton>

            <p className="text-center text-xs font-mono text-gray-500 pt-2">
              By creating an account, you agree to our Terms of Service and Privacy Policy.
            </p>
          </form>

          {/* Footer */}
          <div className="border-t-2 border-black bg-gray-100 p-4 text-center">
            <p className="font-mono text-sm">
              Already have an account?{' '}
              <Link href="/auth/login" className="font-bold underline hover:bg-[#bef264] px-1">
                Sign in
              </Link>
            </p>
          </div>
        </NeoCard>
      </div>
    </div>
  )
}
