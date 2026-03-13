'use client'
import { ReactNode } from 'react'
import { UserButton, SignedIn, SignedOut, SignInButton } from '@clerk/nextjs'
import ReactQueryProvider from '@/lib/react-query/provider'
import { PageThemeProvider, usePageTheme } from './page-theme-context'

interface AppLayoutProps {
  children: ReactNode
}

function AppLayoutInner({ children }: { children: ReactNode }) {
  const { bg } = usePageTheme()
  return (
    <div className="flex min-h-screen" style={{ backgroundColor: bg }}>
      {/* Sidebar */}
      <aside className="w-64 border-r h-screen p-4">
        <h1 className="text-xl font-bold mb-4 text-[#3a2b20]">I Haven't Forgot</h1>
        <nav className="flex flex-col gap-2">
          <a href="/" className="text-sm font-medium hover:underline text-[#3a2b20]">
            Tasks
          </a>
          <a href="/takingabreak" className="text-sm font-medium hover:underline text-[#3a2b20]">
            Break Page
          </a>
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
            <UserButton afterSignOutUrl="/sign-in" />
          </SignedIn>
        </header>

        {/* Page content */}
        <main className="p-6 flex-1 overflow-auto">{children}</main>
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