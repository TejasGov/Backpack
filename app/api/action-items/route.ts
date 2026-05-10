import { createClient } from '@/lib/supabase/server'

export async function POST(req: Request) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) {
    return new Response('Unauthorized', { status: 401 })
  }

  const { action_card_id, label, category } = await req.json()

  if (!action_card_id || !label?.trim() || !category) {
    return Response.json({ error: 'Missing required fields' }, { status: 400 })
  }

  // Verify ownership
  const { data: card } = await supabase
    .from('action_cards')
    .select('user_id')
    .eq('id', action_card_id)
    .eq('user_id', user.id)
    .single()

  if (!card) {
    return new Response('Not found', { status: 404 })
  }

  const { data: item, error } = await supabase
    .from('action_items')
    .insert({
      action_card_id,
      label: label.trim(),
      category,
      due_date: null,
      completed: false,
    })
    .select()
    .single()

  if (error) {
    return Response.json({ error: error.message }, { status: 500 })
  }

  return Response.json(item, { status: 201 })
}
