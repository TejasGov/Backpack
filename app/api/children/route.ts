import { createClient } from '@/lib/supabase/server'

export async function GET() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) {
    return new Response('Unauthorized', { status: 401 })
  }

  const { data: children, error } = await supabase
    .from('children')
    .select('*')
    .eq('user_id', user.id)
    .order('name', { ascending: true })

  if (error) {
    console.error('Children fetch error:', error)
    return new Response('Failed to fetch children', { status: 500 })
  }

  return Response.json(children)
}

export async function POST(req: Request) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) {
    return new Response('Unauthorized', { status: 401 })
  }

  const { name, color } = await req.json()

  if (!name || typeof name !== 'string') {
    return new Response('Name is required', { status: 400 })
  }

  const { data: child, error } = await supabase
    .from('children')
    .insert({
      user_id: user.id,
      name: name.trim(),
      color: color || '#3B82F6',
    })
    .select()
    .single()

  if (error) {
    console.error('Child create error:', error)
    return new Response('Failed to create child', { status: 500 })
  }

  return Response.json(child)
}
