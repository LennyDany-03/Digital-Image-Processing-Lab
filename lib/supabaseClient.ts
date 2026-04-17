import { createClient, SupabaseClient } from '@supabase/supabase-js'

let _client: SupabaseClient | null = null

export function getSupabaseClient(): SupabaseClient {
  if (_client) return _client
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
  if (!url || !key) {
    throw new Error('Missing NEXT_PUBLIC_SUPABASE_URL or NEXT_PUBLIC_SUPABASE_ANON_KEY in environment variables.')
  }
  _client = createClient(url, key)
  return _client
}

export const supabase = new Proxy({} as SupabaseClient, {
  get(_target, prop) {
    return (getSupabaseClient() as unknown as Record<string | symbol, unknown>)[prop]
  },
})

export type Database = {
  public: {
    Tables: {
      images: {
        Row: {
          id: string
          file_name: string
          bucket_path: string
          public_url: string
          width: number | null
          height: number | null
          created_at: string
        }
        Insert: {
          id?: string
          file_name: string
          bucket_path: string
          public_url: string
          width?: number | null
          height?: number | null
          created_at?: string
        }
      }
      processed_images: {
        Row: {
          id: string
          original_id: string
          filter_name: string
          filter_params: Record<string, unknown> | null
          bucket_path: string
          public_url: string
          mean_val: number | null
          std_dev: number | null
          min_val: number | null
          max_val: number | null
          histogram_data: Record<string, unknown> | null
          created_at: string
        }
        Insert: {
          id?: string
          original_id: string
          filter_name: string
          filter_params?: Record<string, unknown> | null
          bucket_path: string
          public_url: string
          mean_val?: number | null
          std_dev?: number | null
          min_val?: number | null
          max_val?: number | null
          histogram_data?: Record<string, unknown> | null
          created_at?: string
        }
      }
    }
    Views: {
      history_view: {
        Row: {
          id: string
          original_id: string
          filter_name: string
          filter_params: Record<string, unknown> | null
          processed_url: string
          original_url: string
          original_file_name: string
          mean_val: number | null
          std_dev: number | null
          min_val: number | null
          max_val: number | null
          histogram_data: Record<string, unknown> | null
          created_at: string
        }
      }
    }
  }
}
