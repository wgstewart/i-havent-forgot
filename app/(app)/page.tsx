// client component.
/*
This function is passed into app/(app)/layout.tsx as the children prop.

useQuery is a hook that fetches data and caches it.
queryKey: ['todos'] → uniquely identifies this query in the cache.
queryFn → the function that actually fetches data; here it calls your API route (/api/todos → GET).
React Query automatically tracks:
  - Loading state → isLoading is true while the fetch is in progress
  - Error state → error contains any error thrown during the fetch
  - Cached data → if you visit this page again, React Query can return the cached todos instantly without hitting the network
When the fetch succeeds, data contains the todos (renamed to todos in your destructuring).
Key point: useQuery does not know anything about Supabase — it just calls your API. Supabase is only on the server side (/api/todos/route.ts).


useMutation is a hook for changing data, e.g., creating, updating, deleting.
mutationFn → the async function that actually performs the mutation; here it POSTs a new todo to /api/todos.
onSuccess → callback that runs when the mutation succeeds:
  - queryClient.invalidateQueries(['todos']) tells React Query: “the todos have changed, go refetch them”
  - This ensures your UI shows the new todo immediately without manual page refresh.


That fetch('/api/todos') is directly calling the GET function in /api/todos/route.ts. It’s 
referencing the filepath to the api route it wants to communicate with/envoke. 

fetch('/api/todos') is a normal browser fetch and expanded, it is: 
fetch('http://localhost:3000/api/todos', {
   method: 'GET'
})
But because the default method is GET, we can just do fetch('/api/todos').
So it triggers this function in /api/todos/
export async function GET() { ... }
*/

// Each instance of queryClient has a cache of data (see const queryClient = useQueryClient()). Each queryClient
// instance is specific to a user's session. After any fetch from the database, the todos are stored in the cache 
// under the key ['todos'], see queryKey: ['todos'] in the fetch todos block. And I think for some page reloads the 
// component uses the cached data to display whatever it wants to display (not the returned data directly) -- a cli-
// ent component asked for the cached data under the 'todos' queryKey, React Query will just return the cached data.
// When a useMutation is performed (add, update, delete), the mutationFn makes a Web API request to the the server
// and the supabase database is updated. If Sir QueryClient gets a Web API response that the POST/PUT/DELETE request 
// was successful, it marks the todos data in the cache as outdated. It's like ooo a part of my 'todos' cache was
// marked as stale, let me check if any active compenents (such as TodosPage) are using the 'todos' queryKey. Oh, 
// TodosPage uses it (see See const { data: todos, isLoading, error } = useQuery({... }). ... Let me call the queryFn 
// associated with that queryKey. This will send a new request to the server to fetch and send back the updated list 
// of todos, which will then update the cache. When cache under a certain queryKey is updated, all client components 
// using that queryKey are notified that they can now grab updated cache data to render.

// Above is how it works without optimistic updates. With optimistic updates, the Sir QueryClient updates the cache 
// immediately after mutationFn is called. The POST request is obviously still made and the cache marked outdated 
// and the queryFn then called which makes the GET request and the results of that are used to update the cache again,
// hopefully with the same data as the optimistic update and the UI components re-render. If the POST failed the cache 
// would be updated with the correct data from the GET request and the UI re-rendered again to reflect that. 
// I'm not implementing optimistic updates right now, but just keep them in mind. 

// realtime sync with Supabase is where the server side code would subscribe to essentially a broadcast from the actual
// supabase database letting subscriber clients know whenever data in the database changes. Then the client would call 
// queryClient.invalidateQueries(['todos']) to mark the cache as stale and trigger a refetch. This is for collaborative
// sites like Google Docs or even Twitter where your UI wants to get real time updates from the database when those
// updates are made by other users. It makes you realize how in this set up, new database fetches are only triggered by
// maybe a page refresh or the single user wanting to make a change and calling mutationFn.

// Sir UI Component wants elephants data from the database --> Sir QueryClient is like Oh! let me clear out a section
// of my cache so that we can hold that elephants data for you, love. Cache: |    ,    ,    ,[elephants data],   ,   |
// And then Sir QueryClient is like, I will create this mutationFn for you to call and a queryFn for me to call when I 
// must update (or confirm optimistic updates to) the elephants cache.

'use client'

import { useState } from 'react'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'

export default function TodosPage() {
  const queryClient = useQueryClient()
  const [titleAsItsBeingEdited, setTitle] = useState('')  // creates a local state variable, title, that can be used in the javascript
                                          // and updated with setTittle.
  
  const [hoveredId, setHoveredId] = useState<string | null>(null)   // CSS-only hover can't conditionally render elements so 
                                                                    // we use hoveredId to track which todo is being hovered and 
                                                                    // show the delete button when hoveredId matches the todo's id.

  const [editingId, setEditingId] = useState<string | null>(null)   // CSS-only hover can't conditionally render elements so we
                                                                    // use editingId to track which todo is being edited and show
                                                                    // the input when editingId matches the todo's id.
  const [valueAsItsBeingEdited, setvalueAsItsBeingEdited] = useState('')              // stores the current value of the edit input. when user clicks
                                                                    //  a todo title, we set editingId to that todo's id and pre-fill
  const [tone, setTone] = useState('') 
  const [keyWindowOpen, setKeyWindowOpen] = useState(false)

  // Fetch todos
  const { data: todos, isLoading, error } = useQuery({
    queryKey: ['todos'], 
    queryFn: async () => {
      const res = await fetch('/api/todos')
      if (!res.ok) throw new Error('Failed to fetch todos')
      return res.json()
    },
  })

  // Mutation to create todo
  const createTodo = useMutation({
    mutationFn: async (newTitle: string) => {
      const res = await fetch('/api/todos', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title: newTitle }),
      })
      if (!res.ok) throw new Error('Failed to create todo')
      return res.json()
    },
    onSuccess: (data) => { // not using 'data' right now but it contains the API response of the newly created todo
      // Refetch todos or optimistically update cache.
      // Marks ['todos'] as stale, React Query checks, is there 
      // any component that uses the ['todos'] queryKey? If so,
      // refresh data by calling queryFn again.
      queryClient.invalidateQueries({ queryKey: ['todos'] }) 
    },
  })

  // Mutation to update todo
  const updateTodo = useMutation({
    mutationFn: async ({ id, updates }: { id: string; updates: { title?: string; description?: string; completed?: boolean } }) => {
      const res = await fetch('/api/todos', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id, updates }),
      })
      if (!res.ok) throw new Error('Failed to update todo')
      return res.json()
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['todos'] })
    },
  }) 

  // Mutation to delete todo
  const deleteTodo = useMutation({
    mutationFn: async (id: string) => {
      const res = await fetch('/api/todos', {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id }),
      })
      if (!res.ok) throw new Error('Failed to delete todo')
      return res.json()
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['todos'] })
    },
  })

  // called when user clicks on a todo title. sets editingId to this todo's id (which triggers
  // the input to render in place of the title) and pre-fills valueAsItsBeingEdited with the current title.
  const handleTitleClick = (todo: any) => {
    setEditingId(todo.id)
    setvalueAsItsBeingEdited(todo.title)
  }

  // called on every keypress while the edit input is focused.
  // if Enter is pressed, fire the update mutation and exit edit mode by setting editingId back to null.
  // if Escape is pressed, cancel and exit edit mode without saving.
  const handleEditKeyDown = (e: React.KeyboardEvent<HTMLInputElement>, id: string) => {
    if (e.key === 'Enter') {
      if (!valueAsItsBeingEdited.trim()) return           // don't allow saving an empty title
      updateTodo.mutate({ id, updates: { title: valueAsItsBeingEdited } })
      setEditingId(null)                         // exit edit mode
    }
    if (e.key === 'Escape') {
      setEditingId(null)                         // cancel edit without saving
    }
  }

  const handleMinimizeKey = () => {
    setKeyWindowOpen(!keyWindowOpen);
  }

  const clouds = [
    { id: 1, top: '10%', duration: '30s', delay: '0s', scale: 1.2 },
    { id: 2, top: '25%', duration: '45s', delay: '5s', scale: 0.8 },
    { id: 3, top: '50%', duration: '35s', delay: '10s', scale: 1 },
    { id: 4, top: '70%', duration: '50s', delay: '2s', scale: 0.6 },
    { id: 5, top: '85%', duration: '40s', delay: '15s', scale: 1.4 },
  ]

  function Cloud({ top, duration, delay, scale }: { top: string; duration: string; delay: string; scale: number }) {
    return (
      <div
        style={{
          position: 'fixed',
          top,
          left: '-300px',
          animation: `floatCloud ${duration} ${delay} linear infinite`,
          transform: `scale(${scale})`,
          opacity: 0.85,
          zIndex: 0,
          pointerEvents: 'none', // clicks pass through the cloud to elements underneath
        }}
      >
        {/* Cloud shape made of divs */}
        <div style={{ position: 'relative', width: '200px', height: '60px' }}>
          <div style={{ position: 'absolute', bottom: 0, left: 0, width: '200px', height: '40px', backgroundColor: 'white', borderRadius: '20px' }} />
          <div style={{ position: 'absolute', bottom: '20px', left: '30px', width: '80px', height: '60px', backgroundColor: 'white', borderRadius: '50%' }} />
          <div style={{ position: 'absolute', bottom: '20px', left: '80px', width: '100px', height: '80px', backgroundColor: 'white', borderRadius: '50%' }} />
          <div style={{ position: 'absolute', bottom: '20px', left: '130px', width: '60px', height: '50px', backgroundColor: 'white', borderRadius: '50%' }} />
        </div>
      </div>
    )
  }


  const raindrops = Array.from({ length: 200 }, (_, i) => ({
    id: i,
    left: `${Math.random() * 100}vw`,   // random horizontal position
    duration: `${0.6 + Math.random() * 0.2}s`,  // slightly varied speed
    delay: `${Math.random() * 2}s`,      // staggered start times
  }))

  function Raindrop({ left, duration, delay }: { left: string; duration: string; delay: string }) {
    return (
      <div style={{
        position: 'fixed',
        top: '-20px',
        left,
        width: '1px',
        height: '11px',
        backgroundColor: '#6b8eb4',
        opacity: 0.5,
        animation: `fallDown ${duration} ${delay} linear infinite`,
        pointerEvents: 'none',
        zIndex: 0,
      }} />
    )
  }




  if (isLoading) return (
  <div className="flex items-center justify-center min-h-full text-[#2f2117] text-sm">
    Loading...
  </div>
  )

  if (error) return (
    <div className="flex items-center justify-center min-h-full text-[#2f2117] text-sm">
      Error: {(error as Error).message}
    </div>
  )

  return (
<div className="min-h-full pt-10 pr-16 pb-10 pl-10 rounded-2xl">
      
      {tone === 'cloudy' && (
        <>
          <style>{`
            @keyframes floatCloud {
              from { left: -300px; }
              to { left: 110vw; }
            }
          `}</style>
          { /*maps over the clouds array to render multiple Cloud components with different styles and animation timings. 
            Each cloud will float across the screen at its own speed, delay, and size based on the properties defined in 
            the clouds array.
            The ... says "unpack all the key-value pairs from this object and pass them as separate props." The Cloud 
            component then receives top, duration, delay, and scale as individual props, exactly as if you'd written them
            out one by one. key={cloud.id} is kept separate because key is a special React prop — it's not passed into the
            component, it's just used by React internally to track which item is which when the list re-renders.
            */ 
          } 
          {clouds.map(cloud => (
            <Cloud key={cloud.id} {...cloud} />
          ))}
        </>
      )}

      {tone === 'rainy' && (
        <>
          <style>{`
            @keyframes fallDown {
              from { top: -20px; }
              to { top: 110vh; }
            }
          `}</style>

          {raindrops.map(raindrop => (
            <Raindrop key={raindrop.id} {...raindrop} />
          ))}
        </>
      )}

      {tone === 'clear' && (
        <>
          <style>{`
            @keyframes floatCloud {
              from { left: -300px; }
              to { left: 110vw; }
            }
          `}</style>

          {clouds.map(cloud => (
            <Cloud key={cloud.id} {...cloud} />
          ))}
        </>
      )}

      {/*Header*/}
      <h1 className="text-3xl font-bold text-[#2f2117] pb-10">My Tasks</h1>
      {/* Create todo form */}
      <form
        onSubmit={(e) => {
          e.preventDefault()
          if (!titleAsItsBeingEdited) return
          createTodo.mutate(titleAsItsBeingEdited) // Call mutationFn with title as the argument
          setTitle('')             // Immediately set title to empty string after calling mutate. The input field will be cleared 
                                   // right after submission, even before API response comes back. This is an optimistic update.
        }}
        className="flex gap-2 mb-6"
      >
        <input
          type="text"
          value={titleAsItsBeingEdited} 
          onChange={(e) => setTitle(e.target.value)} // update title state as user types
          placeholder="New task"
          className="border rounded p-2 flex-1"
        />
        <button
          type="submit"
          className="text-[#2f2117] px-4 rounded border border-[#34261c] hover:bg-[#483728] hover:text-[#fdf9f4] transition"
        >
          Add
        </button>
      </form>

      {/* List of todos */}
      <div className="space-y-0">

        {todos?.map((todo: any) => (
          // NEW: simplified row — just the title (or input) and delete button side by side.
          // removed the separate update input row that was below each todo.
          <div
            key={todo.id}
            className="text-[#2f2117] p-1 pb-2 pl-0 flex items-center gap-3 font-light"
            onMouseEnter={() => setHoveredId(todo.id)}   // set hoveredId when mouse enters this row
            onMouseLeave={() => setHoveredId(null)}       // clear hoveredId when mouse leaves this row
          >
            {/* Checkbox 
            The checkbox doesn't need any local useState because its state lives in the database, not in the 
            component. The checked value comes directly from todo.completed which is part of the data React 
            Query fetched and cached. When you click the checkbox, updateTodo.mutate fires, the database updates,
            React Query invalidates the cache, refetches, and the new todo.completed value flows back down to 
            checked automatically.
            Compare this to the title editing where you needed editingId and valueAsItsBeingEdited — that was 
            because you needed to track a temporary in-progress edit locally before committing it to the database.
            The checkbox has no "in between" state like that — it's either done or not done, and you want that 
            saved immediately on click.
            */}
            <input
              type="checkbox"
              checked={todo.completed}
              onChange={() => updateTodo.mutate({ id: todo.id, updates: { completed: !todo.completed } })}
              className="cursor-pointer appearance-none w-3.5 h-3.5 border-2 border-[#9b9b9b] rounded-[3px] checked:bg-[#68ae5c] checked:border-[#68ae5c] bg-no-repeat bg-center"
              style={{
              backgroundImage: todo.completed
                  ? `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16'%3E%3Cpath fill='none' stroke='%23fff' stroke-width='2' d='M2 8l4 4 8-8'/%3E%3C/svg%3E")`
                  : 'none'
              }}
            />
            {/* Editing Todo Titles
            Whether or not this todo's id matches the editingId value (is a todo that's currently being edited) 
            render either an input (edit mode) or a plain span (view mode)
            */}
            {editingId === todo.id ? (
              // EDIT MODE: renders when this todo's id matches editingId
              <input
                autoFocus                                         // automatically focuses the input when it appears
                value={valueAsItsBeingEdited}                              // controlled input tied to valueAsItsBeingEdited state
                onChange={(e) => setvalueAsItsBeingEdited(e.target.value)} // update valueAsItsBeingEdited as user types
                onKeyDown={(e) => handleEditKeyDown(e, todo.id)}  // handle Enter and Escape
                onBlur={() => setEditingId(null)}                 // exit edit mode if user clicks away without saving
                className="outline-none font-medium text-[#2f2117] bg-transparent px-2 py-0.5" // subtle underline style for the input
                size={valueAsItsBeingEdited.length || 1}              
              />
            ) : (
              // VIEW MODE: renders normally. hovering shows an underline and saddle brown color
              // as a visual cue that it's clickable. clicking switches to edit mode.
              <span
                onClick={() => handleTitleClick(todo)}
                className="font-medium text-[#2f2117] cursor-pointer border border-transparent rounded-md px-2 py-0.5 hover:border-[#6B4F3A] transition-all inline"
              >
                {todo.title}
              </span>
            )}

            {/* Delete Button appear on hover 
            Whether or not you're hovering over this todo block, either render or do no render the 
            delete x button
            */}
            {hoveredId === todo.id && editingId !== todo.id ? (
                <button
                  type="button"
                  onClick={() => deleteTodo.mutate(todo.id)}
                  className="text-[#a39890] hover:text-[#605851] transition"
                >
                  x
                </button>
              ) : (
                // invisible placeholder to keep layout stable when delete button is hidden
                <div className="px-1 invisible">x</div>)
            }
          </div>
        ))}
      </div>
      {/* Key Window */}
      <div className="fixed bottom-20 right-25">
        { keyWindowOpen ? (
          <div className="pl-40 pr-2 py-1.5 border rounded-sm border-[#c9c1b6] flex gap-3">
            <div
              onClick={() => handleMinimizeKey()}
              className="h-3 w-3 border border-[#cdcac5] cursor-pointer"
            />
            <div
              onClick={() => handleMinimizeKey()}
              className="h-3 w-3 border-b border-[#cdcac5] cursor-pointer"
            />
            <div className="relative w-0.5 h-0.5 -ml-1 mr-4 mt-1">
              <span className="absolute top-1/2 left-0 block w-4 h-px bg-[#cdcac5] rotate-45" />
              <span className="absolute top-1/2 left-0 block w-4 h-px bg-[#cdcac5] -rotate-45" />
            </div>
          </div>
        ) : (
          <div className="border rounded-sm border-[#cdcac5] gap-3">
            <div className="pr-2 py-1.5 border-b border-[#cdcac5] flex gap-3 w-full ">
              <div className="h-3 w-3 ml-70 border border-[#cdcac5]">
              </div> 
              <div 
                onClick={() => handleMinimizeKey()}
                className="h-3 w-3 border-b border-[#cdcac5] cursor-pointer">
              </div>
              <div 
                onClick={() => handleMinimizeKey()}
                className="relative w-0.5 h-0.5 -ml-1 mr-4 mt-1 cursor-pointer">
                <span className="absolute top-1/2 left-0 block w-4 h-px bg-[#cdcac5] rotate-45" />
                <span className="absolute top-1/2 left-0 block w-4 h-px bg-[#cdcac5] -rotate-45" />
              </div>
            </div>
            <div className="text-md font-bold pb-6 pt-4 px-10 text-center flex flex-col items-center">
            weather dial:
            <div className="flex flex-wrap justify-center pt-2 gap-x-6 gap-y-2 mt-1 w-36 mx-auto">
              {[
                { value: 'sunny', label: 'clear', color: '#f5c16c' },
                { value: 'rainy', label: 'rainy', color: '#6b8eb4' },
                { value: 'cloudy', label: 'cloudy', color: '#c9c9c9' },
              ].map(({ value, label, color }) => (
                <button
                  key={value}
                  onClick={() => setTone(value)}
                  className="flex items-center gap-1.5 text-sm text-[#2f2117]"
                >
                  <span
                    className="w-2.5 h-2.5 rounded-full border border-[#2f2117] flex-shrink-0 transition-all"
                    style={{ backgroundColor: tone === value ? color : 'transparent' }}
                  />
                  {label}
                </button>
              ))}
            </div>
          </div>
          </div>
        )
        
        }
      </div>

    </div>
  )
}