export interface FilterParam {
  id: string
  label: string
  min: number
  max: number
  default: number
  step: number
}

export interface Filter {
  id: string
  name: string
  category: 'basic' | 'enhancement' | 'spatial' | 'edge' | 'noise' | 'morphological'
  params?: FilterParam[]
}

export interface ProcessResponse {
  processed_url: string
  filter_name: string
  mean_val: number
  std_dev: number
  min_val: number
  max_val: number
  histogram_data: HistogramData
  original_id: string
  processed_id: string
}

export interface HistogramData {
  r: number[]
  g: number[]
  b: number[]
  luminance: number[]
}

export interface HistoryItem {
  id: string
  original_id: string
  filter_name: string
  filter_params: Record<string, unknown> | null
  processed_url: string
  original_url: string
  original_file_name: string
  mean_val: number | null
  std_dev: number | null
  min_val: number | null
  max_val: number | null
  histogram_data: HistogramData | null
  created_at: string
}

export interface UploadResult {
  publicUrl: string
  imageId: string
  width: number
  height: number
}
