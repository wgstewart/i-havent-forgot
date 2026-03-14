'use client'
import { ReactNode, useState } from 'react'
import { UserButton, SignedIn, SignedOut, SignInButton } from '@clerk/nextjs'
import ReactQueryProvider from '@/lib/react-query/provider'
import { PageThemeProvider, usePageTheme } from './page-theme-context'

interface AppLayoutProps {
  children: ReactNode
}

function AppLayoutInner({ children }: { children: ReactNode }) {
  const { bg } = usePageTheme()
  const [sidebarOpen, setSidebarOpen] = useState(true) // tracks whether sidebar is visible

  return (
    <div className="flex min-h-screen" style={{ backgroundColor: bg }}>
      {/* Sidebar */}
      
      {/* Navigation links, only shown when sidebar is open */}
      {sidebarOpen && (
        <aside className="w-38 border-r h-screen p-4 pt-18">
          <nav className="flex flex-col gap-4">
            <a href="/" className="text-sm font-medium hover:underline text-[#3a2b20]">
              My Tasks
            </a>
            <a href="/takingabreak" className="text-sm font-medium hover:underline text-[#3a2b20]">
              Break Page
            </a>
          </nav>
        </aside>
      )}
      

      {/* Main content */}
      <div className="flex-1 flex flex-col">
        {/* Header */}
        <header className="h-16 border-b px-6 flex items-center justify-between ">
          {/* Hamburger button — toggles sidebarOpen between true and false */}
          <button
            onClick={() => setSidebarOpen(prev => !prev)}
            className="flex flex-col gap-1.5 cursor-pointer overflow-visible"
          >
            {sidebarOpen ? (
              <div className="relative w-5 h-5">
                <span className="absolute top-1/2 left-0 block w-5 h-0.5 bg-[#3a2b20] rotate-45" />
                <span className="absolute top-1/2 left-0 block w-5 h-0.5 bg-[#3a2b20] -rotate-45" />
              </div>
            ) : (
            <>
              <span className="block w-5 h-0.5 bg-[#3a2b20]" />
              <span className="block w-5 h-0.5 bg-[#3a2b20]" />
              <span className="block w-5 h-0.5 bg-[#3a2b20]" />
            </>
            )}

          </button>
          <SignedOut>
            <SignInButton>
              <button className="bg-[#6c47ff] text-white rounded-full font-medium text-sm sm:text-base h-10 sm:h-12 px-4 sm:px-5 cursor-pointer">
                Sign In
              </button>
            </SignInButton>
          </SignedOut>
          <SignedIn>
            <UserButton afterSignOutUrl="/sign-in" />
          </SignedIn>
        </header>

        {/* Page content */}
        <main className="flex-1 overflow-auto">{children}</main>
      </div>
    </div>
  )
}

export default function AppLayout({ children }: AppLayoutProps) {
  return (
    <ReactQueryProvider>
      <PageThemeProvider>
        <AppLayoutInner>{children}</AppLayoutInner>
      </PageThemeProvider>
    </ReactQueryProvider>
  )
}