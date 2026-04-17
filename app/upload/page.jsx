'use client'

import { useRouter } from 'next/navigation'
import ImageUploader from '@/components/ImageUploader'

export default function UploadPage() {
  const router = useRouter()

  function handleUploaded({ publicUrl, imageId }) {
    const params = new URLSearchParams({ url: publicUrl, id: imageId })
    router.push(`/process?${params.toString()}`)
  }

  return (
    <main className="flex flex-1 flex-col items-center justify-start bg-slate-50 px-4 py-16">
      <div className="w-full max-w-lg">
        {/* Header */}
        <div className="mb-8 text-center">
          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-600 to-violet-600 text-white shadow-lg">
            <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5m-13.5-9L12 3m0 0l4.5 4.5M12 3v13.5" />
            </svg>
          </div>
          <h1 className="text-2xl font-bold text-slate-900">Upload an Image</h1>
          <p className="mt-1.5 text-sm text-slate-500">Choose an image to start processing with DIP filters</p>
        </div>

        {/* Steps */}
        <div className="mb-6 flex items-center justify-center gap-2 text-xs text-slate-400">
          <div className="flex items-center gap-1.5">
            <span className="flex h-5 w-5 items-center justify-center rounded-full bg-blue-600 text-white font-bold text-[10px]">1</span>
            <span className="font-medium text-slate-700">Upload</span>
          </div>
          <div className="h-px w-8 bg-slate-200" />
          <div className="flex items-center gap-1.5">
            <span className="flex h-5 w-5 items-center justify-center rounded-full bg-slate-200 font-bold text-[10px]">2</span>
            <span>Process</span>
          </div>
          <div className="h-px w-8 bg-slate-200" />
          <div className="flex items-center gap-1.5">
            <span className="flex h-5 w-5 items-center justify-center rounded-full bg-slate-200 font-bold text-[10px]">3</span>
            <span>Results</span>
          </div>
        </div>

        <ImageUploader onUploaded={handleUploaded} />
      </div>
    </main>
  )
}
