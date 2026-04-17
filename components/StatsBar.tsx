'use client'

interface Props {
  mean: number | null
  stdDev: number | null
  min: number | null
  max: number | null
}

const METRICS = [
  { key: 'mean',   label: 'Mean',    icon: '∑', color: 'text-blue-600 bg-blue-50 border-blue-100' },
  { key: 'stdDev', label: 'Std Dev', icon: 'σ', color: 'text-violet-600 bg-violet-50 border-violet-100' },
  { key: 'min',    label: 'Min',     icon: '↓', color: 'text-teal-600 bg-teal-50 border-teal-100' },
  { key: 'max',    label: 'Max',     icon: '↑', color: 'text-rose-600 bg-rose-50 border-rose-100' },
] as const

export default function StatsBar({ mean, stdDev, min, max }: Props) {
  const values = { mean, stdDev, min, max }
  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
      {METRICS.map(({ key, label, icon, color }) => (
        <div key={key} className={`flex flex-col gap-2 rounded-xl border p-4 ${color}`}>
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider opacity-70">{label}</span>
            <span className="text-base font-bold opacity-50">{icon}</span>
          </div>
          <span className="text-2xl font-bold">
            {values[key] !== null ? (values[key] as number).toFixed(1) : '—'}
          </span>
        </div>
      ))}
    </div>
  )
}
