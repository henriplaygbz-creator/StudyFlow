import { createClient } from "https://esm.sh/@supabase/supabase-js";

const SUPABASE_URL = "https://zoknficncwdzibfhpfcd.supabase.co";

const SUPABASE_KEY =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Inpva25maWNuY3dkemliZmhwZmNkIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODI4NTE2MTYsImV4cCI6MjA5ODQyNzYxNn0.DSQoTW_midJ8h4OcUlu5OwkCNZGprxq8tscZ67DhmAA";

const supabase = createClient(SUPABASE_URL, SUPABASE_KEY);

export default supabase;
