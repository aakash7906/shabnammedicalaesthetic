import { useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { Calendar, Check, Sparkles } from 'lucide-react'
import { SectionHeader } from '@/components/common/SectionHeader'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { SKINCARE_BRANDS } from '@/data/clinicData'
import { cn } from '@/lib/utils'

export function SkincarePage() {
  const [searchParams] = useSearchParams()
  const initialBrand = searchParams.get('brand')
  const [selectedBrandId, setSelectedBrandId] = useState<string>(initialBrand || 'all')

  const displayedBrands =
    selectedBrandId === 'all'
      ? SKINCARE_BRANDS
      : SKINCARE_BRANDS.filter((b) => b.id === selectedBrandId)

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
      <SectionHeader
        eyebrow="Clinical Skincare"
        title="Top Medical-Grade Skincare Brands"
        subtitle="We carry dermatologist-dispensed formulations at our Laval clinic to support pre-treatment preparation, post-procedure healing, and daily skin longevity."
      />

      {/* Brand Filter Pills */}
      <div className="mt-8 flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setSelectedBrandId('all')}
          className={cn(
            'rounded-full border px-4 py-2 text-xs font-medium transition-colors cursor-pointer',
            selectedBrandId === 'all'
              ? 'border-primary bg-primary text-primary-foreground'
              : 'border-border bg-card text-foreground hover:bg-secondary',
          )}
        >
          All Brands ({SKINCARE_BRANDS.length})
        </button>
        {SKINCARE_BRANDS.map((brand) => (
          <button
            key={brand.id}
            type="button"
            onClick={() => setSelectedBrandId(brand.id)}
            className={cn(
              'rounded-full border px-4 py-2 text-xs font-medium transition-colors cursor-pointer',
              selectedBrandId === brand.id
                ? 'border-primary bg-primary text-primary-foreground'
                : 'border-border bg-card text-foreground hover:bg-secondary',
            )}
          >
            {brand.name}
          </button>
        ))}
      </div>

      {/* Brands Grid */}
      <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {displayedBrands.map((brand) => (
          <Card key={brand.id} className="flex flex-col justify-between">
            <CardContent className="space-y-4 p-6">
              <div className="flex items-center justify-between">
                <Badge variant="accent">Medical-Grade</Badge>
                <Sparkles className="h-4 w-4 text-primary" />
              </div>

              <div>
                <h2 className="font-serif text-2xl font-semibold text-card-foreground">
                  {brand.name}
                </h2>
                <p className="mt-1 text-xs font-medium uppercase tracking-wider text-primary">
                  {brand.specialty}
                </p>
              </div>

              <p className="text-sm leading-relaxed text-muted-foreground">
                {brand.description}
              </p>

              <div className="space-y-2 border-t border-border/60 pt-4">
                <p className="text-xs font-semibold uppercase tracking-wider text-foreground">
                  Clinic Favorites
                </p>
                <ul className="space-y-1.5">
                  {brand.keyProducts.map((product) => (
                    <li
                      key={product}
                      className="flex items-center gap-2 text-sm text-muted-foreground"
                    >
                      <Check className="h-3.5 w-3.5 shrink-0 text-primary" />
                      <span>{product}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </CardContent>

            <div className="border-t border-border/60 p-5 pt-4">
              <Button asChild variant="outline" className="w-full">
                <Link to="/book?service=skin-analyzing">
                  <Calendar className="h-4 w-4" />
                  Book Skin Analysis &amp; Routine
                </Link>
              </Button>
            </div>
          </Card>
        ))}
      </div>
    </div>
  )
}
