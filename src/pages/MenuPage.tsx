import { Link, useNavigate } from 'react-router-dom'
import {
  ChevronRight,
  Clock,
  Globe,
  Image,
  Info,
  Mail,
  MapPin,
  Phone,
  RotateCcw,
  Sparkles,
  Calendar,
} from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { useLanguage } from '@/context/LanguageContext'
import { CLINIC_INFO } from '@/data/clinicData'
import { cn } from '@/lib/utils'

const MENU_ITEMS = [
  {
    label: 'Medical-Grade Skincare',
    description: 'ZO Skin Health, SkinCeuticals, SkinMedica, Alastin & EltaMD',
    to: '/skincare',
    icon: Sparkles,
  },
  {
    label: 'Results Gallery',
    description: 'Real patient outcomes & treatment portfolio',
    to: '/gallery',
    icon: Image,
  },
  {
    label: 'About Our Clinic',
    description: 'Our story, clinical standards & certified team',
    to: '/about',
    icon: Info,
  },
  {
    label: 'Contact & Directions',
    description: 'Send an inquiry or view Laval clinic details',
    to: '/contact',
    icon: Mail,
  },
]

export function MenuPage() {
  const navigate = useNavigate()
  const { lang, setLang, t } = useLanguage()

  function handleReplayIntro() {
    localStorage.removeItem('shabnam_onboarding_seen')
    navigate('/')
    window.location.reload()
  }

  return (
    <div className="mx-auto max-w-2xl px-4 py-4 sm:px-6 sm:py-8">
      <div className="space-y-1.5">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">
          {t('Clinic Directory', 'Répertoire de la Clinique')}
        </p>
        <h1 className="font-serif text-3xl font-semibold text-foreground">
          {t('Explore & Clinic Info', 'Explorer & Informations')}
        </h1>
        <p className="text-sm text-muted-foreground">
          {t(
            'Quick access to skincare brands, results gallery, clinic story, and contact details.',
            'Accès rapide aux soins médicaux, galerie résultats, histoire et coordonnées.',
          )}
        </p>
      </div>

      {/* Bilingual EN / FR Preference Card */}
      <Card className="mt-6">
        <CardContent className="flex items-center justify-between gap-4 p-4">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-accent text-accent-foreground">
              <Globe className="h-4 w-4" />
            </div>
            <div>
              <p className="text-sm font-semibold text-card-foreground">
                {t('App Language', 'Langue de l’application')}
              </p>
              <p className="text-xs text-muted-foreground">English / Français</p>
            </div>
          </div>
          <div className="inline-flex rounded-lg border border-border bg-secondary p-0.5 text-xs font-semibold">
            {(['en', 'fr'] as const).map((code) => (
              <button
                key={code}
                type="button"
                onClick={() => setLang(code)}
                className={cn(
                  'rounded-md px-3 py-1.5 uppercase transition-colors cursor-pointer',
                  lang === code
                    ? 'bg-primary text-primary-foreground'
                    : 'text-muted-foreground hover:text-foreground',
                )}
              >
                {code === 'en' ? 'EN' : 'FR'}
              </button>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Navigation List */}
      <Card className="mt-6 overflow-hidden">
        <div className="divide-y divide-border">
          {MENU_ITEMS.map((item) => {
            const Icon = item.icon
            return (
              <Link
                key={item.to}
                to={item.to}
                className="flex items-center justify-between gap-4 p-4 transition-colors hover:bg-secondary/50"
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-accent text-accent-foreground">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-card-foreground">{item.label}</p>
                    <p className="truncate text-xs text-muted-foreground">{item.description}</p>
                  </div>
                </div>
                <ChevronRight className="h-4 w-4 shrink-0 text-muted-foreground" />
              </Link>
            )
          })}
        </div>
      </Card>

      {/* Clinic Quick Info Card */}
      <Card className="mt-6">
        <CardContent className="space-y-4 p-5">
          <h2 className="font-serif text-xl font-semibold text-card-foreground">
            {CLINIC_INFO.name}
          </h2>

          <div className="space-y-3 text-sm text-muted-foreground">
            <div className="flex items-start gap-3">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
              <span>{CLINIC_INFO.address}</span>
            </div>
            <div className="flex items-start gap-3">
              <Clock className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
              <div>
                <p>{CLINIC_INFO.hoursPrimary}</p>
                <p className="text-xs">{CLINIC_INFO.closedDays}</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Phone className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
              <div className="flex flex-wrap gap-x-4 gap-y-1">
                <a href="tel:5145537373" className="hover:text-primary transition-colors">
                  {CLINIC_INFO.phones[0]}
                </a>
                <a href="tel:4505057373" className="hover:text-primary transition-colors">
                  {CLINIC_INFO.phones[1]}
                </a>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2.5 pt-2">
            <Button asChild variant="outline">
              <a href="tel:5145537373">
                <Phone className="h-4 w-4" />
                Call Clinic
              </a>
            </Button>
            <Button asChild>
              <Link to="/book">
                <Calendar className="h-4 w-4" />
                Book Now
              </Link>
            </Button>
          </div>

          <button
            type="button"
            onClick={handleReplayIntro}
            className="flex w-full items-center justify-center gap-2 rounded-xl border border-border bg-secondary/40 py-2.5 text-xs font-medium text-muted-foreground hover:bg-secondary hover:text-foreground transition-colors cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Replay Splash &amp; Onboarding
          </button>
        </CardContent>
      </Card>
    </div>
  )
}
