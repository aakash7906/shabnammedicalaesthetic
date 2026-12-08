import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowRight,
  ArrowUpRight,
  Calendar,
  MapPin,
  Search,
  ShieldCheck,
  Sparkles,
  Star,
} from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { useLanguage } from '@/context/LanguageContext'
import {
  CLINIC_INFO,
  SERVICES,
  SKINCARE_BRANDS,
  TESTIMONIALS,
} from '@/data/clinicData'
import { SKIN_CONCERNS } from '@/data/concerns'
import { cn } from '@/lib/utils'

export function HomePage() {
  const { lang, t } = useLanguage()
  const [activeConcern, setActiveConcern] = useState<string>('all')

  const carouselServices = useMemo(() => {
    if (activeConcern === 'all') {
      return SERVICES.filter((s) => s.featured)
    }
    const concern = SKIN_CONCERNS.find((c) => c.id === activeConcern)
    if (!concern) return SERVICES.filter((s) => s.featured)
    return SERVICES.filter((s) => concern.serviceSlugs.includes(s.slug))
  }, [activeConcern])

  return (
    <div className="mx-auto flex w-full max-w-7xl flex-col gap-5 px-4 py-4 sm:gap-7 sm:px-6 sm:py-8 lg:px-8">
      {/* 1. Top Greeting & Quick Search Row */}
      <section className="flex items-center justify-between gap-4">
        <div>
          <p className="text-xs font-medium text-muted-foreground">
            {t('Welcome back,', 'Bienvenue,')}
          </p>
          <p className="text-base font-semibold text-foreground sm:text-lg">
            Sarah Tremblay
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Link
            to="/services"
            aria-label={t('Search treatments', 'Rechercher un soin')}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border bg-card text-foreground shadow-2xs transition-colors hover:bg-secondary"
          >
            <Search className="h-4 w-4" />
          </Link>
          <Link
            to="/book"
            aria-label={t('Book appointment', 'Prendre rendez-vous')}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border bg-card text-foreground shadow-2xs transition-colors hover:bg-secondary"
          >
            <Calendar className="h-4 w-4 text-primary" />
          </Link>
        </div>
      </section>

      {/* 2. Headline + Featured Skin Check / Clinic Card */}
      <section className="grid grid-cols-1 gap-3.5 sm:gap-5 lg:grid-cols-12 lg:items-center">
        <div className="space-y-3 sm:space-y-4 lg:col-span-5">
          <h1 className="font-serif text-[28px] font-semibold leading-[1.12] tracking-tight text-foreground sm:text-4xl lg:text-5xl">
            {t('Your Daily Skin Check.', 'Votre Bilan Beauté.')}
          </h1>
          <p className="hidden lg:block text-base leading-relaxed text-muted-foreground">
            {t(
              CLINIC_INFO.heroSubheadline,
              'Découvrez des soins esthétiques sécuritaires et personnalisés à Laval et Montréal.',
            )}
          </p>
          <div className="hidden lg:flex items-center gap-3 pt-1">
            <Button asChild size="lg">
              <Link to="/book">
                <Calendar className="h-4 w-4" />
                {t('Book Consultation', 'Réserver')}
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link to="/services">{t('All 13 Services', 'Tous les Soins')}</Link>
            </Button>
          </div>
        </div>

        {/* Warm Aesthetic Feature Card */}
        <Link
          to="/services/skin-analyzing"
          className="group relative overflow-hidden rounded-3xl border border-border bg-gradient-to-br from-secondary via-accent/60 to-secondary p-5 shadow-xs transition-all hover:border-primary/40 hover:shadow-md lg:col-span-7"
        >
          <div className="relative z-10 flex items-center justify-between gap-4">
            <div className="space-y-1.5 py-1">
              <p className="text-xs font-medium text-muted-foreground">
                {t('Your Skin Health', 'Santé de Votre Peau')}
              </p>
              <p className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
                82%
              </p>
              <p className="text-xs text-muted-foreground">
                {t('Last Scan: 3 days ago • Laval Clinic', 'Dernière analyse : il y a 3 jours')}
              </p>
              <span className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-primary group-hover:underline">
                {t('View Skin Analyzing', 'Voir Analyse de Peau')}
                <ArrowRight className="h-3.5 w-3.5" />
              </span>
            </div>

            <div className="relative h-32 w-28 shrink-0 overflow-hidden rounded-2xl border border-border/60 bg-card shadow-xs sm:h-40 sm:w-36">
              <img
                src="/images/skin-booster.png"
                alt="Skin Analysis at Shabnam Medical Aesthetic"
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>
          </div>
        </Link>
      </section>

      {/* 3. Explore by Skin Concern + Interactive Treatment Carousel */}
      <section className="space-y-4">
        <div className="flex items-center justify-between gap-2">
          <h2 className="font-serif text-2xl font-semibold text-foreground sm:text-3xl">
            {t('Explore by Skin concern', 'Explorer par Objectif')}
          </h2>
          <Link
            to="/services"
            className="text-xs font-semibold text-primary hover:underline shrink-0"
          >
            {t('See all', 'Voir tout')}
          </Link>
        </div>

        {/* Horizontal Scrollable Concern Pills */}
        <div className="flex gap-2 overflow-x-auto pb-1">
          <button
            type="button"
            onClick={() => setActiveConcern('all')}
            className={cn(
              'shrink-0 rounded-full border px-4 py-2 text-xs font-semibold transition-colors cursor-pointer',
              activeConcern === 'all'
                ? 'border-inverted bg-inverted text-inverted-foreground'
                : 'border-border bg-card text-foreground hover:bg-secondary',
            )}
          >
            {t('All', 'Tous')}
          </button>

          {SKIN_CONCERNS.map((concern) => {
            const isActive = activeConcern === concern.id
            return (
              <button
                key={concern.id}
                type="button"
                onClick={() => setActiveConcern(concern.id)}
                className={cn(
                  'shrink-0 rounded-full border px-4 py-2 text-xs font-medium transition-colors cursor-pointer',
                  isActive
                    ? 'border-inverted bg-inverted text-inverted-foreground font-semibold'
                    : 'border-border bg-card text-foreground hover:bg-secondary',
                )}
              >
                {lang === 'fr' ? concern.labelFr : concern.labelEn}
              </button>
            )
          })}
        </div>

        {/* Horizontal Snap Treatment Cards Carousel */}
        <div className="-mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-2 sm:mx-0 sm:grid sm:grid-cols-2 sm:overflow-visible sm:px-0 lg:grid-cols-3">
          {carouselServices.map((service) => (
            <Link
              key={service.id}
              to={`/services/${service.slug}`}
              className="group relative aspect-[3/3.5] w-[74%] shrink-0 snap-center overflow-hidden rounded-3xl border border-border bg-muted shadow-sm sm:w-auto sm:aspect-[4/4.2]"
            >
              <img
                src={service.image}
                alt={service.name}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-inverted/55 via-transparent to-transparent" />

              {/* Top-Right Circular Action Button */}
              <span className="absolute right-3.5 top-3.5 flex h-9 w-9 items-center justify-center rounded-full bg-inverted text-inverted-foreground shadow-sm transition-transform group-hover:scale-105">
                <ArrowUpRight className="h-4 w-4" />
              </span>

              {/* Bottom-Left Floating Pill Label */}
              <div className="absolute inset-x-3.5 bottom-3.5 flex items-end justify-between gap-2">
                <div className="rounded-2xl border border-border/60 bg-card/92 px-3.5 py-2 backdrop-blur-md shadow-xs">
                  <p className="text-xs font-semibold text-card-foreground">
                    {service.shortName}
                  </p>
                  <p className="text-[11px] text-muted-foreground">
                    {service.duration} • {service.category}
                  </p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 4. Quick Clinic Actions & Skincare Strip */}
      <section className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <Card className="border-primary/25 bg-card">
          <CardContent className="flex items-center justify-between gap-4 p-5">
            <div className="space-y-1">
              <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-primary">
                <ShieldCheck className="h-3.5 w-3.5" />
                <span>{t('Laval & Montreal', 'Laval & Montréal')}</span>
              </div>
              <h3 className="font-serif text-xl font-semibold text-card-foreground">
                {t('Ready for a Consultation?', 'Prêt(e) pour une Consultation ?')}
              </h3>
              <p className="text-xs text-muted-foreground">
                {CLINIC_INFO.hoursPrimary}
              </p>
            </div>
            <Button asChild size="sm" className="shrink-0">
              <Link to="/book">
                <Calendar className="h-4 w-4" />
                {t('Book', 'Réserver')}
              </Link>
            </Button>
          </CardContent>
        </Card>

        <Card className="bg-secondary/40">
          <CardContent className="flex items-center justify-between gap-4 p-5">
            <div className="space-y-1.5">
              <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-primary">
                <Sparkles className="h-3.5 w-3.5" />
                <span>{t('Medical-Grade Skincare', 'Soins Médicaux')}</span>
              </div>
              <p className="text-sm font-semibold text-card-foreground">
                {SKINCARE_BRANDS.slice(0, 3).map((b) => b.name).join(' • ')}
              </p>
              <p className="text-xs text-muted-foreground">
                {t('+ SkinMedica, Alastin & EltaMD', '+ SkinMedica, Alastin et EltaMD')}
              </p>
            </div>
            <Button asChild variant="outline" size="sm" className="shrink-0">
              <Link to="/skincare">{t('Explore', 'Voir')}</Link>
            </Button>
          </CardContent>
        </Card>
      </section>

      {/* 5. Patient Reviews Horizontal Strip */}
      <section className="space-y-4">
        <div className="flex items-center justify-between gap-2">
          <h2 className="font-serif text-2xl font-semibold text-foreground">
            {t('What Our Patients Say', 'Avis de Nos Patients')}
          </h2>
          <Badge variant="accent">5.0 ★ Laval</Badge>
        </div>

        <div className="-mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-2 sm:mx-0 sm:grid sm:grid-cols-3 sm:overflow-visible sm:px-0">
          {TESTIMONIALS.map((item) => (
            <Card key={item.id} className="w-[82%] shrink-0 snap-center sm:w-auto">
              <CardContent className="flex h-full flex-col justify-between gap-3 p-5">
                <div className="space-y-2.5">
                  <div className="flex items-center gap-1 text-primary">
                    {Array.from({ length: item.rating }).map((_, i) => (
                      <Star key={i} className="h-3.5 w-3.5 fill-primary" />
                    ))}
                  </div>
                  <p className="text-xs leading-relaxed text-foreground line-clamp-4">
                    “{item.quote}”
                  </p>
                </div>
                <div className="border-t border-border/60 pt-2.5">
                  <p className="text-xs font-semibold text-card-foreground">{item.author}</p>
                  <p className="text-[11px] text-muted-foreground">{item.treatment}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* 6. Compact Clinic Location Footer Card */}
      <section className="pb-2">
        <Link
          to="/contact"
          className="flex items-center justify-between gap-3 rounded-2xl border border-border bg-card p-4 transition-colors hover:border-primary/40"
        >
          <div className="flex items-center gap-3 min-w-0">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-accent text-accent-foreground">
              <MapPin className="h-4 w-4" />
            </div>
            <div className="min-w-0">
              <p className="truncate text-xs font-semibold text-card-foreground">
                {CLINIC_INFO.name}
              </p>
              <p className="truncate text-[11px] text-muted-foreground">
                {CLINIC_INFO.address}
              </p>
            </div>
          </div>
          <ArrowRight className="h-4 w-4 shrink-0 text-muted-foreground" />
        </Link>
      </section>
    </div>
  )
}
