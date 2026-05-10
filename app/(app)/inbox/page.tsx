import { createClient } from '@/lib/supabase/server'
import { InboxContent } from '@/components/inbox/inbox-content'
import type { ActionCard, Child } from '@/lib/types'

export default async function InboxPage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) {
    return null
  }

  // Fetch action cards with related data
  const { data: actionCards } = await supabase
    .from('action_cards')
    .select(`
      *,
      child:children(*),
      action_items(*),
      unclear_details(*)
    `)
    .eq('user_id', user.id)
    .order('created_at', { ascending: false })

  // Fetch children for filter
  const { data: children } = await supabase
    .from('children')
    .select('*')
    .eq('user_id', user.id)
    .order('name', { ascending: true })

  return (
    <InboxContent 
      initialCards={(actionCards as ActionCard[]) || []} 
      children={(children as Child[]) || []} 
    />
  )
}
