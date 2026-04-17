'use client'

import { useSearchParams, useRouter } from 'next/navigation'
import { Suspense } from 'react'
import Link from 'next/link'
import CanvasViewer from '@/components/CanvasViewer'
import FilterPanel from '@/components/FilterPanel'
import { useFilter } from '@/hooks/useFilter'

function ProcessContent() {
  const searchParams = useSearchParams()
  const router = useRouter()
  const imageUrl = searchParams.get('url') ?? ''
  const imageId = searchParams.get('id') ?? ''

  const { selectedFilter, params, isProcessing, result, error, selectFilter, updateParam, applyFilter } = useFilter()

  async function handleApply() {
    await applyFilter(imageUrl, imageId)
  }

  function handleViewResults() {
    if (!result) return
    const p = new URLSearchParams({
      processedUrl: result.processed_url,
      originalUrl: imageUrl,
      filterName: result.filter_name,
      mean: String(result.mean_val),
      stdDev: String(result.std_dev),
      min: String(result.min_val),
      max: String(result.max_val),
    })
    router.push(`/results?${p.toString()}`)
  }

  if (!imageUrl) {
    return (
      <main className="flex flex-1 items-center justify-center bg-slate-50 px-4">
        <div className="text-center">
          <p className="text-slate-500 mb-4">No image selected.</p>
          <Link href="/upload" className="rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-700 transition-colors">
            Upload an Image
          </Link>
        </div>
      </main>
    )
  }

  return (
    <main className="flex-1 bg-slate-50 px-4 py-8">
      <div className="mx-auto max-w-6xl">
        {/* Breadcrumb */}
        <div className="mb-6 flex items-center gap-2 text-xs text-slate-400">
          <Link href="/upload" className="hover:text-slate-600 transition-colors">Upload</Link>
          <span>›</span>
          <span className="font-medium text-slate-600">Process</span>
          <span>›</span>
          <span>Results</span>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1fr_380px]">
          {/* Left: image viewer + action */}
          <div className="flex flex-col gap-4">
            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <CanvasViewer
                originalUrl={imageUrl}
                processedUrl={result?.processed_url ?? null}
                filterName={result?.filter_name}
              />
            </div>

            {error && (
              <div className="flex items-center gap-2 rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700 border border-red-100">
                <svg className="h-4 w-4 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m9-.75a9 9 0 11-18 0 9 9 0 0118 0zm-9 3.75h.008v.008H12v-.008z" />
                </svg>
                {error}
              </div>
            )}

            {result && (
              <div className="flex items-center gap-3 rounded-2xl border border-emerald-200 bg-emerald-50 p-4">
                <div className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-xl bg-emerald-600 text-white">
                  <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                  </svg>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-emerald-800">Filter applied successfully</p>
                  <p className="text-xs text-emerald-600 capitalize">{result.filter_name.replace(/_/g, ' ')}</p>
                </div>
                <button
                  onClick={handleViewResults}
                  className="flex-shrink-0 inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-4 py-2 text-sm font-semibold text-white hover:bg-emerald-700 transition-colors"
                >
                  View Results
                  <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                  </svg>
                </button>
              </div>
            )}
          </div>

          {/* Right: filter panel */}
          <div className="lg:sticky lg:top-24 lg:self-start">
            <FilterPanel
              selectedFilter={selectedFilter}
              params={params}
              isProcessing={isProcessing}
              onSelectFilter={selectFilter}
              onUpdateParam={updateParam}
              onApply={handleApply}
            />
          </div>
        </div>
      </div>
    </main>
  )
}

export default function ProcessPage() {
  return (
    <Suspense fallback={
      <div className="flex flex-1 items-center justify-center">
        <div className="flex flex-col items-center gap-3 text-slate-400">
          <svg className="h-6 w-6 animate-spin" viewBox="0 0 24 24" fill="none">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
          </svg>
          <span className="text-sm">Loading…</span>
        </div>
      </div>
    }>
      <ProcessContent />
    </Suspense>
  )
}
