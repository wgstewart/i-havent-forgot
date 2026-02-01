import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!;
// Client-side Supabase client using the publishable key. It would be used by client side code 
// (e.g., React components, browser code) trying to access the database, though in this app, the 
// only code allowed to access the database will be server-side code (e.g., server components, 
// API routes).
export const supabaseClient = createClient(supabaseUrl, supabaseKey); 