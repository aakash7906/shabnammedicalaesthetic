import { Link, useLocation } from 'react-router-dom'
import { Calendar, Home, LayoutGrid, ScanFace, ShoppingBag } from 'lucide-react'
import { useLanguage } from '@/context/LanguageContext'
import { cn } from '@/lib/utils'

export function MobileBottomBar() {
  const { pathname } = useLocation()
  const { t } = useLanguage()

  const tabs = [
    {
      label: t('Home', 'Accueil'),
      to: '/',
      icon: Home,
      isActive: pathname === '/',
      isScanner: false,
    },
    {
      label: t('Services', 'Services'),
      to: '/services',
      icon: LayoutGrid,
      isActive: pathname.startsWith('/services'),
      isScanner: false,
    },
    {
      label: t('Scan', 'Scanner'),
      to: '/scan',
      icon: ScanFace,
      isActive: pathname.startsWith('/scan'),
      isScanner: true,
    },
    {
      label: t('Shop', 'Boutique'),
      to: '/shop',
      icon: ShoppingBag,
      isActive: pathname.startsWith('/shop'),
      isScanner: false,
    },
    {
      label: t('Book', 'Réserver'),
      to: '/book',
      icon: Calendar,
      isActive: pathname.startsWith('/book'),
      isScanner: false,
    },
  ]

  return (
    <div className="pointer-events-none fixed bottom-0 left-0 right-0 z-40 px-4 pb-2.5 md:hidden">
      <nav
        aria-label="Mobile Bottom Navigation"
        className="pointer-events-auto mx-auto grid max-w-md grid-cols-5 items-center rounded-full border border-border bg-card/95 px-2 py-1.5 shadow-lg backdrop-blur-md"
      >
        {tabs.map((tab) => {
          const Icon = tab.icon
          return (
            <Link
              key={tab.to}
              to={tab.to}
              className="flex flex-col items-center justify-center gap-0.5 text-[10px] transition-all"
            >
              <span
                className={cn(
                  'flex items-center justify-center rounded-full transition-colors duration-200',
                  tab.isScanner ? 'h-8 w-8' : 'h-7 w-7',
                  tab.isActive
                    ? 'bg-primary text-primary-foreground shadow-xs'
                    : tab.isScanner
                      ? 'bg-accent text-accent-foreground ring-1 ring-primary/30'
                      : 'text-muted-foreground hover:text-foreground',
                )}
              >
                <Icon className={tab.isScanner ? 'h-4 w-4' : 'h-3.5 w-3.5'} />
              </span>
              <span
                className={cn(
                  'leading-none transition-colors',
                  tab.isActive
                    ? 'font-semibold text-foreground'
                    : 'font-medium text-muted-foreground',
                )}
              >
                {tab.label}
              </span>
            </Link>
          )
        })}
      </nav>
    </div>
  )
}
