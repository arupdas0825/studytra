import { createClient } from '@supabase/supabase-js'

const url  = import.meta.env.VITE_SUPABASE_URL
const key  = import.meta.env.VITE_SUPABASE_ANON_KEY

if (!url || !key) {
  console.warn('Supabase credentials missing — reviews will fall back to Firestore and defaults.')
}

export const supabase = url && key ? createClient(url, key) : null
