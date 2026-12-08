import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom'
import { ArrowLeft, Calendar, Phone, User } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useLanguage } from '@/context/LanguageContext'
import { CLINIC_INFO, SERVICES } from '@/data/clinicData'
import { cn } from '@/lib/utils'

const TOP_LEVEL_MOBILE_ROUTES = ['/', '/services', '/book', '/menu']

export function Navbar() {
  const { pathname } = useLocation()
  const navigate = useNavigate()
  const { lang, setLang, t } = useLanguage()

  const NAV_LINKS = [
    { label: t('Home', 'Accueil'), to: '/' },
    { label: t('Services', 'Services'), to: '/services' },
    { label: t('Skincare', 'Soins'), to: '/skincare' },
    { label: t('Gallery', 'Galerie'), to: '/gallery' },
    { label: t('About', 'À propos'), to: '/about' },
    { label: t('Contact', 'Contact'), to: '/contact' },
  ]

  const isTopLevelMobile = TOP_LEVEL_MOBILE_ROUTES.includes(pathname)

  function getMobilePageTitle(): string {
    if (pathname.startsWith('/services/')) {
      const slug = pathname.replace('/services/', '')
      return SERVICES.find((s) => s.slug === slug)?.shortName ?? t('Treatment', 'Traitement')
    }
    if (pathname.startsWith('/skincare')) return t('Skincare Brands', 'Soins Médicaux')
    if (pathname.startsWith('/gallery')) return t('Results Gallery', 'Galerie Résultats')
    if (pathname.startsWith('/about')) return t('About Clinic', 'À Propos')
    if (pathname.startsWith('/contact')) return t('Contact Us', 'Nous Joindre')
    if (pathname.startsWith('/profile')) return t('My Profile', 'Mon Profil')
    return CLINIC_INFO.shortName
  }

  return (
    <header className="sticky top-0 z-40 w-full border-b border-border bg-background/95 backdrop-blur-md">
      {/* Subtle Top Clinic Info Bar (Tablet & Desktop) */}
      <div className="hidden md:block border-b border-border bg-secondary/60 text-xs text-muted-foreground">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-1.5 sm:px-6 lg:px-8">
          <span>{CLINIC_INFO.hoursPrimary}</span>
          <div className="flex items-center gap-4">
            <a
              href="tel:5145537373"
              className="inline-flex items-center gap-1.5 hover:text-foreground transition-colors"
            >
              <Phone className="h-3 w-3 text-primary" />
              {CLINIC_INFO.phones[0]}
            </a>
            <span className="text-border">|</span>
            <a
              href="tel:4505057373"
              className="hover:text-foreground transition-colors"
            >
              {CLINIC_INFO.phones[1]}
            </a>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <div className="mx-auto flex h-15 max-w-7xl items-center justify-between px-4 sm:h-18 sm:px-6 lg:px-8">
        {/* Left: Contextual Back Header on Inner Mobile Pages OR Brand Logo */}
        {!isTopLevelMobile ? (
          <div className="flex items-center gap-2.5 md:hidden min-w-0">
            <button
              type="button"
              onClick={() => navigate(-1)}
              aria-label={t('Go back', 'Retour')}
              className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-border bg-card text-foreground transition-colors hover:bg-secondary cursor-pointer"
            >
              <ArrowLeft className="h-4 w-4" />
            </button>
            <span className="truncate font-serif text-lg font-semibold text-foreground">
              {getMobilePageTitle()}
            </span>
          </div>
        ) : null}

        <Link
          to="/"
          className={cn(
            'items-center gap-2.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-lg',
            isTopLevelMobile ? 'flex' : 'hidden md:flex',
          )}
        >
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-inverted p-1.5 shadow-xs sm:h-10 sm:w-10">
            <img
              src="/images/logo.png"
              alt={CLINIC_INFO.name}
              className="h-full w-full object-contain"
            />
          </div>
          <div className="flex flex-col">
            <span className="font-serif text-base font-semibold leading-tight tracking-tight text-foreground sm:text-lg">
              Shabnam
            </span>
            <span className="text-[10px] font-medium uppercase tracking-[0.16em] text-muted-foreground">
              Medical Aesthetic
            </span>
          </div>
        </Link>

        {/* Desktop Links */}
        <nav className="hidden lg:flex items-center gap-1" aria-label="Primary">
          {NAV_LINKS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                cn(
                  'rounded-lg px-3.5 py-2 text-sm font-medium transition-colors',
                  isActive
                    ? 'bg-accent text-accent-foreground'
                    : 'text-muted-foreground hover:bg-secondary hover:text-foreground',
                )
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        {/* Right Actions: EN/FR Toggle + Profile Icon + Desktop Book CTA */}
        <div className="flex items-center gap-2">
          <div
            className="inline-flex items-center rounded-full border border-border bg-card p-0.5 text-[11px] font-semibold"
            role="group"
            aria-label="Language switcher"
          >
            {(['en', 'fr'] as const).map((code) => (
              <button
                key={code}
                type="button"
                onClick={() => setLang(code)}
                className={cn(
                  'rounded-full px-2 py-1 uppercase transition-colors cursor-pointer',
                  lang === code
                    ? 'bg-primary text-primary-foreground'
                    : 'text-muted-foreground hover:text-foreground',
                )}
              >
                {code}
              </button>
            ))}
          </div>

          <Link
            to="/profile"
            aria-label={t('User Profile', 'Profil Utilisateur')}
            className={cn(
              'inline-flex h-9 w-9 items-center justify-center rounded-full border transition-colors',
              pathname.startsWith('/profile')
                ? 'border-primary bg-accent text-accent-foreground'
                : 'border-border bg-card text-foreground hover:border-primary/50 hover:bg-secondary',
            )}
          >
            <User className="h-4 w-4 text-primary" />
          </Link>

          <Button asChild size="sm" className="hidden md:inline-flex">
            <Link to="/book">
              <Calendar className="h-4 w-4" />
              {t('Book Now', 'Réserver')}
            </Link>
          </Button>
        </div>
      </div>
    </header>
  )
}
