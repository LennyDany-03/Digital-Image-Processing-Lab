'use client'

import Image from 'next/image'
import { useRouter } from 'next/navigation'
import { HistoryItem } from '@/lib/types'

interface Props {
  items: HistoryItem[]
}

function formatDate(iso: string) {
  return new Date(iso).toLocaleString(undefined, { dateStyle: 'medium', timeStyle: 'short' })
}

const FILTER_BADGE_COLORS: Record<string, string> = {
  grayscale:     'bg-slate-100 text-slate-600',
  invert:        'bg-slate-800 text-white',
  threshold:     'bg-slate-100 text-slate-600',
  brightness:    'bg-amber-100 text-amber-700',
  contrast:      'bg-orange-100 text-orange-700',
  gamma:         'bg-orange-100 text-orange-700',
  histogram_eq:  'bg-amber-100 text-amber-700',
  sepia:         'bg-yellow-100 text-yellow-700',
  gaussian_blur: 'bg-violet-100 text-violet-700',
  box_blur:      'bg-violet-100 text-violet-700',
  sharpen:       'bg-purple-100 text-purple-700',
  emboss:        'bg-purple-100 text-purple-700',
  sobel:         'bg-rose-100 text-rose-700',
  prewitt:       'bg-rose-100 text-rose-700',
  laplacian:     'bg-pink-100 text-pink-700',
  canny:         'bg-pink-100 text-pink-700',
  salt_pepper:   'bg-teal-100 text-teal-700',
  median:        'bg-teal-100 text-teal-700',
  dilate:        'bg-emerald-100 text-emerald-700',
  erode:         'bg-emerald-100 text-emerald-700',
  open:          'bg-green-100 text-green-700',
  close:         'bg-green-100 text-green-700',
}

export default function HistoryGallery({ items }: Props) {
  const router = useRouter()

  if (items.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center gap-4 rounded-2xl border-2 border-dashed border-slate-200 bg-white py-24">
        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-100 text-slate-400">
          <svg className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        </div>
        <div className="text-center">
          <p className="font-medium text-slate-600">No history yet</p>
          <p className="mt-1 text-sm text-slate-400">Processed images will appear here</p>
        </div>
        <a href="/upload" className="mt-1 inline-flex items-center gap-1.5 rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-700 transition-colors">
          Upload an Image
        </a>
      </div>
    )
  }

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((item) => {
        const badgeClass = FILTER_BADGE_COLORS[item.filter_name] ?? 'bg-blue-100 text-blue-700'
        const params = new URLSearchParams({
          processedUrl: item.processed_url,
          originalUrl:  item.original_url,
          filterName:   item.filter_name,
          mean:   String(item.mean_val ?? ''),
          stdDev: String(item.std_dev  ?? ''),
          min:    String(item.min_val  ?? ''),
          max:    String(item.max_val  ?? ''),
        })

        return (
          <button
            key={item.id}
            onClick={() => router.push(`/results?${params.toString()}`)}
            className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white text-left shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md"
          >
            {/* Thumbnail */}
            <div className="relative h-44 w-full overflow-hidden bg-slate-100">
              <Image
                src={item.processed_url}
                alt={`${item.filter_name} result`}
                fill
                className="object-cover transition-transform duration-300 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
            </div>

            {/* Info */}
            <div className="flex flex-col gap-2 p-4">
              <div className="flex items-center justify-between gap-2">
                <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold capitalize ${badgeClass}`}>
                  {item.filter_name.replace(/_/g, ' ')}
                </span>
                <svg className="h-4 w-4 flex-shrink-0 text-slate-300 group-hover:text-slate-500 transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                </svg>
              </div>

              {(item.mean_val !== null || item.std_dev !== null) && (
                <div className="flex gap-3 text-xs text-slate-500">
                  {item.mean_val !== null && (
                    <span className="flex items-center gap-1">
                      <span className="font-medium text-slate-700">μ</span>{item.mean_val.toFixed(1)}
                    </span>
                  )}
                  {item.std_dev !== null && (
                    <span className="flex items-center gap-1">
                      <span className="font-medium text-slate-700">σ</span>{item.std_dev.toFixed(1)}
                    </span>
                  )}
                </div>
              )}

              <p className="text-xs text-slate-400">{formatDate(item.created_at)}</p>
            </div>
          </button>
        )
      })}
    </div>
  )
}
