import { NextResponse } from 'next/server'
import { getTodosForUser } from '@/lib/supabase/todos'

export async function GET() {
  try {
    const todos = await getTodosForUser()
    return NextResponse.json(todos)
  } catch (err) {
    return NextResponse.json({ error: 'Failed to fetch todos' }, { status: 500 })
  }
}