'use client'

import { useState } from 'react'
import { format, isToday, isTomorrow, isPast } from 'date-fns'
import {
  Clock,
  MapPin,
  ChevronDown,
  ChevronUp,
  Package,
  CheckSquare,
  CreditCard,
  PenTool,
  Shirt,
  HelpCircle,
  MoreHorizontal,
  AlertTriangle,
  Trash2,
  Plus,
  X,
} from 'lucide-react'
import { cn } from '@/lib/utils'
import { createClient } from '@/lib/supabase/client'
import { useRouter } from 'next/navigation'
import { NeoCard, NeoCheckbox, NeoProgressBar } from '@/components/neo-ui'
import type { ActionCard, ActionItem, ActionItemCategory } from '@/lib/types'

interface ActionCardComponentProps {
  card: ActionCard
}

const categoryIcons: Record<ActionItemCategory, React.ElementType> = {
  bring: Package,
  do: CheckSquare,
  pay: CreditCard,
  sign: PenTool,
  dress_code: Shirt,
  ask: HelpCircle,
  other: MoreHorizontal,
}

const categoryLabels: Record<ActionItemCategory, string> = {
  bring: 'BRING',
  do: 'DO',
  pay: 'PAY',
  sign: 'SIGN',
  dress_code: 'DRESS',
  ask: 'ASK',
  other: 'OTHER',
}

const childColors: Record<number, string> = {
  0: 'bg-[#bfdbfe]',
  1: 'bg-[#bbf7d0]',
  2: 'bg-[#fdba74]',
  3: 'bg-[#c4b5fd]',
  4: 'bg-[#fda4af]',
  5: 'bg-[#67e8f9]',
}

const ALL_CATEGORIES: ActionItemCategory[] = ['bring', 'do', 'pay', 'sign', 'dress_code', 'ask', 'other']

function formatEventDate(dateStr: string | null): string | null {
  if (!dateStr) return null
  const date = new Date(dateStr)
  if (isToday(date)) return 'TODAY'
  if (isTomorrow(date)) return 'TOMORROW'
  return format(date, 'MMM d').toUpperCase()
}

function isOverdue(dateStr: string | null): boolean {
  if (!dateStr) return false
  return isPast(new Date(dateStr))
}

export function ActionCardComponent({ card }: ActionCardComponentProps) {
  const [expanded, setExpanded] = useState(false)
  const [actionItems, setActionItems] = useState<ActionItem[]>(card.action_items || [])
  const [confirmDelete, setConfirmDelete] = useState(false)
  const [deleting, setDeleting] = useState(false)
  const [addingItem, setAddingItem] = useState(false)
  const [newLabel, setNewLabel] = useState('')
  const [newCategory, setNewCategory] = useState<ActionItemCategory>('do')
  const [saving, setSaving] = useState(false)
  const router = useRouter()

  const formattedDate = formatEventDate(card.event_date)
  const overdue = card.status !== 'done' && isOverdue(card.event_date)
  const hasUnclearDetails = card.unclear_details && card.unclear_details.length > 0
  const completedCount = actionItems.filter(i => i.completed).length
  const totalCount = actionItems.length
  const progress = totalCount > 0 ? (completedCount / totalCount) * 100 : 0

  const getCardColor = () => {
    if (card.status === 'needs_attention' || overdue) return 'bg-[#fca5a5]'
    if (card.child) {
      const colorIndex = card.child.name.charCodeAt(0) % 6
      return childColors[colorIndex]
    }
    return 'bg-white'
  }

  async function toggleActionItem(itemId: string, completed: boolean) {
    const supabase = createClient()
    setActionItems(prev => prev.map(item => item.id === itemId ? { ...item, completed } : item))
    const { error } = await supabase.from('action_items').update({ completed }).eq('id', itemId)
    if (error) {
      setActionItems(prev => prev.map(item => item.id === itemId ? { ...item, completed: !completed } : item))
    }
    router.refresh()
  }

  async function deleteCard() {
    setDeleting(true)
    await fetch(`/api/action-cards/${card.id}`, { method: 'DELETE' })
    router.refresh()
  }

  async function addActionItem() {
    if (!newLabel.trim()) return
    setSaving(true)
    const res = await fetch('/api/action-items', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ action_card_id: card.id, label: newLabel, category: newCategory }),
    })
    if (res.ok) {
      const item = await res.json()
      setActionItems(prev => [...prev, item])
      setNewLabel('')
      setNewCategory('do')
      setAddingItem(false)
      router.refresh()
    }
    setSaving(false)
  }

  return (
    <NeoCard
      color={getCardColor()}
      className={cn('overflow-hidden', card.status === 'done' && 'opacity-70')}
    >
      {/* Header */}
      <div className="p-4 border-b-2 border-black">
        <div className="flex justify-between items-start mb-3">
          <div className="flex items-center gap-2 flex-wrap">
            {card.child && (
              <span className="bg-black text-white text-xs px-2 py-0.5 font-mono font-bold">
                {card.child.name.toUpperCase()}
              </span>
            )}
            {overdue && (
              <span className="bg-black text-white text-xs px-2 py-0.5 font-mono font-bold flex items-center gap-1">
                <AlertTriangle className="w-3 h-3" />
                OVERDUE
              </span>
            )}
          </div>
          <div className="flex items-center gap-2 shrink-0">
            {formattedDate && (
              <span className="font-mono text-sm font-bold">{formattedDate}</span>
            )}
            {!confirmDelete ? (
              <button
                onClick={() => setConfirmDelete(true)}
                className="p-1 hover:bg-black/10 rounded transition-colors"
                aria-label="Delete card"
              >
                <Trash2 className="w-4 h-4 text-gray-600" />
              </button>
            ) : (
              <div className="flex items-center gap-1">
                <button
                  onClick={() => setConfirmDelete(false)}
                  className="text-xs font-bold font-mono px-2 py-1 border-2 border-black bg-white hover:bg-gray-100"
                >
                  NO
                </button>
                <button
                  onClick={deleteCard}
                  disabled={deleting}
                  className="text-xs font-bold font-mono px-2 py-1 border-2 border-black bg-red-500 text-white hover:bg-red-600 disabled:opacity-50"
                >
                  {deleting ? '...' : 'DELETE'}
                </button>
              </div>
            )}
          </div>
        </div>

        <h3 className="text-xl font-black leading-tight mb-2">{card.title}</h3>

        {card.summary && (
          <p className="font-mono text-sm text-gray-700 line-clamp-2 mb-3">
            {card.summary}
          </p>
        )}

        <div className="flex flex-wrap items-center gap-3 text-xs font-mono font-bold">
          {card.event_time && (
            <span className="flex items-center gap-1">
              <Clock className="w-3.5 h-3.5" />
              {card.event_time}
            </span>
          )}
          {card.location && (
            <span className="flex items-center gap-1">
              <MapPin className="w-3.5 h-3.5" />
              {card.location}
            </span>
          )}
        </div>

        {totalCount > 0 && (
          <div className="mt-4 space-y-1">
            <div className="flex justify-between text-xs font-bold">
              <span>PROGRESS</span>
              <span>{completedCount}/{totalCount}</span>
            </div>
            <NeoProgressBar
              progress={progress}
              color={progress === 100 ? 'bg-[#bef264]' : 'bg-black'}
            />
          </div>
        )}
      </div>

      {/* Expand/Collapse Button */}
      <button
        className="w-full px-4 py-3 bg-white border-b-2 border-black flex items-center justify-center gap-2 font-bold text-sm uppercase hover:bg-gray-50 transition-colors"
        onClick={() => setExpanded(!expanded)}
      >
        {expanded ? (
          <>
            <ChevronUp className="w-4 h-4" />
            Hide Details
          </>
        ) : (
          <>
            <ChevronDown className="w-4 h-4" />
            {totalCount > 0 ? `Show ${totalCount} Action Items` : 'Show Details'}
          </>
        )}
      </button>

      {/* Expanded Content */}
      {expanded && (
        <div className="bg-white">
          {/* Action Items */}
          {actionItems.length > 0 && (
            <div className="divide-y-2 divide-black">
              {actionItems.map((item) => {
                const Icon = categoryIcons[item.category]
                return (
                  <div
                    key={item.id}
                    className={cn(
                      'p-4 flex gap-3 hover:bg-gray-50 transition-colors',
                      item.completed && 'bg-gray-100'
                    )}
                  >
                    <NeoCheckbox
                      checked={item.completed}
                      onChange={() => toggleActionItem(item.id, !item.completed)}
                    />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <Icon className="w-3.5 h-3.5" />
                        <span className="text-[10px] font-mono font-bold bg-black text-white px-1">
                          #{categoryLabels[item.category]}
                        </span>
                      </div>
                      <p className={cn(
                        'font-bold text-sm leading-tight',
                        item.completed && 'line-through text-gray-500'
                      )}>
                        {item.label}
                      </p>
                      {item.due_date && (
                        <span className="text-xs font-mono text-gray-500 mt-1 block">
                          Due: {format(new Date(item.due_date), 'MMM d')}
                        </span>
                      )}
                    </div>
                  </div>
                )
              })}
            </div>
          )}

          {/* Add Action Item */}
          {addingItem ? (
            <div className="p-4 border-t-2 border-black space-y-3">
              <input
                autoFocus
                type="text"
                value={newLabel}
                onChange={e => setNewLabel(e.target.value)}
                onKeyDown={e => { if (e.key === 'Enter') addActionItem(); if (e.key === 'Escape') setAddingItem(false) }}
                placeholder="What needs to be done?"
                className="w-full border-2 border-black px-3 py-2 font-mono text-sm focus:outline-none focus:bg-yellow-50"
              />
              <div className="flex gap-2">
                <select
                  value={newCategory}
                  onChange={e => setNewCategory(e.target.value as ActionItemCategory)}
                  className="border-2 border-black px-2 py-1.5 font-mono text-xs font-bold bg-white focus:outline-none"
                >
                  {ALL_CATEGORIES.map(cat => (
                    <option key={cat} value={cat}>{categoryLabels[cat]}</option>
                  ))}
                </select>
                <button
                  onClick={() => setAddingItem(false)}
                  className="p-1.5 border-2 border-black bg-white hover:bg-gray-100"
                >
                  <X className="w-4 h-4" />
                </button>
                <button
                  onClick={addActionItem}
                  disabled={!newLabel.trim() || saving}
                  className="flex-1 border-2 border-black bg-black text-white font-bold text-xs font-mono py-1.5 hover:bg-gray-800 disabled:opacity-40 transition-colors"
                >
                  {saving ? '...' : 'ADD'}
                </button>
              </div>
            </div>
          ) : (
            <button
              onClick={() => setAddingItem(true)}
              className="w-full px-4 py-3 border-t-2 border-black flex items-center justify-center gap-2 font-bold text-sm uppercase hover:bg-gray-50 transition-colors text-gray-600"
            >
              <Plus className="w-4 h-4" />
              Add Action Item
            </button>
          )}

          {/* Unclear Details */}
          {hasUnclearDetails && (
            <div className="p-4 bg-[#fde047] border-t-2 border-black">
              <div className="flex items-center gap-2 mb-2">
                <AlertTriangle className="w-4 h-4" />
                <span className="font-black text-sm uppercase">Needs Clarification</span>
              </div>
              {card.unclear_details!.map((detail) => (
                <div key={detail.id} className="font-mono text-sm mt-2">
                  <p className="font-bold">{detail.question}</p>
                  {detail.suggested_user_action && (
                    <p className="text-gray-700 text-xs mt-0.5">
                      Tip: {detail.suggested_user_action}
                    </p>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </NeoCard>
  )
}
