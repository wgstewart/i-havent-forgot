import { createSupabaseServerClient } from '@/lib/supabase/server';
import './globals.css';

export default async function Home() {

  return (
    <main className="p-8">
      <h1 className="text-xl font-semibold">Supabase Test</h1>
      <pre className="mt-4">
        {"hello world"}
      </pre>
    </main>
  );
}