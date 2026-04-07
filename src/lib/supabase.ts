import { createClient, type SupabaseClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY

let supabase: SupabaseClient

if (supabaseUrl && supabaseAnonKey) {
  supabase = createClient(supabaseUrl, supabaseAnonKey)
} else {
  console.error('Missing Supabase environment variables: VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY are required')

  // Create a mock client that throws errors when used
  supabase = {
    auth: {
      signUp: async () => {
        throw new Error('Supabase not configured: VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY environment variables are missing')
      },
      signInWithPassword: async () => {
        throw new Error('Supabase not configured: VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY environment variables are missing')
      },
      signOut: async () => {
        throw new Error('Supabase not configured: VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY environment variables are missing')
      },
      getUser: async () => {
        throw new Error('Supabase not configured: VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY environment variables are missing')
      },
      onAuthStateChange: (callback) => {
        // Immediately invoke with null user to indicate not logged in
        callback('SIGNED_OUT', null)
        return {
          data: {
            subscription: {
              unsubscribe: () => { }
            }
          }
        }
      }
    },
    // Stub for any other Supabase client methods that might be accessed
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
  } as any as SupabaseClient
}

export { supabase }

export type User = {
  id: string
  email: string
  user_metadata: {
    username?: string
    name?: string
  }
}
