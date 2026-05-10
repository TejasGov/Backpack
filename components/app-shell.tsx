'use client'

import { usePathname } from 'next/navigation'
import Link from 'next/link'
import { Inbox, Camera, Users, Settings } from 'lucide-react'
import { cn } from '@/lib/utils'

interface AppShellProps {
  children: React.ReactNode
}

const navItems = [
  { href: '/inbox', icon: Inbox, label: 'Inbox' },
  { href: '/upload', icon: Camera, label: 'Scan' },
  { href: '/children', icon: Users, label: 'Kids' },
  { href: '/settings', icon: Settings, label: 'Settings' },
]

export function AppShell({ children }: AppShellProps) {
  const pathname = usePathname()

  return (
    <div className="min-h-screen flex flex-col bg-[#f3f4f6]">
      {/* Header */}
      <header className="sticky top-0 z-40 h-16 bg-white border-b-2 border-black safe-top">
        <div className="h-full flex items-center gap-3 px-4">
          <div className="w-10 h-10 border-2 border-black overflow-hidden shadow-[2px_2px_0px_0px_#bef264]">
            <img src="/logo.png" alt="Backpack Logo" className="w-full h-full object-cover" />
          </div>
          <span className="font-black text-lg tracking-tighter uppercase">Backpack</span>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto pb-24">
        {children}
      </main>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 z-50 bg-white border-t-2 border-black safe-bottom">
        <div className="flex items-stretch">
          {navItems.map((item, index) => {
            const isActive = pathname.startsWith(item.href)
            const Icon = item.icon
            
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  'flex-1 flex flex-col items-center gap-1 py-3 transition-all border-r-2 border-black last:border-r-0',
                  isActive
                    ? 'bg-[#bef264] text-black'
                    : 'bg-white text-black hover:bg-gray-100'
                )}
              >
                <Icon className="w-5 h-5" strokeWidth={isActive ? 2.5 : 2} />
                <span className={cn(
                  'text-xs font-bold uppercase tracking-wider',
                  isActive && 'font-black'
                )}>
                  {item.label}
                </span>
              </Link>
            )
          })}
        </div>
      </nav>
    </div>
  )
}
