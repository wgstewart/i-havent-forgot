// server component.
// This function is passed into app/(app)/layout.tsx as the children prop.
export default function TodosPage() {
  return (
    <div>
      <h1 className="text-2xl font-semibold">Todos</h1>
      <p className="text-muted-foreground mt-2">
        Your tasks will appear here.
      </p>
    </div>
  )
}