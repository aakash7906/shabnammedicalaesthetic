import { useState } from 'react'
import { ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

interface OnboardingFlowProps {
  onComplete: () => void
}

const SLIDES = [
  {
    id: 'beauty',
    title: 'Embrace Your Natural Beauty',
    image: '/images/onboarding-1.webp',
    imagePosition: 'object-center',
  },
  {
    id: 'precision',
    title: 'Zero Guesswork. Safe Results.',
    image: '/images/onboarding-2.webp',
    imagePosition: 'object-[46%_center]',
  },
  {
    id: 'booking',
    title: 'Effortless Online Scheduling',
    image: '/images/onboarding-3.webp',
    imagePosition: 'object-[62%_center]',
  },
]

export function OnboardingFlow({ onComplete }: OnboardingFlowProps) {
  const [index, setIndex] = useState(0)

  const slide = SLIDES[index]
  const isLast = index === SLIDES.length - 1

  function handleNext() {
    if (isLast) {
      onComplete()
      return
    }
    setIndex((prev) => prev + 1)
  }

  return (
    <div className="fixed inset-0 z-50 flex flex-col justify-between overflow-hidden bg-inverted px-5 py-6 text-white sm:px-8 sm:py-10">
      {/* Full-Screen Background Image + Scrim */}
      <img
        src={slide.image}
        alt={slide.title}
        loading="eager"
        decoding="async"
        fetchPriority="high"
        className={cn(
          'absolute inset-0 h-full w-full object-cover transition-all duration-500',
          slide.imagePosition,
        )}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/10 to-transparent" />

      {/* Top Bar: Skip */}
      <div className="relative z-10 mx-auto flex w-full max-w-md items-center justify-end">
        <button
          type="button"
          onClick={onComplete}
          className="rounded-full bg-black/30 px-3.5 py-1.5 text-xs font-medium text-white/90 backdrop-blur-xs hover:bg-black/50 hover:text-white transition-colors cursor-pointer"
        >
          Skip
        </button>
      </div>

      {/* Bottom Content + Controls */}
      <div className="relative z-10 mx-auto w-full max-w-md space-y-6">
        <div className="text-center px-1">
          <h2 className="font-serif text-3xl font-semibold leading-tight text-white">
            {slide.title}
          </h2>
        </div>

        <div className="flex items-center justify-center gap-2" aria-label="Onboarding progress">
          {SLIDES.map((s, i) => (
            <button
              key={s.id}
              type="button"
              onClick={() => setIndex(i)}
              aria-label={`Go to slide ${i + 1}`}
              className={cn(
                'h-2 rounded-full transition-all cursor-pointer',
                i === index ? 'w-7 bg-primary' : 'w-2 bg-white/40 hover:bg-white/70',
              )}
            />
          ))}
        </div>

        <Button size="lg" className="w-full" onClick={handleNext}>
          Continue
          <ArrowRight className="h-4 w-4" />
        </Button>
      </div>
    </div>
  )
}
