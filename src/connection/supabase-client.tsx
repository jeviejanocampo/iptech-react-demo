import { createClient } from "@supabase/supabase-js";

const supabaseUrl = "https://wnhocxoisnlncszbgjgr.supabase.co";
const supabaseAnonKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InduaG9jeG9pc25sbmNzemJnamdyIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzQ3Njk4MTcsImV4cCI6MjA5MDM0NTgxN30.GI0JSX8BMGoESr4xupsx-Y1xKPMb0W4bJ-cpy5ph_TM";

export const supabase = createClient(supabaseUrl, supabaseAnonKey);