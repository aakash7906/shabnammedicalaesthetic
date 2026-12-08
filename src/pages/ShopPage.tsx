import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ExternalLink,
  Minus,
  Plus,
  Search,
  ShoppingBag,
  Trash2,
  X,
} from 'lucide-react'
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
import { Input } from '@/components/ui/input'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { useLanguage } from '@/context/LanguageContext'
import { SHOP_PRODUCTS, type ShopProduct } from '@/data/shopProducts'
import { cn } from '@/lib/utils'

interface BagItem {
  product: ShopProduct
  quantity: number
}

function formatCad(amount: number): string {
  return `$${amount.toFixed(2)} CAD`
}

export function ShopPage() {
  const { t } = useLanguage()

  const [selectedBrand, setSelectedBrand] = useState<string>('all')
  const [selectedCategory, setSelectedCategory] = useState<string>('all')
  const [query, setQuery] = useState('')
  const [bag, setBag] = useState<BagItem[]>([])
  const [bagOpen, setBagOpen] = useState(false)

  const brands = useMemo(() => {
    const set = new Set(SHOP_PRODUCTS.map((p) => p.brand))
    return Array.from(set).sort((a, b) => a.localeCompare(b))
  }, [])

  const categories = useMemo(() => {
    const set = new Set(SHOP_PRODUCTS.flatMap((p) => p.categories))
    return Array.from(set).sort((a, b) => a.localeCompare(b))
  }, [])

  const filteredProducts = useMemo(() => {
    const q = query.trim().toLowerCase()
    return SHOP_PRODUCTS.filter((product) => {
      const matchesBrand = selectedBrand === 'all' || product.brand === selectedBrand
      const matchesCategory =
        selectedCategory === 'all' || product.categories.includes(selectedCategory)
      const matchesQuery =
        !q ||
        product.name.toLowerCase().includes(q) ||
        product.brand.toLowerCase().includes(q) ||
        product.category.toLowerCase().includes(q) ||
        product.shortDescription.toLowerCase().includes(q)

      return matchesBrand && matchesCategory && matchesQuery
    })
  }, [selectedBrand, selectedCategory, query])

  const bagCount = bag.reduce((sum, item) => sum + item.quantity, 0)
  const bagSubtotal = bag.reduce((sum, item) => sum + item.product.price * item.quantity, 0)

  function addToBag(product: ShopProduct) {
    setBag((prev) => {
      const existing = prev.find((item) => item.product.id === product.id)
      if (existing) {
        return prev.map((item) =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item,
        )
      }
      return [...prev, { product, quantity: 1 }]
    })
  }

  function updateQuantity(productId: number, delta: number) {
    setBag((prev) =>
      prev
        .map((item) =>
          item.product.id === productId
            ? { ...item, quantity: item.quantity + delta }
            : item,
        )
        .filter((item) => item.quantity > 0),
    )
  }

  function removeFromBag(productId: number) {
    setBag((prev) => prev.filter((item) => item.product.id !== productId))
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-4 sm:px-6 sm:py-10 lg:px-8">
      <div className="flex items-center justify-between gap-3">
        <SectionHeader
          title={t('Clinic Skincare Shop', 'Boutique de la Clinique')}
        />

        <Button
          type="button"
          variant="outline"
          size="icon"
          onClick={() => setBagOpen(true)}
          aria-label={t('Open shopping bag', 'Ouvrir le panier')}
          className="relative h-10 w-10 shrink-0 rounded-full"
        >
          <ShoppingBag className="h-4.5 w-4.5 text-primary" />
          {bagCount > 0 && (
            <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-primary px-1 text-[10px] font-semibold text-primary-foreground">
              {bagCount}
            </span>
          )}
        </Button>
      </div>

      {/* Search + Inline Dual Dropdowns */}
      <div className="mt-5 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <div className="relative w-full lg:w-80">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t('Search skincare products...', 'Rechercher un produit...')}
            className="h-9 rounded-md pl-10 pr-9 text-xs"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              aria-label={t('Clear search', 'Effacer')}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>

        <div className="grid grid-cols-2 gap-2.5 lg:w-[440px] lg:shrink-0">
          <Select value={selectedBrand} onValueChange={setSelectedBrand}>
            <SelectTrigger aria-label={t('Brand', 'Marque')} className="h-9 rounded-md text-xs">
              <SelectValue placeholder={t('All Brands', 'Toutes marques')} />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">{t('All Brands', 'Toutes marques')}</SelectItem>
              {brands.map((brand) => (
                <SelectItem key={brand} value={brand}>
                  {brand}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Select value={selectedCategory} onValueChange={setSelectedCategory}>
            <SelectTrigger aria-label={t('Category', 'Catégorie')} className="h-9 rounded-md text-xs">
              <SelectValue placeholder={t('All Categories', 'Toutes catégories')} />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">{t('All Categories', 'Toutes catégories')}</SelectItem>
              {categories.map((cat) => (
                <SelectItem key={cat} value={cat}>
                  {cat}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Result Count */}
      <div className="mt-4 flex items-center justify-between text-xs text-muted-foreground">
        <span>
          {t(
            `Showing ${filteredProducts.length} of ${SHOP_PRODUCTS.length} products`,
            `Affichage de ${filteredProducts.length} sur ${SHOP_PRODUCTS.length} produits`,
          )}
        </span>
        {(selectedBrand !== 'all' || selectedCategory !== 'all' || query) && (
          <button
            type="button"
            onClick={() => {
              setSelectedBrand('all')
              setSelectedCategory('all')
              setQuery('')
            }}
            className="font-medium text-primary hover:underline cursor-pointer"
          >
            {t('Reset filters', 'Réinitialiser')}
          </button>
        )}
      </div>

      {/* Products Grid */}
      {filteredProducts.length > 0 ? (
        <div className="mt-4 grid grid-cols-2 gap-3.5 sm:grid-cols-3 sm:gap-5 lg:grid-cols-4">
          {filteredProducts.map((product) => {
            const inBag = bag.find((item) => item.product.id === product.id)?.quantity ?? 0
            return (
              <Card
                key={product.id}
                className="group flex flex-col overflow-hidden transition-shadow hover:shadow-md"
              >
                <div className="relative aspect-square w-full overflow-hidden bg-secondary/40 p-3">
                  <img
                    src={product.image}
                    alt={product.name}
                    loading="lazy"
                    className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-105"
                  />
                  {product.onSale && (
                    <div className="absolute left-2.5 top-2.5 flex flex-wrap gap-1">
                      <Badge variant="default" className="text-[10px]">
                        {t('Sale', 'Promo')}
                      </Badge>
                    </div>
                  )}
                </div>

                <CardContent className="flex flex-1 flex-col justify-between gap-3 p-3.5 sm:p-4">
                  <div>
                    <p className="text-[10px] font-semibold uppercase tracking-wider text-primary">
                      {product.brand}
                    </p>
                    <h2 className="mt-0.5 line-clamp-2 font-serif text-base font-semibold leading-snug text-card-foreground sm:text-lg">
                      {product.name}
                    </h2>
                    <p className="mt-1 text-[11px] text-muted-foreground">{product.category}</p>
                  </div>

                  <div className="space-y-2.5 pt-1">
                    <div className="flex items-baseline gap-2">
                      <span className="text-sm font-bold text-foreground sm:text-base">
                        {product.price > 0 ? formatCad(product.price) : t('In-Clinic Price', 'Prix en clinique')}
                      </span>
                      {product.onSale && product.regularPrice > product.price && (
                        <span className="text-xs text-muted-foreground line-through">
                          {formatCad(product.regularPrice)}
                        </span>
                      )}
                    </div>

                    <Button
                      type="button"
                      size="sm"
                      onClick={() => addToBag(product)}
                      className="h-8 w-full px-2.5 text-[11px] sm:h-9 sm:px-3 sm:text-xs"
                    >
                      <ShoppingBag className="h-3.5 w-3.5 shrink-0" />
                      <span className="truncate">
                        {inBag > 0
                          ? t(`Added (${inBag})`, `Ajouté (${inBag})`)
                          : t('Add to Bag', 'Ajouter')}
                      </span>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>
      ) : (
        <Card className="mt-6">
          <CardContent className="py-12 text-center">
            <p className="font-serif text-xl font-semibold text-foreground">
              {t('No matching products found', 'Aucun produit trouvé')}
            </p>
            <p className="mt-1 text-sm text-muted-foreground">
              {t(
                'Try clearing your search or choosing another brand or category.',
                'Essayez de modifier votre recherche, marque ou catégorie.',
              )}
            </p>
          </CardContent>
        </Card>
      )}

      {/* Shopping Bag Dialog */}
      <Dialog open={bagOpen} onOpenChange={setBagOpen}>
        <DialogContent className="max-w-md overflow-x-hidden p-4 sm:p-6">
          <DialogHeader className="min-w-0 pr-6">
            <DialogTitle className="flex items-center gap-2 font-serif text-xl sm:text-2xl">
              <ShoppingBag className="h-5 w-5 shrink-0 text-primary" />
              {t('Your Skincare Bag', 'Votre Panier Soins')}
            </DialogTitle>
            <DialogDescription className="text-xs sm:text-sm">
              {t(
                'Reserve products for clinic pickup or complete your order on the official store.',
                'Réservez vos produits pour retrait en clinique ou commandez sur le site officiel.',
              )}
            </DialogDescription>
          </DialogHeader>

          {bag.length === 0 ? (
            <div className="py-8 text-center text-sm text-muted-foreground">
              {t('Your bag is currently empty.', 'Votre panier est actuellement vide.')}
            </div>
          ) : (
            <div className="min-w-0 space-y-4">
              <div className="max-h-72 space-y-2.5 overflow-y-auto overflow-x-hidden">
                {bag.map(({ product, quantity }) => (
                  <div
                    key={product.id}
                    className="flex min-w-0 items-center gap-2.5 rounded-xl border border-border p-2.5"
                  >
                    <img
                      src={product.image}
                      alt={product.name}
                      className="h-11 w-11 shrink-0 rounded-lg bg-secondary/40 object-contain p-1"
                    />
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-xs font-semibold text-foreground">
                        {product.name}
                      </p>
                      <p className="text-[11px] text-muted-foreground">
                        {formatCad(product.price)}
                      </p>
                    </div>
                    <div className="flex shrink-0 items-center gap-1">
                      <button
                        type="button"
                        onClick={() => updateQuantity(product.id, -1)}
                        aria-label="Decrease quantity"
                        className="flex h-7 w-7 items-center justify-center rounded-md border border-border hover:bg-secondary cursor-pointer"
                      >
                        <Minus className="h-3 w-3" />
                      </button>
                      <span className="w-5 text-center text-xs font-semibold">{quantity}</span>
                      <button
                        type="button"
                        onClick={() => updateQuantity(product.id, 1)}
                        aria-label="Increase quantity"
                        className="flex h-7 w-7 items-center justify-center rounded-md border border-border hover:bg-secondary cursor-pointer"
                      >
                        <Plus className="h-3 w-3" />
                      </button>
                      <button
                        type="button"
                        onClick={() => removeFromBag(product.id)}
                        aria-label="Remove item"
                        className="ml-0.5 flex h-7 w-7 items-center justify-center rounded-md text-muted-foreground hover:text-destructive cursor-pointer"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex items-center justify-between gap-2 border-t border-border pt-3 text-sm font-semibold">
                <span>{t('Estimated Subtotal', 'Sous-total estimé')}</span>
                <span className={cn('shrink-0 text-base text-primary')}>
                  {formatCad(bagSubtotal)}
                </span>
              </div>

              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                <Button asChild variant="outline" className="w-full" onClick={() => setBagOpen(false)}>
                  <Link to="/book">{t('Reserve at Clinic', 'Retrait Clinique')}</Link>
                </Button>
                <Button asChild className="w-full">
                  <a
                    href="https://shabnammedicalaesthetic.com/shop/"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {t('Official Store', 'Boutique Web')}
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  )
}
