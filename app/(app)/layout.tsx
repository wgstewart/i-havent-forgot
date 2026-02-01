import { ReactNode } from "react"
/*
The definition of the function is a less verbose version of what's directly below. But this shows how the component is a 
function that takes props as arguments. 

type Props = {
  children: ReactNode
}
export default function AppLayout({ children }: Props) {
*/
export default function AppLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex h-screen">
      {/* Sidebar */}
      <aside className="w-64 border-r bg-background">
        <div className="p-4 font-semibold">TodoFlow</div>
        <nav className="px-4 space-y-2">
          <a href="/todos" className="block text-sm hover:underline">
            Todos
          </a>
        </nav>
      </aside>

      {/* Main content */}
      <div className="flex flex-1 flex-col">
        {/* Header */}
        <header className="h-14 border-b px-6 flex items-center">
          <div className="ml-auto text-sm text-muted-foreground">
            Header
          </div>
        </header>

        <main className="flex-1 overflow-y-auto p-6">
          {children}
        </main>
      </div>
    </div>
  )
}