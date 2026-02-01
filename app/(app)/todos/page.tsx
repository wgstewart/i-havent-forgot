// server component.
// This function is passed into app/(app)/layout.tsx as the children prop.
'use client'

import { useQuery } from '@tanstack/react-query'
import { getTodosForUser } from '@/lib/supabase/todos'

export default function TodosPage() {
  const { data: todos, isLoading, error } = useQuery({
    queryKey: ['todos'],
    queryFn: async () => {
      // fetch from the server
      const res = await fetch('/api/todos')
      if (!res.ok) throw new Error('Failed to fetch todos')
      return res.json()
    },
  })

  if (isLoading) return <div>Loading todos...</div>
  if (error) return <div>Error loading todos: {(error as Error).message}</div>

  return (
    <div className="space-y-2">
      {todos?.length === 0 && <div>No todos yet!</div>}
      {todos?.map((todo: any) => (
        <div
          key={todo.id}
          className="p-4 border rounded flex justify-between items-center"
        >
          <div>
            <div className="font-medium">{todo.title}</div>
            {todo.description && <div className="text-sm">{todo.description}</div>}
          </div>
          <div className="text-xs text-gray-500">{new Date(todo.created_at).toLocaleString()}</div>
        </div>
      ))}
    </div>
  )
}