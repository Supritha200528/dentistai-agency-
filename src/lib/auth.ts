import { supabase, type User } from './supabase'

export interface SignUpData {
  email: string
  password: string
  username: string
  name?: string
}

export interface AuthResponse {
  success: boolean
  user?: User
  error?: string
}

/**
 * Sign up a new user with email, password, and optional username/name
 * Username is stored in user_metadata
 */
export async function signUp(data: SignUpData): Promise<AuthResponse> {
  try {
    const { data: authData, error } = await supabase.auth.signUp({
      email: data.email,
      password: data.password,
      options: {
        data: {
          username: data.username,
          name: data.name || data.username
        }
      }
    })

    if (error) {
      return { success: false, error: error.message }
    }

    if (!authData.user) {
      return { success: false, error: 'No user returned from signup' }
    }

    return {
      success: true,
      user: {
        id: authData.user.id,
        email: authData.user.email || '',
        user_metadata: authData.user.user_metadata as { username?: string; name?: string }
      }
    }
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Unknown error occurred'
    return { success: false, error: message }
  }
}

/**
 * Sign in an existing user with email and password
 */
export async function signIn(email: string, password: string): Promise<AuthResponse> {
  try {
    const { data: authData, error } = await supabase.auth.signInWithPassword({
      email,
      password
    })

    if (error) {
      return { success: false, error: error.message }
    }

    if (!authData.user) {
      return { success: false, error: 'No user returned from signin' }
    }

    return {
      success: true,
      user: {
        id: authData.user.id,
        email: authData.user.email || '',
        user_metadata: authData.user.user_metadata as { username?: string; name?: string }
      }
    }
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Unknown error occurred'
    return { success: false, error: message }
  }
}

/**
 * Sign out the current user
 */
export async function signOut(): Promise<AuthResponse> {
  try {
    const { error } = await supabase.auth.signOut()

    if (error) {
      return { success: false, error: error.message }
    }

    return { success: true }
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Unknown error occurred'
    return { success: false, error: message }
  }
}

/**
 * Get the current authenticated user
 */
export async function getCurrentUser(): Promise<AuthResponse> {
  try {
    const { data: { user } } = await supabase.auth.getUser()

    if (!user) {
      return { success: false, error: 'No authenticated user' }
    }

    return {
      success: true,
      user: {
        id: user.id,
        email: user.email || '',
        user_metadata: user.user_metadata as { username?: string; name?: string }
      }
    }
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Unknown error occurred'
    return { success: false, error: message }
  }
}
