// This is an API route that acts as a bridge between the client-side code and the server-side
// functions defined in lib/supabase/todos.ts. The client-side code cannot call those functions
// directly because they use the Supabase client that requires server-side execution (e.g., to
// access environment variables securely, to enforce RLS policies, etc.). This route exposes a 
// safe (RESTful) API endpoint on the server that the client can call to get and create todos.

// As this is a Web API, there are four define HTTP methods which the client can use to make 
// requests of the server. They are GET, POST, PUT, DELETE. This file implements these methods.

// Each exported function corresponds to an HTTP method. For example, the GET function is called
// when the client makes a GET request to /api/todos, and the POST function is called when the 
// client makes a POST request to /api/todos.

// Since this is server-side code, it can make requests to the database via the Supabase client.
// Instead of doing so directly, it calls the helper functions defined in lib/supabase/todos.ts.
// The GET function calls getTodosForUser() to fetch todos, and the POST function calls
// addTodoForUser() to create a new todo (returning the created todo as a JSON response).

// Note: NextResponse is a helper from Next.js that simplifies creating HTTP responses.
// For example,

// return NextResponse.json(todos)
// This is equivalent to:
// return new Response(JSON.stringify(todos), {
//   status: 200,
//   headers: {
//    'Content-Type': 'application/json'
//   }
// })

import { NextResponse } from 'next/server'
import { getTodosForUser, addTodoForUser, updateTodoForUser, deleteTodoForUser } from '@/lib/supabase/todos'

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

export async function PUT(req: Request) {
  const { id, updates } = await req.json()
  try {
    const updated = await updateTodoForUser(id, updates)
    return NextResponse.json(updated)
  } catch {
    return NextResponse.json({ error: 'Failed to update todo' }, { status: 500 })
  }
}

export async function DELETE(req: Request) {
  const { id } = await req.json()
  try {
    const deleted = await deleteTodoForUser(id)
    return NextResponse.json(deleted)
  } catch {
    return NextResponse.json({ error: 'Failed to delete todo' }, { status: 500 })
  }
}
