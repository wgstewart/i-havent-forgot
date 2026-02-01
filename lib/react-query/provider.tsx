// lib/react-query/provider.tsx
// This is kinda like additional layout that we've added to /app/(app)/layout.tsx and because of where we put it inside layout.tsx,
// it's available to the entire app. It basically makes queryClient (the object) available to components within the app as 'client' 
// to fetch and update data using React Query.

'use client'

import { ReactNode } from 'react'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { ReactQueryDevtools } from '@tanstack/react-query-devtools'

interface ReactQueryProviderProps {
  children: ReactNode
}

const queryClient = new QueryClient()

export default function ReactQueryProvider({ children }: ReactQueryProviderProps) {
  return (
    <QueryClientProvider client={queryClient}>
      {children}
      <ReactQueryDevtools initialIsOpen={false} />
    </QueryClientProvider>
  )
}