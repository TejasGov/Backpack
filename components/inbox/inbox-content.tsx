'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Plus, Inbox as InboxIcon } from 'lucide-react'
import { ActionCardComponent } from './action-card'
import { ChildFilter } from './child-filter'
import { NeoButton, NeoSectionHeader } from '@/components/neo-ui'
import type { ActionCard, Child, ActionCardStatus } from '@/lib/types'

interface InboxContentProps {
  initialCards: ActionCard[]
  children: Child[]
}

export function InboxContent({ initialCards, children }: InboxContentProps) {
  const [selectedChildId, setSelectedChildId] = useState<string | null>(null)
  const [selectedStatus, setSelectedStatus] = useState<ActionCardStatus | 'all'>('all')

  // Filter cards
  const filteredCards = initialCards.filter((card) => {
    if (selectedChildId && card.child_id !== selectedChildId) return false
    if (selectedStatus !== 'all' && card.status !== selectedStatus) return false
    return true
  })

  // Group cards by status
  const needsAttentionCards = filteredCards.filter(c => c.status === 'needs_attention')
  const upcomingCards = filteredCards.filter(c => c.status === 'upcoming')
  const doneCards = filteredCards.filter(c => c.status === 'done')

  const hasCards = filteredCards.length > 0

  return (
    <div className="px-4 py-4">
      {/* Filter Bar */}
      <div className="flex items-center gap-2 mb-6 overflow-x-auto pb-2 -mx-4 px-4">
        <ChildFilter 
          children={children} 
          selectedChildId={selectedChildId}
          onSelect={setSelectedChildId}
        />
        
        <div className="flex items-center gap-1 ml-auto">
          {(['all', 'upcoming', 'needs_attention'] as const).map((status) => (
            <button 
              key={status}
              onClick={() => setSelectedStatus(status)}
              className={`px-3 py-2 text-xs font-bold uppercase tracking-wider border-2 border-black transition-all ${
                selectedStatus === status 
                  ? 'bg-black text-white shadow-none' 
                  : 'bg-white text-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:bg-gray-100'
              }`}
            >
              {status === 'all' ? 'All' : status === 'upcoming' ? 'Upcoming' : 'Action'}
            </button>
          ))}
        </div>
      </div>

      {/* Empty State */}
      {!hasCards && (
        <div className="flex flex-col items-center justify-center py-16 text-center border-2 border-black border-dashed bg-white">
          <div className="w-16 h-16 border-2 border-black bg-gray-100 flex items-center justify-center mb-4 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
            <InboxIcon className="w-8 h-8" />
          </div>
          <h2 className="text-xl font-black uppercase mb-2">No Action Items Yet</h2>
          <p className="font-mono text-sm text-gray-600 mb-6 max-w-xs">
            Scan a school flyer or document to get started
          </p>
          <Link href="/upload">
            <NeoButton variant="primary" icon={<Plus className="w-4 h-4" />}>
              Scan Document
            </NeoButton>
          </Link>
        </div>
      )}

      {/* Cards List */}
      {hasCards && (
        <div className="space-y-8">
          {/* Needs Attention */}
          {needsAttentionCards.length > 0 && (
            <section>
              <div className="flex items-center gap-3 mb-4">
                <NeoSectionHeader shadowColor="#fca5a5">
                  Needs Attention
                </NeoSectionHeader>
                <span className="bg-[#fca5a5] text-black text-xs px-2 py-1 font-mono font-bold border-2 border-black">
                  {needsAttentionCards.length}
                </span>
              </div>
              <div className="space-y-4">
                {needsAttentionCards.map((card) => (
                  <ActionCardComponent key={card.id} card={card} />
                ))}
              </div>
            </section>
          )}

          {/* Upcoming */}
          {upcomingCards.length > 0 && (
            <section>
              <div className="flex items-center gap-3 mb-4">
                <NeoSectionHeader shadowColor="#bef264">
                  Upcoming
                </NeoSectionHeader>
                <span className="bg-[#bef264] text-black text-xs px-2 py-1 font-mono font-bold border-2 border-black">
                  {upcomingCards.length}
                </span>
              </div>
              <div className="space-y-4">
                {upcomingCards.map((card) => (
                  <ActionCardComponent key={card.id} card={card} />
                ))}
              </div>
            </section>
          )}

          {/* Done */}
          {doneCards.length > 0 && selectedStatus === 'all' && (
            <section>
              <div className="flex items-center gap-3 mb-4">
                <NeoSectionHeader shadowColor="#e5e7eb">
                  Done
                </NeoSectionHeader>
                <span className="bg-gray-200 text-black text-xs px-2 py-1 font-mono font-bold border-2 border-black">
                  {doneCards.length}
                </span>
              </div>
              <div className="space-y-4 opacity-70">
                {doneCards.map((card) => (
                  <ActionCardComponent key={card.id} card={card} />
                ))}
              </div>
            </section>
          )}
        </div>
      )}

      {/* FAB */}
      <Link 
        href="/upload" 
        className="fixed bottom-24 right-4 w-14 h-14 bg-black text-white flex items-center justify-center shadow-[4px_4px_0px_0px_#bef264] border-2 border-black hover:bg-zinc-800 active:shadow-none active:translate-x-1 active:translate-y-1 transition-all z-40"
      >
        <Plus className="w-6 h-6" strokeWidth={2.5} />
        <span className="sr-only">Scan Document</span>
      </Link>
    </div>
  )
}
