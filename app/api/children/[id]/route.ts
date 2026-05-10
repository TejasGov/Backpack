import { createClient } from '@/lib/supabase/server'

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
    .from('children')
    .delete()
    .eq('id', id)
    .eq('user_id', user.id)

  if (error) {
    console.error('Child delete error:', error)
    return new Response('Failed to delete child', { status: 500 })
  }

  return new Response(null, { status: 204 })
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
  const { name, color } = await req.json()

  const updates: { name?: string; color?: string } = {}
  if (name) updates.name = name.trim()
  if (color) updates.color = color

  const { data: child, error } = await supabase
    .from('children')
    .update(updates)
    .eq('id', id)
    .eq('user_id', user.id)
    .select()
    .single()

  if (error) {
    console.error('Child update error:', error)
    return new Response('Failed to update child', { status: 500 })
  }

  return Response.json(child)
}
