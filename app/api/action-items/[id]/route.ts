import { createClient } from '@/lib/supabase/server'

export async function PATCH(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) {
    return new Response('Unauthorized', { status: 401 })
  }

  const { id } = await params
  const { completed } = await req.json()

  // Verify ownership through action card
  const { data: item } = await supabase
    .from('action_items')
    .select('action_card_id')
    .eq('id', id)
    .single()

  if (!item) {
    return new Response('Not found', { status: 404 })
  }

  const { data: card } = await supabase
    .from('action_cards')
    .select('user_id')
    .eq('id', item.action_card_id)
    .single()

  if (!card || card.user_id !== user.id) {
    return new Response('Forbidden', { status: 403 })
  }

  const { error } = await supabase
    .from('action_items')
    .update({ completed })
    .eq('id', id)

  if (error) {
    console.error('Action item update error:', error)
    return new Response('Failed to update', { status: 500 })
  }

  return new Response(null, { status: 204 })
}
