'use client'

import { useSearchParams, useRouter } from 'next/navigation'
import { Suspense, useEffect, useState } from 'react'
import Link from 'next/link'
import CanvasViewer from '@/components/CanvasViewer'
import StatsBar from '@/components/StatsBar'
import Histogram from '@/components/Histogram'
import { getHistogram } from '@/lib/api'

function ResultsContent() {
  const searchParams = useSearchParams()
  const router = useRouter()

  const processedUrl = searchParams.get('processedUrl') ?? ''
  const originalUrl  = searchParams.get('originalUrl')  ?? ''
  const filterName   = searchParams.get('filterName')   ?? ''
  const mean   = searchParams.get('mean')   ? parseFloat(searchParams.get('mean'))   : null
  const stdDev = searchParams.get('stdDev') ? parseFloat(searchParams.get('stdDev')) : null
  const min    = searchParams.get('min')    ? parseFloat(searchParams.get('min'))    : null
  const max    = searchParams.get('max')    ? parseFloat(searchParams.get('max'))    : null

  const [histogramData, setHistogramData] = useState(null)
  const [histLoading,   setHistLoading]   = useState(true)
  const [histError,     setHistError]     = useState(null)

  useEffect(() => {
    if (!processedUrl) return
    setHistLoading(true)
    getHistogram(processedUrl)
      .then((d) => { setHistogramData(d); setHistLoading(false) })
      .catch((e) => { setHistError(e.message); setHistLoading(false) })
  }, [processedUrl])

  if (!processedUrl) {
    return (
      <main className="flex flex-1 items-center justify-center bg-slate-50">
        <div className="text-center">
          <p className="text-slate-500 mb-4">No results to display.</p>
          <Link href="/upload" className="rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-700 transition-colors">
            Start Over
          </Link>
        </div>
      </main>
    )
  }

  const displayName = filterName.replace(/_/g, ' ')

  return (
    <main className="flex-1 bg-slate-50 px-4 py-8">
      <div className="mx-auto max-w-5xl">
        {/* Breadcrumb */}
        <div className="mb-6 flex items-center gap-2 text-xs text-slate-400">
          <Link href="/upload" className="hover:text-slate-600 transition-colors">Upload</Link>
          <span>›</span>
          <Link href={`/process?url=${encodeURIComponent(originalUrl)}`} className="hover:text-slate-600 transition-colors">Process</Link>
          <span>›</span>
          <span className="font-medium text-slate-600 capitalize">{displayName}</span>
        </div>

        {/* Header */}
        <div className="mb-6 flex items-start justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-slate-900">Results</h1>
            <p className="mt-1 text-sm text-slate-500 capitalize">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-100 px-2.5 py-0.5 text-xs font-semibold text-blue-700">
                {displayName}
              </span>
              {' '}filter applied
            </p>
          </div>
          <div className="flex gap-2">
            <button
              onClick={() => router.back()}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-600 hover:bg-slate-50 transition-colors shadow-sm"
            >
              ← Process Again
            </button>
            <button
              onClick={() => router.push('/history')}
              className="inline-flex items-center gap-1.5 rounded-xl bg-slate-900 px-4 py-2 text-sm font-semibold text-white hover:bg-slate-800 transition-colors shadow-sm"
            >
              View History
            </button>
          </div>
        </div>

        <div className="flex flex-col gap-5">
          {/* Image comparison */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <CanvasViewer originalUrl={originalUrl} processedUrl={processedUrl} filterName={displayName} />
          </div>

          {/* Stats */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <h2 className="mb-4 flex items-center gap-2 text-sm font-semibold text-slate-700">
              <svg className="h-4 w-4 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 013 19.875v-6.75zM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V8.625zM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V4.125z" />
              </svg>
              Pixel Statistics
            </h2>
            <StatsBar mean={mean} stdDev={stdDev} min={min} max={max} />
          </div>

          {/* Histogram */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <h2 className="mb-4 flex items-center gap-2 text-sm font-semibold text-slate-700">
              <svg className="h-4 w-4 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M7.5 14.25v2.25m3-4.5v4.5m3-6.75v6.75m3-9v9M6 20.25h12A2.25 2.25 0 0020.25 18V6A2.25 2.25 0 0018 3.75H6A2.25 2.25 0 003.75 6v12A2.25 2.25 0 006 20.25z" />
              </svg>
              Colour Histogram
              {histLoading && (
                <svg className="ml-1 h-3.5 w-3.5 animate-spin text-slate-400" viewBox="0 0 24 24" fill="none">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
                </svg>
              )}
            </h2>
            {histError && (
              <p className="mb-3 rounded-lg bg-red-50 px-3 py-2 text-xs text-red-600">{histError}</p>
            )}
            <Histogram data={histogramData} />
          </div>
        </div>
      </div>
    </main>
  )
}

export default function ResultsPage() {
  return (
    <Suspense fallback={
      <div className="flex flex-1 items-center justify-center">
        <svg className="h-6 w-6 animate-spin text-slate-400" viewBox="0 0 24 24" fill="none">
          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
        </svg>
      </div>
    }>
      <ResultsContent />
    </Suspense>
  )
}
