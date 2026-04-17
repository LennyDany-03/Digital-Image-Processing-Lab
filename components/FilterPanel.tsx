'use client'

import { Filter } from '@/lib/types'
import { FILTERS, CATEGORY_LABELS } from '@/lib/constants'

interface Props {
  selectedFilter: Filter | null
  params: Record<string, number>
  isProcessing: boolean
  onSelectFilter: (filter: Filter) => void
  onUpdateParam: (paramId: string, value: number) => void
  onApply: () => void
}

const CATEGORIES = ['basic', 'enhancement', 'spatial', 'edge', 'noise', 'morphological'] as const

const CATEGORY_COLORS: Record<string, string> = {
  basic:         'text-blue-600 bg-blue-50',
  enhancement:   'text-amber-600 bg-amber-50',
  spatial:       'text-violet-600 bg-violet-50',
  edge:          'text-rose-600 bg-rose-50',
  noise:         'text-teal-600 bg-teal-50',
  morphological: 'text-emerald-600 bg-emerald-50',
}

const CATEGORY_ACTIVE: Record<string, string> = {
  basic:         'bg-blue-600 text-white shadow-sm shadow-blue-200',
  enhancement:   'bg-amber-500 text-white shadow-sm shadow-amber-200',
  spatial:       'bg-violet-600 text-white shadow-sm shadow-violet-200',
  edge:          'bg-rose-600 text-white shadow-sm shadow-rose-200',
  noise:         'bg-teal-600 text-white shadow-sm shadow-teal-200',
  morphological: 'bg-emerald-600 text-white shadow-sm shadow-emerald-200',
}

export default function FilterPanel({
  selectedFilter,
  params,
  isProcessing,
  onSelectFilter,
  onUpdateParam,
  onApply,
}: Props) {
  return (
    <div className="flex flex-col gap-5 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="border-b border-slate-100 pb-4">
        <h2 className="font-semibold text-slate-900">Select Filter</h2>
        <p className="mt-0.5 text-xs text-slate-400">
          {selectedFilter ? `Selected: ${selectedFilter.name}` : 'Choose a filter to apply'}
        </p>
      </div>

      <div className="flex flex-col gap-4 overflow-y-auto max-h-[420px] pr-1">
        {CATEGORIES.map((cat) => {
          const filters = FILTERS.filter((f) => f.category === cat)
          const catColor = CATEGORY_COLORS[cat]
          const activeColor = CATEGORY_ACTIVE[cat]
          return (
            <div key={cat}>
              <div className={`mb-2 inline-flex items-center rounded-md px-2 py-0.5 text-xs font-semibold uppercase tracking-wider ${catColor}`}>
                {CATEGORY_LABELS[cat]}
              </div>
              <div className="flex flex-wrap gap-1.5">
                {filters.map((filter) => (
                  <button
                    key={filter.id}
                    onClick={() => onSelectFilter(filter)}
                    className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-all ${
                      selectedFilter?.id === filter.id
                        ? activeColor
                        : 'bg-slate-100 text-slate-600 hover:bg-slate-200 hover:text-slate-800'
                    }`}
                  >
                    {filter.name}
                  </button>
                ))}
              </div>
            </div>
          )
        })}
      </div>

      {selectedFilter?.params && selectedFilter.params.length > 0 && (
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 flex flex-col gap-4">
          <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Parameters</p>
          {selectedFilter.params.map((param) => (
            <div key={param.id} className="flex flex-col gap-2">
              <div className="flex justify-between items-center">
                <span className="text-sm font-medium text-slate-700">{param.label}</span>
                <span className="rounded-md bg-white border border-slate-200 px-2 py-0.5 font-mono text-xs text-slate-600">
                  {params[param.id] ?? param.default}
                </span>
              </div>
              <input
                type="range"
                min={param.min}
                max={param.max}
                step={param.step}
                value={params[param.id] ?? param.default}
                onChange={(e) => onUpdateParam(param.id, parseFloat(e.target.value))}
                className="w-full h-1.5 rounded-full accent-blue-600 cursor-pointer"
              />
              <div className="flex justify-between text-[10px] text-slate-400">
                <span>{param.min}</span>
                <span>{param.max}</span>
              </div>
            </div>
          ))}
        </div>
      )}

      <button
        onClick={onApply}
        disabled={!selectedFilter || isProcessing}
        className="flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-6 py-3 text-sm font-semibold text-white shadow-sm transition-all hover:bg-blue-700 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-40"
      >
        {isProcessing ? (
          <>
            <svg className="h-4 w-4 animate-spin" viewBox="0 0 24 24" fill="none">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
            </svg>
            Processing…
          </>
        ) : (
          <>
            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 010 1.972l-11.54 6.347a1.125 1.125 0 01-1.667-.986V5.653z" />
            </svg>
            Apply Filter
          </>
        )}
      </button>
    </div>
  )
}
