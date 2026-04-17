import { Filter } from './types'

export const FILTERS: Filter[] = [
  // Basic
  { id: 'grayscale', name: 'Grayscale', category: 'basic' },
  { id: 'invert', name: 'Invert', category: 'basic' },
  {
    id: 'threshold',
    name: 'Threshold',
    category: 'basic',
    params: [{ id: 'threshold', label: 'Threshold', min: 0, max: 255, default: 128, step: 1 }],
  },

  // Enhancement
  {
    id: 'brightness',
    name: 'Brightness',
    category: 'enhancement',
    params: [{ id: 'value', label: 'Value', min: -100, max: 100, default: 30, step: 1 }],
  },
  {
    id: 'contrast',
    name: 'Contrast',
    category: 'enhancement',
    params: [{ id: 'factor', label: 'Factor', min: 0.1, max: 5.0, default: 1.5, step: 0.1 }],
  },
  {
    id: 'gamma',
    name: 'Gamma',
    category: 'enhancement',
    params: [{ id: 'gamma', label: 'Gamma', min: 0.1, max: 5.0, default: 1.0, step: 0.1 }],
  },
  { id: 'histogram_eq', name: 'Histogram Equalisation', category: 'enhancement' },
  { id: 'sepia', name: 'Sepia', category: 'enhancement' },

  // Spatial
  {
    id: 'gaussian_blur',
    name: 'Gaussian Blur',
    category: 'spatial',
    params: [{ id: 'radius', label: 'Radius', min: 1, max: 10, default: 2, step: 1 }],
  },
  {
    id: 'box_blur',
    name: 'Box Blur',
    category: 'spatial',
    params: [{ id: 'radius', label: 'Radius', min: 1, max: 10, default: 3, step: 1 }],
  },
  {
    id: 'sharpen',
    name: 'Sharpen',
    category: 'spatial',
    params: [{ id: 'strength', label: 'Strength', min: 0.1, max: 5.0, default: 1.5, step: 0.1 }],
  },
  { id: 'emboss', name: 'Emboss', category: 'spatial' },

  // Edge
  { id: 'sobel', name: 'Sobel', category: 'edge' },
  { id: 'prewitt', name: 'Prewitt', category: 'edge' },
  { id: 'laplacian', name: 'Laplacian', category: 'edge' },
  {
    id: 'canny',
    name: 'Canny',
    category: 'edge',
    params: [
      { id: 'low', label: 'Low Threshold', min: 0, max: 255, default: 50, step: 1 },
      { id: 'high', label: 'High Threshold', min: 0, max: 255, default: 150, step: 1 },
    ],
  },

  // Noise
  {
    id: 'salt_pepper',
    name: 'Salt & Pepper',
    category: 'noise',
    params: [{ id: 'density', label: 'Density (%)', min: 1, max: 20, default: 5, step: 1 }],
  },
  {
    id: 'median',
    name: 'Median Filter',
    category: 'noise',
    params: [{ id: 'radius', label: 'Radius', min: 1, max: 5, default: 1, step: 1 }],
  },

  // Morphological
  {
    id: 'dilate',
    name: 'Dilate',
    category: 'morphological',
    params: [{ id: 'size', label: 'Kernel Size', min: 1, max: 15, default: 3, step: 2 }],
  },
  {
    id: 'erode',
    name: 'Erode',
    category: 'morphological',
    params: [{ id: 'size', label: 'Kernel Size', min: 1, max: 15, default: 3, step: 2 }],
  },
  {
    id: 'open',
    name: 'Morphological Open',
    category: 'morphological',
    params: [{ id: 'size', label: 'Kernel Size', min: 1, max: 15, default: 3, step: 2 }],
  },
  {
    id: 'close',
    name: 'Morphological Close',
    category: 'morphological',
    params: [{ id: 'size', label: 'Kernel Size', min: 1, max: 15, default: 3, step: 2 }],
  },
]

export const CATEGORY_LABELS: Record<string, string> = {
  basic: 'Basic',
  enhancement: 'Enhancement',
  spatial: 'Spatial',
  edge: 'Edge Detection',
  noise: 'Noise',
  morphological: 'Morphological',
}

export const CATEGORY_DESCRIPTIONS: Record<string, string> = {
  basic: 'Grayscale, invert, and binary thresholding operations',
  enhancement: 'Brightness, contrast, gamma, and colour grading',
  spatial: 'Blur, sharpen, and texture filters',
  edge: 'Detect edges using Sobel, Prewitt, Laplacian, and Canny',
  noise: 'Add or remove noise from images',
  morphological: 'Dilate, erode, open, and close operations',
}
