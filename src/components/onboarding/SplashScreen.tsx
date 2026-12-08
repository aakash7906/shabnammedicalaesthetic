import { useEffect } from 'react'
import { CLINIC_INFO } from '@/data/clinicData'

interface SplashScreenProps {
  onFinish: () => void
}

const ONBOARDING_PRELOAD_IMAGES = [
  '/images/onboarding-1.webp',
  '/images/onboarding-2.webp',
  '/images/onboarding-3.webp',
]

export function SplashScreen({ onFinish }: SplashScreenProps) {
  useEffect(() => {
    ONBOARDING_PRELOAD_IMAGES.forEach((src) => {
      const img = new window.Image()
      img.src = src
      void img.decode().catch(() => {})
    })
    const timer = setTimeout(onFinish, 1600)
    return () => clearTimeout(timer)
  }, [onFinish])

  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-between bg-background px-6 py-12 text-foreground">
      <div />

      <div className="flex flex-col items-center text-center space-y-5">
        <div className="flex h-24 w-24 items-center justify-center overflow-hidden rounded-full border border-border bg-card p-1.5 shadow-md">
          <img
            src="/images/shabnam-logo.jpg"
            alt={CLINIC_INFO.name}
            className="h-full w-full rounded-full object-cover"
          />
        </div>

        <div className="space-y-1.5">
          <h1 className="font-serif text-3xl font-semibold tracking-tight text-foreground">
            Shabnam
          </h1>
          <p className="text-xs font-medium uppercase tracking-[0.24em] text-primary">
            Medical Aesthetic
          </p>
        </div>

        <p className="max-w-xs text-xs leading-relaxed text-muted-foreground">
          Laval &amp; Greater Montreal • Non-Surgical Aesthetic Clinic
        </p>
      </div>

      <div className="w-full max-w-[180px] space-y-2 text-center">
        <div className="h-1 w-full overflow-hidden rounded-full bg-secondary">
          <div className="h-full w-2/3 animate-pulse rounded-full bg-primary" />
        </div>
        <p className="text-[11px] text-muted-foreground">Preparing your experience</p>
      </div>
    </div>
  )
}
