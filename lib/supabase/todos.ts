// lib/supabase/todos.ts
// runs only on the server
// Returns an array of todos for the authenticated user (thanks to RLS).
// So when I thought the todos-test/page.tsx had the strategy I thought I'd kind of use to interact with the database, it's
// actually just via this method where I have a function defined here that uses the supabase client. 
import { createSupabaseServerClient } from './server'

export async function getTodosForUser() {
  const supabase = await createSupabaseServerClient()

  const { data, error } = await supabase
    .from('todos')
    .select('*')
    .order('created_at', { ascending: false })
    // don't need to include a user)_id because RLS and the JWT from Clerk handle that for us

  if (error) {
    console.error('Error fetching todos:', error)
    return []
  }

  return data
}

export async function addTodoForUser(
  title: string,
  description?: string,
  userId?: string // <-- add userId parameter
) {
  const supabase = await createSupabaseServerClient()

  const { data, error } = await supabase
    .from('todos')
    .insert({
      title,
      description,
      user_id: userId, // <-- explicitly pass Clerk user ID
    })
    .select() // return inserted row

  if (error) {
    console.error('Error creating todo:', error)
    throw error
  }


  return data[0] // return the newly inserted todo
}
