// server component.
// This function is passed into app/(app)/layout.tsx as the children prop.
'use client'

import { useState } from 'react'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'

export default function TodosPage() {
  const queryClient = useQueryClient()
  const [title, setTitle] = useState('')

  // Fetch todos
  const { data: todos, isLoading, error } = useQuery({
    queryKey: ['todos'],
    queryFn: async () => {
      const res = await fetch('/api/todos')
      if (!res.ok) throw new Error('Failed to fetch todos')
      return res.json()
    },
  })

  // Mutation to create todo
  const createTodo = useMutation({
    mutationFn: async (newTitle: string) => {
      const res = await fetch('/api/todos', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title: newTitle }),
      })
      if (!res.ok) throw new Error('Failed to create todo')
      return res.json()
    },
    onSuccess: (data) => {
      // Refetch todos or optimistically update cache
      queryClient.invalidateQueries({ queryKey: ['todos'] })
    },
  })

  // Mutation to update todo
  const updateTodo = useMutation({
    mutationFn: async ({ id, updates }: { id: string; updates: { title?: string; description?: string } }) => {
      const res = await fetch('/api/todos', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id, updates }),
      })
      if (!res.ok) throw new Error('Failed to update todo')
      return res.json()
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['todos'] })
    },
  }) 

  // Mutation to delete todo
  const deleteTodo = useMutation({
    mutationFn: async (id: string) => {
      const res = await fetch('/api/todos', {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id }),
      })
      if (!res.ok) throw new Error('Failed to delete todo')
      return res.json()
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['todos'] })
    },
  })

  if (isLoading) return <div>Loading todos...</div>
  if (error) return <div>Error loading todos: {(error as Error).message}</div>

  return (
    <div className="space-y-4">
      {/* Create todo form */}
      <form
        onSubmit={(e) => {
          e.preventDefault()
          if (!title) return
          createTodo.mutate(title)
          setTitle('')
        }}
        className="flex gap-2"
      >
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="New todo"
          className="border rounded p-2 flex-1"
        />
        <button
          type="submit"
          className="bg-[#6c47ff] text-white px-4 rounded"
        >
          Add
        </button>
      </form>

      {/* List of todos */}
      <div className="space-y-2">
        {todos?.length === 0 && <div>No todos yet!</div>}
        {todos?.map((todo: any) => (
          <div
            key={todo.id}
            className="p-4 border rounded flex justify-between items-center"
          >
            <div>{todo.title}</div>
          </div>
        ))}
      </div>
    </div>
  )
}
