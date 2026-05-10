import { createClient } from '@/utils/supabase/server'
import { cookies } from 'next/headers'

export default async function Page() {
  const cookieStore = await cookies()
  const supabase = createClient(cookieStore)

  const { data: todos } = await supabase.from('todos').select()

  return (
    <div className="p-8">
      <h1 className="text-2xl font-black uppercase mb-4 shadow-[4px_4px_0px_0px_#bef264] border-2 border-black bg-white inline-block px-3 py-1">
        Supabase Test
      </h1>
      <ul className="space-y-2 font-mono">
        {todos && todos.length > 0 ? (
          todos.map((todo: any) => (
            <li key={todo.id} className="border-2 border-black p-2 bg-white shadow-[2px_2px_0px_0px_black]">
              {todo.name}
            </li>
          ))
        ) : (
          <p className="text-gray-500">No todos found or table 'todos' does not exist.</p>
        )}
      </ul>
    </div>
  )
}
