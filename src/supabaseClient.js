import { createClient } from '@supabase/supabase-js';

const supabaseUrl = "https://xxxxx.supabase.co"; // <- link Supabase project của bạn
const supabaseKey = "eyJhbGciOi..."; // <- public anon key
export const supabase = createClient(supabaseUrl, supabaseKey);
