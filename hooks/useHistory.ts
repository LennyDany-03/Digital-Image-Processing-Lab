'use client'

import { useState, useEffect, useCallback } from 'react'
import { supabase } from '@/lib/supabaseClient'
import { HistoryItem } from '@/lib/types'

export function useHistory() {
  const [history, setHistory] = useState<HistoryItem[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [refreshKey, setRefreshKey] = useState(0)

  const refetch = useCallback(() => {
    setRefreshKey((k) => k + 1)
  }, [])

  useEffect(() => {
    let cancelled = false

    supabase
      .from('history_view')
      .select('*')
      .order('created_at', { ascending: false })
      .then(({ data, error: dbError }) => {
        if (cancelled) return
        if (dbError) {
          setError(dbError.message)
        } else {
          setHistory((data as HistoryItem[]) ?? [])
          setError(null)
        }
        setLoading(false)
      })

    return () => {
      cancelled = true
    }
  }, [refreshKey])

  return { history, loading, error, refetch }
}
