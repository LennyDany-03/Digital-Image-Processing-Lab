'use client'

import Image from 'next/image'

interface Props {
  originalUrl: string
  processedUrl: string | null
  filterName?: string
}

export default function CanvasViewer({ originalUrl, processedUrl, filterName }: Props) {
  return (
    <div className="grid grid-cols-2 gap-3">
      {/* Original */}
      <div className="flex flex-col gap-2">
        <div className="flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-slate-400" />
          <p className="text-xs font-semibold uppercase tracking-widest text-slate-400">Original</p>
        </div>
        <div className="relative aspect-square w-full overflow-hidden rounded-xl bg-slate-100 border border-slate-200">
          <Image src={originalUrl} alt="Original" fill className="object-contain" />
        </div>
      </div>

      {/* Processed */}
      <div className="flex flex-col gap-2">
        <div className="flex items-center gap-1.5">
          <span className={`h-2 w-2 rounded-full ${processedUrl ? 'bg-blue-500' : 'bg-slate-300'}`} />
          <p className="text-xs font-semibold uppercase tracking-widest text-slate-400 truncate">
            {filterName ? filterName.replace(/_/g, ' ') : 'Processed'}
          </p>
        </div>
        <div className="relative aspect-square w-full overflow-hidden rounded-xl bg-slate-100 border border-slate-200">
          {processedUrl ? (
            <Image src={processedUrl} alt="Processed" fill className="object-contain" />
          ) : (
            <div className="flex h-full flex-col items-center justify-center gap-2 text-slate-300">
              <svg className="h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9.53 16.122a3 3 0 00-5.78 1.128 2.25 2.25 0 01-2.4 2.245 4.5 4.5 0 008.4-2.245c0-.399-.078-.78-.22-1.128zm0 0a15.998 15.998 0 003.388-1.62m-5.043-.025a15.994 15.994 0 011.622-3.395m3.42 3.42a15.995 15.995 0 004.764-4.648l3.876-5.814a1.151 1.151 0 00-1.597-1.597L14.146 6.32a15.996 15.996 0 00-4.649 4.763m3.42 3.42a6.776 6.776 0 00-3.42-3.42" />
              </svg>
              <p className="text-xs text-slate-400">Select a filter</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
