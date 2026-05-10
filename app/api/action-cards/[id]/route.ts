import { createClient } from '@/lib/supabase/server'

export async function GET(
  _req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) {
    return new Response('Unauthorized', { status: 401 })
  }

  const { id } = await params

  const { data: card, error } = await supabase
    .from('action_cards')
    .select(`
      *,
      child:children(*),
      action_items(*),
      unclear_details(*),
      reminders(*)
    `)
    .eq('id', id)
    .eq('user_id', user.id)
    .single()

  if (error || !card) {
    return new Response('Not found', { status: 404 })
  }

  return Response.json(card)
}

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
  const updates = await req.json()

  // Only allow certain fields to be updated
  const allowedFields = ['status', 'child_id', 'title', 'summary', 'event_date', 'event_time', 'location']
  const filteredUpdates: Record<string, string | null> = {}
  
  for (const key of allowedFields) {
    if (key in updates) {
      filteredUpdates[key] = updates[key]
    }
  }

  const { data: card, error } = await supabase
    .from('action_cards')
    .update(filteredUpdates)
    .eq('id', id)
    .eq('user_id', user.id)
    .select()
    .single()

  if (error) {
    console.error('Action card update error:', error)
    return new Response('Failed to update', { status: 500 })
  }

  return Response.json(card)
}

export async function DELETE(
  _req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) {
    return new Response('Unauthorized', { status: 401 })
  }

  const { id } = await params

  const { error } = await supabase
    .from('action_cards')
    .delete()
    .eq('id', id)
    .eq('user_id', user.id)

  if (error) {
    console.error('Action card delete error:', error)
    return new Response('Failed to delete', { status: 500 })
  }

  return new Response(null, { status: 204 })
}
