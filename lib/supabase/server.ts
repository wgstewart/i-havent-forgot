import { createClient } from '@supabase/supabase-js';

// For now, we only have the publishable key, so we can use it in server code
// Later, you’ll swap this with the SERVICE_ROLE_KEY for admin-level operations

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!;

export const supabaseServer = createClient(supabaseUrl, supabaseKey);