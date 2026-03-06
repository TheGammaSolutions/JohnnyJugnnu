import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://esahzrkllutludmkozjm.supabase.co'
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImVzYWh6cmtsbHV0bHVkbWtvemptIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzI3OTA5MjIsImV4cCI6MjA4ODM2NjkyMn0.s1h5cXHGi1cwEte6Yg0O9YK0I7GHKPCI70AYPUUMqi0'

export const supabase = createClient(supabaseUrl, supabaseAnonKey)
