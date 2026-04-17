'use client'

import { useState } from 'react'
import { processImage } from '@/lib/api'
import { Filter, ProcessResponse } from '@/lib/types'

export function useFilter() {
  const [selectedFilter, setSelectedFilter] = useState<Filter | null>(null)
  const [params, setParams] = useState<Record<string, number>>({})
  const [isProcessing, setIsProcessing] = useState(false)
  const [result, setResult] = useState<ProcessResponse | null>(null)
  const [error, setError] = useState<string | null>(null)

  function selectFilter(filter: Filter) {
    setSelectedFilter(filter)
    const defaults: Record<string, number> = {}
    filter.params?.forEach((p) => {
      defaults[p.id] = p.default
    })
    setParams(defaults)
    setResult(null)
    setError(null)
  }

  function updateParam(paramId: string, value: number) {
    setParams((prev) => ({ ...prev, [paramId]: value }))
  }

  async function applyFilter(imageUrl: string, originalId?: string) {
    if (!selectedFilter) {
      setError('No filter selected')
      return
    }

    setIsProcessing(true)
    setError(null)

    try {
      const apiParams: Record<string, number | string> = { ...params }
      if (originalId) apiParams['original_id'] = originalId
      const response = await processImage(imageUrl, selectedFilter.id, apiParams)
      setResult(response)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Filter application failed')
    } finally {
      setIsProcessing(false)
    }
  }

  return { selectedFilter, params, isProcessing, result, error, selectFilter, updateParam, applyFilter }
}
