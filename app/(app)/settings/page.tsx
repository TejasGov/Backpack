'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { 
  LogOut, 
  Bell, 
  Shield, 
  HelpCircle, 
  ChevronRight,
  Loader2,
  Sparkles
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Switch } from '@/components/ui/switch'
import { createClient } from '@/lib/supabase/client'
import { toast } from 'sonner'
import useSWR from 'swr'

const fetcher = async (url: string) => {
  const supabase = createClient()
  const { data: { user } } = await supabase.auth.getUser()
  return user
}

export default function SettingsPage() {
  const { data: user } = useSWR('user', fetcher)
  const [isLoggingOut, setIsLoggingOut] = useState(false)
  const [notificationsEnabled, setNotificationsEnabled] = useState(true)
  const router = useRouter()

  const handleLogout = async () => {
    setIsLoggingOut(true)
    try {
      const supabase = createClient()
      await supabase.auth.signOut()
      toast.success('Logged out successfully')
      router.push('/')
      router.refresh()
    } catch {
      toast.error('Failed to log out')
    } finally {
      setIsLoggingOut(false)
    }
  }

  return (
    <div className="px-4 py-6">
      <div className="mb-6">
        <h1 className="text-2xl font-bold">Settings</h1>
        <p className="text-muted-foreground">
          Manage your account and preferences
        </p>
      </div>

      {/* Account Section */}
      <section className="mb-6">
        <h2 className="text-sm font-semibold text-muted-foreground mb-3 uppercase tracking-wide">
          Account
        </h2>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full bg-primary flex items-center justify-center">
                <Sparkles className="w-6 h-6 text-primary-foreground" />
              </div>
              <div className="flex-1">
                <p className="font-medium">
                  {user?.email || 'Loading...'}
                </p>
                <p className="text-sm text-muted-foreground">
                  Free Plan
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </section>

      {/* Preferences Section */}
      <section className="mb-6">
        <h2 className="text-sm font-semibold text-muted-foreground mb-3 uppercase tracking-wide">
          Preferences
        </h2>
        <Card>
          <CardContent className="divide-y">
            <div className="flex items-center justify-between py-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-muted flex items-center justify-center">
                  <Bell className="w-5 h-5 text-muted-foreground" />
                </div>
                <div>
                  <p className="font-medium">Notifications</p>
                  <p className="text-sm text-muted-foreground">
                    Get reminders for upcoming events
                  </p>
                </div>
              </div>
              <Switch 
                checked={notificationsEnabled}
                onCheckedChange={setNotificationsEnabled}
              />
            </div>
          </CardContent>
        </Card>
      </section>

      {/* Support Section */}
      <section className="mb-6">
        <h2 className="text-sm font-semibold text-muted-foreground mb-3 uppercase tracking-wide">
          Support
        </h2>
        <Card>
          <CardContent className="divide-y">
            <button className="w-full flex items-center justify-between py-4 hover:bg-muted/50 transition-colors -mx-4 px-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-muted flex items-center justify-center">
                  <HelpCircle className="w-5 h-5 text-muted-foreground" />
                </div>
                <div className="text-left">
                  <p className="font-medium">Help & FAQ</p>
                  <p className="text-sm text-muted-foreground">
                    Get answers to common questions
                  </p>
                </div>
              </div>
              <ChevronRight className="w-5 h-5 text-muted-foreground" />
            </button>
            
            <button className="w-full flex items-center justify-between py-4 hover:bg-muted/50 transition-colors -mx-4 px-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-muted flex items-center justify-center">
                  <Shield className="w-5 h-5 text-muted-foreground" />
                </div>
                <div className="text-left">
                  <p className="font-medium">Privacy Policy</p>
                  <p className="text-sm text-muted-foreground">
                    How we handle your data
                  </p>
                </div>
              </div>
              <ChevronRight className="w-5 h-5 text-muted-foreground" />
            </button>
          </CardContent>
        </Card>
      </section>

      {/* Logout */}
      <Button 
        variant="outline" 
        className="w-full text-destructive hover:text-destructive hover:bg-destructive/10"
        onClick={handleLogout}
        disabled={isLoggingOut}
      >
        {isLoggingOut ? (
          <>
            <Loader2 className="w-4 h-4 mr-2 animate-spin" />
            Logging out...
          </>
        ) : (
          <>
            <LogOut className="w-4 h-4 mr-2" />
            Log Out
          </>
        )}
      </Button>

      {/* Version */}
      <p className="text-center text-xs text-muted-foreground mt-6">
        Backpack Brain v1.0.0
      </p>
    </div>
  )
}
