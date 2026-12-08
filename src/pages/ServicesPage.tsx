import { useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Search, X } from 'lucide-react'
import { SectionHeader } from '@/components/common/SectionHeader'
import { ServiceCard } from '@/components/common/ServiceCard'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { useLanguage } from '@/context/LanguageContext'
import { SERVICES } from '@/data/clinicData'
import { SKIN_CONCERNS } from '@/data/concerns'
import type { ServiceCategory } from '@/types/clinic'

const CATEGORY_TABS: ('All' | ServiceCategory)[] = [
  'All',
  'Injectables',
  'Skin Rejuvenation',
  'Laser & Hair',
  'Diagnostics',
]

export function ServicesPage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const { lang, t } = useLanguage()

  const initialCategory = searchParams.get('category') || 'All'
  const validInitial = CATEGORY_TABS.includes(initialCategory as 'All' | ServiceCategory)
    ? initialCategory
    : 'All'

  const [selectedCategory, setSelectedCategory] = useState<string>(validInitial)
  const [selectedConcern, setSelectedConcern] = useState<string>(
    searchParams.get('concern') || 'all',
  )
  const [query, setQuery] = useState('')

  const activeConcernObj =
    selectedConcern === 'all'
      ? undefined
      : SKIN_CONCERNS.find((c) => c.id === selectedConcern)

  const filteredServices = useMemo(() => {
    return SERVICES.filter((service) => {
      const matchesCategory =
        selectedCategory === 'All' || service.category === selectedCategory

      const matchesConcern =
        !activeConcernObj || activeConcernObj.serviceSlugs.includes(service.slug)

      const q = query.trim().toLowerCase()
      const matchesQuery =
        !q ||
        service.name.toLowerCase().includes(q) ||
        service.tagline.toLowerCase().includes(q) ||
        service.description.toLowerCase().includes(q) ||
        service.idealFor.some((item) => item.toLowerCase().includes(q))

      return matchesCategory && matchesConcern && matchesQuery
    })
  }, [selectedCategory, activeConcernObj, query])

  function handleCategoryChange(value: string) {
    setSelectedCategory(value)
    if (value === 'All') {
      searchParams.delete('category')
    } else {
      searchParams.set('category', value)
    }
    setSearchParams(searchParams, { replace: true })
  }

  function handleConcernChange(value: string) {
    setSelectedConcern(value)
    if (value === 'all') {
      searchParams.delete('concern')
    } else {
      searchParams.set('concern', value)
    }
    setSearchParams(searchParams, { replace: true })
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-4 sm:px-6 sm:py-10 lg:px-8">
      <SectionHeader
        title={t('Medical Aesthetic Services', 'Services Esthétiques Médicaux')}
      />

      {/* Inline Dual Dropdowns + Search */}
      <div className="mt-4 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <div className="grid grid-cols-2 gap-2.5 lg:w-[440px] lg:shrink-0">
          <Select value={selectedConcern} onValueChange={handleConcernChange}>
            <SelectTrigger aria-label={t('Skin Concern', 'Objectif')} className="h-9 rounded-md text-xs">
              <SelectValue placeholder={t('All Concerns', 'Tous objectifs')} />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">{t('All Concerns', 'Tous objectifs')}</SelectItem>
              {SKIN_CONCERNS.map((concern) => (
                <SelectItem key={concern.id} value={concern.id}>
                  {lang === 'fr' ? concern.labelFr : concern.labelEn}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Select value={selectedCategory} onValueChange={handleCategoryChange}>
            <SelectTrigger aria-label={t('Category', 'Catégorie')} className="h-9 rounded-md text-xs">
              <SelectValue placeholder={t('All Categories', 'Toutes catégories')} />
            </SelectTrigger>
            <SelectContent>
              {CATEGORY_TABS.map((cat) => (
                <SelectItem key={cat} value={cat}>
                  {cat === 'All' ? t('All Categories', 'Toutes catégories') : cat}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="relative w-full lg:w-80">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t('Search treatments or concerns...', 'Rechercher un soin...')}
            className="h-9 rounded-md pl-10 pr-9 text-xs"
            aria-label="Search treatments"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              aria-label="Clear search"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-md p-1 text-muted-foreground hover:text-foreground cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>
      </div>

      <p className="mt-5 text-xs font-medium text-muted-foreground">
        {t(
          `Showing ${filteredServices.length} of ${SERVICES.length} treatments`,
          `${filteredServices.length} sur ${SERVICES.length} traitements affichés`,
        )}
      </p>

      {filteredServices.length > 0 ? (
        <div className="mt-4 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredServices.map((service) => (
            <ServiceCard key={service.id} service={service} />
          ))}
        </div>
      ) : (
        <div className="mt-10 rounded-2xl border border-dashed border-border bg-card p-10 text-center">
          <p className="font-serif text-xl font-semibold text-foreground">
            {t('No matching treatments found', 'Aucun traitement trouvé')}
          </p>
          <p className="mt-1.5 text-sm text-muted-foreground">
            {t(
              'Try clearing your search or resetting the category and concern filters.',
              'Essayez de réinitialiser vos filtres de recherche.',
            )}
          </p>
          <Button
            variant="outline"
            className="mt-4"
            onClick={() => {
              setQuery('')
              handleConcernChange('all')
              handleCategoryChange('All')
            }}
          >
            {t('Reset Filters', 'Réinitialiser')}
          </Button>
        </div>
      )}
    </div>
  )
}
