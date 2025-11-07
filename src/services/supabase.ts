import { createClient } from "@supabase/supabase-js";
const SUPABASE_URL = "https://rhhagbaxsyiegmbtobay.supabase.co";
const SUPABASE_ANON_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InJoaGFnYmF4c3lpZWdtYnRvYmF5Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjI1MTM0ODgsImV4cCI6MjA3ODA4OTQ4OH0.eH3hsL5VQdMdiYksTB78HMA4baxAC3xd33_lZ5NNOPY";

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
export default { supabase };