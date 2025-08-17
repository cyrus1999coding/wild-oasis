// 📌 this is basically a Supabase client
// where we will initialize the Supabase API and create a client
// so that we can then start queriying our database :
import {createClient} from '@supabase/supabase-js'

export const supabaseUrl = 'https://ongueccokprfmcvttnak.supabase.co'
const supabaseKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im9uZ3VlY2Nva3ByZm1jdnR0bmFrIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTUyNTM5MTYsImV4cCI6MjA3MDgyOTkxNn0.peOGYDRNA-ufxr9wzflTBHwBPAAxiCb6U4x4G-dkjIc";
const supabase = createClient(supabaseUrl, supabaseKey)

export default supabase;
