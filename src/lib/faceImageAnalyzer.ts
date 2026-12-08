import type { FaceConditionMetric } from '@/data/faceScanData'

type RawScores = Record<FaceConditionMetric['id'], number>

function clampScore(value: number, min = 48, max = 92): number {
  return Math.max(min, Math.min(max, Math.round(value)))
}

/**
 * Samples pixel statistics from the central facial region of an image or video
 * frame using an offscreen canvas and maps them to preliminary skin condition scores.
 */
export function analyzeFacialSource(
  source: HTMLVideoElement | HTMLImageElement,
  selectedConcerns: FaceConditionMetric['id'][] = [],
): { rawScores: RawScores; previewDataUrl: string } {
  const size = 160
  const canvas = document.createElement('canvas')
  canvas.width = size
  canvas.height = size
  const ctx = canvas.getContext('2d')

  if (!ctx) {
    return {
      rawScores: buildGuidedScores(selectedConcerns),
      previewDataUrl: '',
    }
  }

  const srcWidth =
    source instanceof HTMLVideoElement ? source.videoWidth || size : source.naturalWidth || size
  const srcHeight =
    source instanceof HTMLVideoElement ? source.videoHeight || size : source.naturalHeight || size

  // Center-crop to square
  const cropSide = Math.min(srcWidth, srcHeight)
  const sx = Math.max(0, (srcWidth - cropSide) / 2)
  const sy = Math.max(0, (srcHeight - cropSide) / 2)

  ctx.drawImage(source, sx, sy, cropSide, cropSide, 0, 0, size, size)
  const previewDataUrl = canvas.toDataURL('image/jpeg', 0.88)

  // Sample central oval (x: 40..120, y: 28..132)
  const startX = 40
  const startY = 28
  const regionW = 80
  const regionH = 104
  const { data } = ctx.getImageData(startX, startY, regionW, regionH)

  let lumSum = 0
  let lumSqSum = 0
  let warmthSum = 0
  let edgeDiffSum = 0
  let highlightCount = 0
  const pixelCount = regionW * regionH

  for (let y = 0; y < regionH; y++) {
    for (let x = 0; x < regionW; x++) {
      const idx = (y * regionW + x) * 4
      const r = data[idx]
      const g = data[idx + 1]
      const b = data[idx + 2]

      const lum = 0.299 * r + 0.587 * g + 0.114 * b
      lumSum += lum
      lumSqSum += lum * lum
      warmthSum += r - (g + b) * 0.5

      if (lum > 205) highlightCount++

      if (x > 0) {
        const prevIdx = idx - 4
        const prevLum =
          0.299 * data[prevIdx] + 0.587 * data[prevIdx + 1] + 0.114 * data[prevIdx + 2]
        edgeDiffSum += Math.abs(lum - prevLum)
      }
    }
  }

  const avgLum = lumSum / pixelCount
  const lumStd = Math.sqrt(Math.max(0, lumSqSum / pixelCount - avgLum * avgLum))
  const avgWarmth = warmthSum / pixelCount
  const avgTexture = edgeDiffSum / pixelCount
  const highlightRatio = highlightCount / pixelCount

  // Map image statistics to 48-92 clinical index scores
  const baseScores: RawScores = {
    hydration: clampScore(64 + highlightRatio * 140 - Math.max(0, avgTexture - 12) * 0.8),
    fineLines: clampScore(78 - Math.max(0, avgTexture - 9) * 1.4 - (lumStd > 46 ? 8 : 0)),
    texture: clampScore(82 - avgTexture * 1.35),
    volume: clampScore(76 - Math.max(0, lumStd - 34) * 0.55),
    pigmentation: clampScore(80 - Math.max(0, Math.abs(avgWarmth - 22)) * 0.55 - lumStd * 0.18),
    jawline: clampScore(74 - Math.max(0, (130 - avgLum) * 0.12)),
  }

  // Apply any user-selected priority concerns so their focus areas are highlighted
  for (const key of selectedConcerns) {
    baseScores[key] = clampScore(Math.min(baseScores[key], 61) - 4)
  }

  return { rawScores: baseScores, previewDataUrl }
}

/**
 * Generates balanced preliminary scores when using Guided Assessment without a photo.
 */
export function buildGuidedScores(selectedConcerns: FaceConditionMetric['id'][]): RawScores {
  const scores: RawScores = {
    hydration: 78,
    fineLines: 79,
    texture: 80,
    volume: 81,
    pigmentation: 82,
    jawline: 80,
  }

  selectedConcerns.forEach((key, index) => {
    // Primary selected concern gets slightly lower score so it leads the plan
    scores[key] = index === 0 ? 56 : 63
  })

  if (selectedConcerns.length === 0) {
    scores.hydration = 62
    scores.fineLines = 66
  }

  return scores
}
