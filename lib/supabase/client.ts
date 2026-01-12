import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!;

export const supabaseClient = createClient(supabaseUrl, supabaseKey); // Client-side Supabase client using the publishable key. Will be used throughout the app for client-side operations.