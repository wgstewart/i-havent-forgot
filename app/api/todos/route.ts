import { NextResponse } from 'next/server'
import { getTodosForUser, addTodoForUser } from '@/lib/supabase/todos'

export async function GET() {
  try {
    const todos = await getTodosForUser()
    return NextResponse.json(todos)
  } catch (err) {
    return NextResponse.json({ error: 'Failed to fetch todos' }, { status: 500 })
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json()
    const { title, description } = body

    if (!title) {
      return NextResponse.json({ error: 'Title is required' }, { status: 400 })
    }

    const todo = await addTodoForUser(title, description)
    return NextResponse.json(todo)
  } catch (err) {
    return NextResponse.json({ error: 'Failed to create todo' }, { status: 500 })
  }
}
