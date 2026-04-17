import { HistogramData, ProcessResponse } from './types'

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000'

export async function processImage(
  imageUrl: string,
  filterName: string,
  params: Record<string, number | string> = {}
): Promise<ProcessResponse> {
  const response = await fetch(`${API_URL}/process`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ image_url: imageUrl, filter_name: filterName, params }),
  })

  if (!response.ok) {
    const error = await response.json().catch(() => ({ detail: 'Unknown error' }))
    throw new Error(error.detail || `Process request failed with status ${response.status}`)
  }

  return response.json() as Promise<ProcessResponse>
}

export async function getHistogram(imageUrl: string): Promise<HistogramData> {
  const response = await fetch(`${API_URL}/histogram`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ image_url: imageUrl }),
  })

  if (!response.ok) {
    const error = await response.json().catch(() => ({ detail: 'Unknown error' }))
    throw new Error(error.detail || `Histogram request failed with status ${response.status}`)
  }

  return response.json() as Promise<HistogramData>
}

export async function getHistory(): Promise<unknown[]> {
  const response = await fetch(`${API_URL}/history`)

  if (!response.ok) {
    const error = await response.json().catch(() => ({ detail: 'Unknown error' }))
    throw new Error(error.detail || `History request failed with status ${response.status}`)
  }

  return response.json() as Promise<unknown[]>
}
