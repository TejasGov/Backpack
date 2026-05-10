import Link from 'next/link'
import { 
  Camera, 
  Sparkles, 
  Bell, 
  CheckSquare, 
  Calendar,
  Users,
  ArrowRight,
  Zap,
  ArrowUpRight,
  Upload
} from 'lucide-react'
import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'
import { NeoCard, NeoButton, NeoBadge, NeoMarquee } from '@/components/neo-ui'
import { HowItWorksAnimation } from '@/components/how-it-works-animation'

export default async function LandingPage() {
  let user = null
  try {
    const supabase = await createClient()
    const { data } = await supabase.auth.getUser()
    user = data.user
  } catch (e) {
    console.error('Supabase initialization failed:', e)
  }
  
  if (user) {
    redirect('/inbox')
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#f3f4f6]">
      {/* Ticker */}
      <NeoMarquee>
        NEVER MISS A FIELD TRIP /// AI-POWERED PARENT ASSISTANT /// SNAP, SCAN, DONE /// FREE TO START ///
      </NeoMarquee>

      {/* Header */}
      <header className="h-20 border-b-2 border-black bg-white flex items-center justify-between px-4 md:px-8">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 border-2 border-black overflow-hidden shadow-[2px_2px_0px_0px_#bef264]">
            <img src="/logo.png" alt="Backpack Logo" className="w-full h-full object-cover" />
          </div>
          <span className="font-black text-xl tracking-tighter uppercase hidden sm:block">Backpack</span>
        </div>
        <div className="flex items-center gap-3">
          <Link href="/auth/login">
            <button className="px-4 py-2 font-bold text-sm uppercase tracking-wider hover:bg-gray-100 transition-colors">
              Log in
            </button>
          </Link>
          <Link href="/auth/sign-up">
            <NeoButton variant="lime" icon={<ArrowUpRight className="w-4 h-4" />}>
              Get Started
            </NeoButton>
          </Link>
        </div>
      </header>

      {/* Hero Section */}
      <main className="flex-1">
        <section className="px-4 py-12 md:py-20 max-w-5xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-8 items-center">
            <div className="text-center lg:text-left">
              <NeoBadge color="bg-[#bef264]" className="mb-6 inline-flex items-center gap-2 mx-auto lg:mx-0">
                <Zap className="w-3 h-3" />
                AI-Powered Parent Assistant
              </NeoBadge>
              
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-black uppercase tracking-tight leading-none mb-6">
                Never Miss a Field Trip Again
              </h1>
              
              <p className="text-lg font-mono text-gray-600 mb-8 max-w-lg mx-auto lg:mx-0">
                Snap a photo of any school flyer. Our AI extracts what you need to do, 
                when to do it, and reminds you before it&apos;s too late.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-3 justify-center lg:justify-start">
                <Link href="/auth/sign-up">
                  <NeoButton isFun={true} variant="primary" icon={<ArrowRight className="w-4 h-4" />} className="w-full sm:w-auto">
                    Start Free Today
                  </NeoButton>
                </Link>
                <Link href="#how-it-works">
                  <NeoButton variant="secondary" className="w-full sm:w-auto">
                    See How It Works
                  </NeoButton>
                </Link>
              </div>
            </div>

            {/* Hero Visual - Stacked Cards */}
            <div className="relative">
              <NeoCard color="bg-[#bfdbfe]" className="p-6 rotate-[-2deg] relative z-10">
                <div className="flex justify-between items-start mb-4">
                  <NeoBadge>Field Trip</NeoBadge>
                  <span className="font-mono text-sm font-bold">MAR 15</span>
                </div>
                <h3 className="text-xl font-black mb-2">Science Museum Visit</h3>
                <div className="space-y-2 font-mono text-sm">
                  <div className="flex items-center gap-2">
                    <div className="w-5 h-5 border-2 border-black bg-[#bef264] flex items-center justify-center">
                      <CheckSquare className="w-3 h-3" />
                    </div>
                    <span className="line-through text-gray-500">Sign permission slip</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-5 h-5 border-2 border-black bg-white" />
                    <span>Send $15 for lunch</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-5 h-5 border-2 border-black bg-white" />
                    <span>Pack snack + water</span>
                  </div>
                </div>
              </NeoCard>
              <NeoCard color="bg-[#bbf7d0]" className="p-6 absolute top-8 left-8 -z-10 rotate-[3deg]" noHover>
                <div className="h-32" />
              </NeoCard>
              <NeoCard color="bg-[#fde047]" className="p-6 absolute top-16 left-16 -z-20 rotate-[-1deg]" noHover>
                <div className="h-32" />
              </NeoCard>
            </div>
          </div>
        </section>

        {/* How It Works Animation */}
        <HowItWorksAnimation />

        {/* Features */}
        <section className="px-4 py-16 border-t-2 border-black">
          <div className="max-w-5xl mx-auto">
            <h2 
              className="text-2xl md:text-3xl font-black uppercase border-2 border-black bg-white inline-block px-4 py-2 mb-12"
              style={{ boxShadow: '6px 6px 0px 0px #67e8f9' }}
            >
              Everything You Need
            </h2>
            
            <div className="grid sm:grid-cols-2 gap-6">
              <NeoCard className="p-6 bg-white">
                <div className="w-12 h-12 border-2 border-black bg-[#bbf7d0] flex items-center justify-center mb-4 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
                  <CheckSquare className="w-6 h-6" />
                </div>
                <h3 className="font-black text-lg uppercase mb-2">Smart Action Items</h3>
                <p className="font-mono text-sm text-gray-600">
                  Automatically categorized tasks: things to bring, forms to sign, 
                  money to send, and more.
                </p>
              </NeoCard>
              
              <NeoCard className="p-6 bg-white">
                <div className="w-12 h-12 border-2 border-black bg-[#bfdbfe] flex items-center justify-center mb-4 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
                  <Calendar className="w-6 h-6" />
                </div>
                <h3 className="font-black text-lg uppercase mb-2">Calendar Integration</h3>
                <p className="font-mono text-sm text-gray-600">
                  Events are extracted with dates and times, ready to add to your calendar.
                </p>
              </NeoCard>
              
              <NeoCard className="p-6 bg-white">
                <div className="w-12 h-12 border-2 border-black bg-[#c4b5fd] flex items-center justify-center mb-4 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
                  <Users className="w-6 h-6" />
                </div>
                <h3 className="font-black text-lg uppercase mb-2">Multi-Child Support</h3>
                <p className="font-mono text-sm text-gray-600">
                  Organize action items by child with color-coded profiles.
                </p>
              </NeoCard>
              
              <NeoCard className="p-6 bg-white">
                <div className="w-12 h-12 border-2 border-black bg-[#fde047] flex items-center justify-center mb-4 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
                  <Bell className="w-6 h-6" />
                </div>
                <h3 className="font-black text-lg uppercase mb-2">Smart Reminders</h3>
                <p className="font-mono text-sm text-gray-600">
                  Get reminded at the right time based on due dates and event schedules.
                </p>
              </NeoCard>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="px-4 py-16 border-t-2 border-black bg-black text-white">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-black uppercase mb-4 leading-tight">
              Stop Letting Important School Info Slip Through the Cracks
            </h2>
            <p className="font-mono text-gray-400 mb-8 text-lg">
              Join thousands of parents who never miss a deadline.
            </p>
            <Link href="/auth/sign-up">
              <NeoButton isFun={true} variant="lime" icon={<ArrowRight className="w-4 h-4" />} className="text-lg px-8 py-4">
                Start Free Today
              </NeoButton>
            </Link>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="px-4 py-6 border-t-2 border-black bg-white">
        <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 border-2 border-black overflow-hidden">
              <img src="/logo.png" alt="Backpack Logo" className="w-full h-full object-cover" />
            </div>
            <span className="font-black uppercase tracking-tight">Backpack</span>
          </div>
          <p className="text-sm font-mono text-gray-500">
            Made with care for busy parents everywhere.
          </p>
        </div>
      </footer>

    </div>
  )
}
