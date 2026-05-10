// Database types for Backpack Brain

export interface Child {
  id: string
  user_id: string
  name: string
  color: string
  created_at: string
}

export interface SourceItem {
  id: string
  user_id: string
  child_id: string | null
  file_url: string
  file_type: string
  source_type: 'photo' | 'screenshot' | 'pdf' | 'email'
  raw_text: string | null
  created_at: string
}

export type ActionItemCategory = 'bring' | 'do' | 'pay' | 'sign' | 'dress_code' | 'ask' | 'other'

export interface ActionItem {
  id: string
  action_card_id: string
  label: string
  category: ActionItemCategory
  due_date: string | null
  completed: boolean
  created_at: string
}

export interface UnclearDetail {
  id: string
  action_card_id: string
  question: string
  suggested_user_action: string | null
  created_at: string
}

export interface Reminder {
  id: string
  action_card_id: string
  action_item_id: string | null
  remind_at: string
  label: string
  completed: boolean
  created_at: string
}

export type ActionCardStatus = 'upcoming' | 'needs_attention' | 'done'

export interface ActionCard {
  id: string
  user_id: string
  child_id: string | null
  source_item_id: string | null
  title: string
  summary: string | null
  event_date: string | null
  event_time: string | null
  location: string | null
  confidence_score: number
  status: ActionCardStatus
  created_at: string
  updated_at: string
  // Relations
  child?: Child
  source_item?: SourceItem
  action_items?: ActionItem[]
  unclear_details?: UnclearDetail[]
  reminders?: Reminder[]
}

// Analysis result from AI
export interface AnalysisResult {
  title: string
  summary: string
  event_date: string | null
  event_time: string | null
  location: string | null
  confidence_score: number
  action_items: Array<{
    label: string
    category: ActionItemCategory
    due_date: string | null
  }>
  unclear_details: Array<{
    question: string
    suggested_user_action: string | null
  }>
}

// Child color options
export const CHILD_COLORS = [
  { name: 'Blue', value: '#3B82F6' },
  { name: 'Green', value: '#16A34A' },
  { name: 'Orange', value: '#EA580C' },
  { name: 'Purple', value: '#8B5CF6' },
  { name: 'Pink', value: '#EC4899' },
  { name: 'Teal', value: '#14B8A6' },
] as const

// Category icons and labels
export const CATEGORY_CONFIG: Record<ActionItemCategory, { icon: string; label: string; color: string }> = {
  bring: { icon: 'package', label: 'Bring', color: '#3B82F6' },
  do: { icon: 'check-circle', label: 'Do', color: '#16A34A' },
  pay: { icon: 'credit-card', label: 'Pay', color: '#EA580C' },
  sign: { icon: 'pen-tool', label: 'Sign', color: '#8B5CF6' },
  dress_code: { icon: 'shirt', label: 'Dress Code', color: '#EC4899' },
  ask: { icon: 'help-circle', label: 'Ask', color: '#14B8A6' },
  other: { icon: 'more-horizontal', label: 'Other', color: '#6B7280' },
}
