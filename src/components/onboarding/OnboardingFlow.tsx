import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ArrowRight, Calendar, ShieldCheck, Sparkles } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

interface OnboardingFlowProps {
  onComplete: () => void
}

const SLIDES = [
  {
    id: 'beauty',
    eyebrow: 'Welcome to Shabnam',
    title: 'Embrace Your Natural Beauty',
    description:
      'Customized, non-surgical aesthetic treatments crafted around your unique facial harmony and skin goals.',
    image: '/images/hero-clinic.webp',
    badge: 'Personalized Care',
    icon: Sparkles,
  },
  {
    id: 'precision',
    eyebrow: 'Clinical Excellence',
    title: 'Zero Guesswork. Safe Results.',
    description:
      'Health Canada-approved injectables, Fraxel laser, HydraFacial, and diagnostic skin analysis by certified specialists.',
    image: '/images/pillar-1.png',
    badge: 'Certified Specialists',
    icon: ShieldCheck,
  },
  {
    id: 'booking',
    eyebrow: 'Laval & Montreal',
    title: 'Effortless Online Scheduling',
    description:
      'Explore 13 medical aesthetic treatments, save favorites, and request your consultation in under two minutes.',
    image: '/images/skin-booster.png',
    badge: 'Tue – Sat • 10 AM – 5 PM',
    icon: Calendar,
  },
]

export function OnboardingFlow({ onComplete }: OnboardingFlowProps) {
  const [index, setIndex] = useState(0)
  const navigate = useNavigate()

  const slide = SLIDES[index]
  const Icon = slide.icon
  const isLast = index === SLIDES.length - 1

  function handleNext() {
    if (isLast) {
      onComplete()
      return
    }
    setIndex((prev) => prev + 1)
  }

  function handleBookStart() {
    onComplete()
    navigate('/book')
  }

  return (
    <div className="fixed inset-0 z-50 flex flex-col justify-between bg-background px-5 py-6 text-foreground sm:px-8 sm:py-10">
      {/* Top Bar: Skip */}
      <div className="mx-auto flex w-full max-w-md items-center justify-between">
        <div className="flex items-center gap-2">
          <img src="/images/logo.png" alt="Shabnam" className="h-7 w-7 rounded-md object-contain" />
          <span className="font-serif text-base font-semibold text-foreground">Shabnam</span>
        </div>
        <button
          type="button"
          onClick={onComplete}
          className="rounded-lg px-3 py-1.5 text-xs font-medium text-muted-foreground hover:bg-secondary hover:text-foreground transition-colors cursor-pointer"
        >
          Skip
        </button>
      </div>

      {/* Main Slide Content */}
      <div className="mx-auto flex w-full max-w-md flex-1 flex-col justify-center py-6 space-y-6">
        <div className="relative aspect-[4/3.6] w-full overflow-hidden rounded-3xl border border-border bg-card shadow-md">
          <img
            src={slide.image}
            alt={slide.title}
            className="h-full w-full object-cover"
          />
          <div className="absolute left-3.5 top-3.5 inline-flex items-center gap-1.5 rounded-full border border-border/70 bg-card/90 px-3 py-1 text-xs font-medium text-card-foreground backdrop-blur-xs shadow-xs">
            <Icon className="h-3.5 w-3.5 text-primary" />
            <span>{slide.badge}</span>
          </div>
        </div>

        <div className="space-y-2.5 text-center px-1">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">
            {slide.eyebrow}
          </p>
          <h2 className="font-serif text-3xl font-semibold leading-tight text-foreground">
            {slide.title}
          </h2>
          <p className="text-sm leading-relaxed text-muted-foreground">
            {slide.description}
          </p>
        </div>
      </div>

      {/* Bottom Controls: Dots + CTA */}
      <div className="mx-auto w-full max-w-md space-y-5">
        <div className="flex items-center justify-center gap-2" aria-label="Onboarding progress">
          {SLIDES.map((s, i) => (
            <button
              key={s.id}
              type="button"
              onClick={() => setIndex(i)}
              aria-label={`Go to slide ${i + 1}`}
              className={cn(
                'h-2 rounded-full transition-all cursor-pointer',
                i === index ? 'w-7 bg-primary' : 'w-2 bg-border hover:bg-muted-foreground',
              )}
            />
          ))}
        </div>

        {isLast ? (
          <div className="grid grid-cols-1 gap-2.5">
            <Button size="lg" className="w-full" onClick={handleBookStart}>
              <Calendar className="h-4 w-4" />
              Book Consultation
            </Button>
            <Button size="lg" variant="outline" className="w-full" onClick={onComplete}>
              Explore Clinic App
            </Button>
          </div>
        ) : (
          <Button size="lg" className="w-full" onClick={handleNext}>
            Continue
            <ArrowRight className="h-4 w-4" />
          </Button>
        )}
      </div>
    </div>
  )
}
