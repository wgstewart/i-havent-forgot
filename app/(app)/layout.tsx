/*
The definition of the function is a less verbose version of what's directly below. But this shows how the component is a 
function that takes props as arguments. 

type Props = {
  children: ReactNode
}
export default function AppLayout({ children }: Props) {
*/
// app/(app)/layout.tsx
import { ReactNode } from 'react'
import { UserButton, SignedIn, SignedOut, SignInButton, SignOutButton } from '@clerk/nextjs'

interface AppLayoutProps {
  children: ReactNode
}

export default function AppLayout({ children }: AppLayoutProps) {
  return (
    <div className="flex min-h-screen">
      {/* Sidebar */}
      <aside className="w-64 border-r h-screen p-4">
        <h1 className="text-xl font-bold mb-4">ToDoFlow</h1>
        <nav className="flex flex-col gap-2">
          <a href="/todos" className="hover:underline">
            Todos
          </a>
          {/* Add other nav items later */}
        </nav>
      </aside>

      {/* Main content */}
      <div className="flex-1 flex flex-col">
        {/* Header */}
        <header className="h-16 border-b px-6 flex items-center justify-end">
          <SignedOut>
            <SignInButton>
              <button className="bg-[#6c47ff] text-white rounded-full font-medium text-sm sm:text-base h-10 sm:h-12 px-4 sm:px-5 cursor-pointer">
                Sign In
              </button>
            </SignInButton>
          </SignedOut>
          <SignedIn>
            <UserButton 
              signOutOptions={{
              redirectUrl: "/sign-in"
              }} 
            />
          </SignedIn>
        </header>

        {/* Page content */}
        <main className="p-6 flex-1 overflow-auto">{children}</main>
      </div>
    </div>
  )
}
