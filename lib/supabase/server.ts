// This is the server-side supabase client which is used by server-side components like todo-list/page.tsx. It's used to fetch data from Supabase on the server side.
import { createServerClient } from '@supabase/ssr'
import { cookies } from 'next/headers'
import { auth } from '@clerk/nextjs/server'  

export async function createSupabaseServerClient() {
  const cookieStore = await cookies()
  const { getToken } = await auth()       

  // Get the Clerk-issued JWT for Supabase
  const supabaseJWTAccessToken = await getToken({
    template: 'supabase',                     // <-- corresponds to the name of the template you created in Clerk dashboard
  })

  return createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!,
    {
      global: {
        headers: {
          // Pass JWT to Authorization header for Supabase to be able to use something like auth.jwt() ->> 'sub' in  RLS policies
          Authorization: supabaseJWTAccessToken
            ? `Bearer ${supabaseJWTAccessToken}`
            : '',
        },
      }, 
      cookies: { // this part is not going to be used because I'm using JWTs from Clerk instead of cookies for user authentication
        getAll() {
          return cookieStore.getAll()
        },
        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value, options }) => {
            cookieStore.set(name, value, options)
          })
        },
      },
    }
  )
}

