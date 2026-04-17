'use client'

import { useEffect, useRef } from 'react'
import { HistogramData } from '@/lib/types'

interface Props {
  data: HistogramData | null
}

export default function Histogram({ data }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas || !data) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const { width, height } = canvas
    ctx.clearRect(0, 0, width, height)

    ctx.fillStyle = '#0f172a'
    ctx.fillRect(0, 0, width, height)

    const maxVal = Math.max(...data.r, ...data.g, ...data.b, ...data.luminance, 1)

    function drawChannel(values: number[], color: string, alpha: number) {
      if (!ctx) return
      ctx.save()
      ctx.globalAlpha = alpha
      ctx.strokeStyle = color
      ctx.lineWidth = 1.5
      ctx.beginPath()
      for (let i = 0; i < 256; i++) {
        const x = (i / 255) * width
        const y = height - (values[i] / maxVal) * (height - 4) - 2
        if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y)
      }
      ctx.stroke()
      ctx.restore()
    }

    drawChannel(data.b, '#60a5fa', 0.75)
    drawChannel(data.g, '#4ade80', 0.75)
    drawChannel(data.r, '#f87171', 0.75)
    drawChannel(data.luminance, '#f8fafc', 0.95)
  }, [data])

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
      <div className="overflow-hidden rounded-xl bg-slate-900">
        <canvas
          ref={canvasRef}
          width={512}
          height={120}
          className="w-full"
        />
      </div>
      {!data && (
        <div className="mt-3 text-center text-xs text-slate-400">No histogram data available</div>
      )}
      <div className="mt-3 flex items-center gap-5 px-1">
        {[
          { color: 'bg-red-400',   label: 'Red' },
          { color: 'bg-green-400', label: 'Green' },
          { color: 'bg-blue-400',  label: 'Blue' },
          { color: 'bg-slate-200 border border-slate-300', label: 'Luminance' },
        ].map(({ color, label }) => (
          <div key={label} className="flex items-center gap-1.5 text-xs text-slate-500">
            <span className={`inline-block h-2.5 w-5 rounded-sm ${color}`} />
            {label}
          </div>
        ))}
      </div>
    </div>
  )
}
