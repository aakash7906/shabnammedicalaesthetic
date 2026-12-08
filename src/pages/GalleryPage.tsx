import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Calendar, Eye } from 'lucide-react'
import { SectionHeader } from '@/components/common/SectionHeader'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { GALLERY_ITEMS } from '@/data/clinicData'
import type { GalleryItem, ServiceCategory } from '@/types/clinic'

const GALLERY_CATEGORIES: ('All' | ServiceCategory)[] = [
  'All',
  'Injectables',
  'Skin Rejuvenation',
  'Laser & Hair',
]

export function GalleryPage() {
  const [category, setCategory] = useState<string>('All')
  const [selectedItem, setSelectedItem] = useState<GalleryItem | null>(null)

  const filteredItems = useMemo(() => {
    if (category === 'All') return GALLERY_ITEMS
    return GALLERY_ITEMS.filter((item) => item.category === category)
  }, [category])

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
      <SectionHeader
        eyebrow="Portfolio & Outcomes"
        title="Real People, Real Results"
        subtitle="Explore subtle, natural-looking outcomes achieved through customized medical aesthetic protocols at our Laval clinic."
      />

      <div className="mt-8">
        <Tabs value={category} onValueChange={setCategory}>
          <TabsList>
            {GALLERY_CATEGORIES.map((tab) => (
              <TabsTrigger key={tab} value={tab}>
                {tab}
              </TabsTrigger>
            ))}
          </TabsList>
        </Tabs>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {filteredItems.map((item) => (
          <Card
            key={item.id}
            className="group overflow-hidden hover:border-primary/40 hover:shadow-md"
          >
            <button
              type="button"
              onClick={() => setSelectedItem(item)}
              className="relative block aspect-[16/11] w-full overflow-hidden bg-muted text-left cursor-pointer"
            >
              <img
                src={item.image}
                alt={item.title}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 flex items-end justify-between bg-gradient-to-t from-inverted/70 via-transparent to-transparent p-4 opacity-90">
                <Badge variant="secondary" className="bg-card/90 text-card-foreground">
                  {item.category}
                </Badge>
                <span className="inline-flex items-center gap-1 rounded-full bg-card/90 px-2.5 py-1 text-xs font-medium text-card-foreground">
                  <Eye className="h-3.5 w-3.5 text-primary" />
                  Inspect
                </span>
              </div>
            </button>

            <CardContent className="space-y-2 p-5">
              <div className="flex items-center justify-between text-xs text-muted-foreground">
                <span>{item.area}</span>
                <span>{item.sessions}</span>
              </div>
              <h2 className="font-serif text-xl font-semibold text-card-foreground">
                {item.title}
              </h2>
              <p className="text-sm leading-relaxed text-muted-foreground">
                {item.summary}
              </p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Lightbox Modal */}
      <Dialog open={Boolean(selectedItem)} onOpenChange={(open) => !open && setSelectedItem(null)}>
        {selectedItem && (
          <DialogContent className="max-w-xl">
            <DialogHeader>
              <div className="mb-1">
                <Badge variant="accent">{selectedItem.category}</Badge>
              </div>
              <DialogTitle className="font-serif text-2xl">{selectedItem.title}</DialogTitle>
              <DialogDescription>
                {selectedItem.area} • {selectedItem.sessions}
              </DialogDescription>
            </DialogHeader>

            <div className="overflow-hidden rounded-xl border border-border bg-muted aspect-[16/10]">
              <img
                src={selectedItem.image}
                alt={selectedItem.title}
                className="h-full w-full object-cover"
              />
            </div>

            <p className="text-sm leading-relaxed text-muted-foreground">
              {selectedItem.summary}
            </p>

            <div className="flex flex-col gap-2.5 pt-2 sm:flex-row">
              <Button asChild className="flex-1">
                <Link to={`/book?service=${selectedItem.serviceSlug}`}>
                  <Calendar className="h-4 w-4" />
                  Book Similar Treatment
                </Link>
              </Button>
              <Button asChild variant="outline" className="flex-1">
                <Link to={`/services/${selectedItem.serviceSlug}`}>
                  View Treatment Info
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
            </div>
          </DialogContent>
        )}
      </Dialog>
    </div>
  )
}
