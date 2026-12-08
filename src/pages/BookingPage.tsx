import { useMemo, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  Check,
  CheckCircle2,
  Clock,
  MapPin,
  Sparkles,
  User,
} from 'lucide-react'
import { SectionHeader } from '@/components/common/SectionHeader'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Textarea } from '@/components/ui/textarea'
import { useLanguage } from '@/context/LanguageContext'
import {
  CLINIC_INFO,
  PRACTITIONERS,
  SERVICES,
  TIME_SLOTS,
} from '@/data/clinicData'
import { SKIN_CONCERNS } from '@/data/concerns'
import { cn } from '@/lib/utils'
import type { BookingState, ServiceCategory } from '@/types/clinic'

const CATEGORIES: ('All' | ServiceCategory)[] = [
  'All',
  'Injectables',
  'Skin Rejuvenation',
  'Laser & Hair',
  'Diagnostics',
]

const QUICK_SAVED_SLUGS = ['skin-booster', 'botulinum-toxin', 'hydrafacial']

function getUpcomingClinicDates(): { value: string; label: string; dayName: string }[] {
  const dates: { value: string; label: string; dayName: string }[] = []
  const cursor = new Date()
  cursor.setDate(cursor.getDate() + 1)

  while (dates.length < 8) {
    const day = cursor.getDay()
    if (day >= 2 && day <= 6) {
      const value = cursor.toISOString().split('T')[0]
      const dayName = cursor.toLocaleDateString('en-CA', { weekday: 'short' })
      const label = cursor.toLocaleDateString('en-CA', {
        month: 'short',
        day: 'numeric',
      })
      dates.push({ value, label, dayName })
    }
    cursor.setDate(cursor.getDate() + 1)
  }
  return dates
}

export function BookingPage() {
  const [searchParams] = useSearchParams()
  const { lang, t } = useLanguage()

  const STEPS = [
    { id: 1, title: t('Choose Treatment', 'Choisir le Traitement') },
    { id: 2, title: t('Date, Time & Specialist', 'Date, Heure & Spécialiste') },
    { id: 3, title: t('Your Contact Details', 'Vos Coordonnées') },
    { id: 4, title: t('Review & Confirm', 'Vérifier et Confirmer') },
  ]

  const initialServiceSlug = searchParams.get('service') || ''
  const matchedInitialService =
    SERVICES.find((s) => s.slug === initialServiceSlug) ?? null
  const initialOptionId = matchedInitialService
    ? searchParams.get('option') || matchedInitialService.options[0]?.id || ''
    : ''

  const availableDates = useMemo(() => getUpcomingClinicDates(), [])

  const [step, setStep] = useState(1)
  const [categoryFilter, setCategoryFilter] = useState<string>('All')
  const [concernFilter, setConcernFilter] = useState<string>('all')
  const [acceptedPolicy, setAcceptedPolicy] = useState(true)
  const [confirmationRef, setConfirmationRef] = useState<string | null>(null)

  const [booking, setBooking] = useState<BookingState>({
    serviceSlug: matchedInitialService?.slug ?? '',
    optionId: initialOptionId,
    consultationType: 'consultation',
    date: availableDates[0]?.value ?? '',
    timeSlot: TIME_SLOTS[1],
    practitioner: PRACTITIONERS[0].id,
    fullName: '',
    phone: '',
    email: '',
    preferredLanguage: lang === 'fr' ? 'Français' : 'English',
    isNewClient: true,
    notes: '',
  })

  const selectedService =
    SERVICES.find((s) => s.slug === booking.serviceSlug) ?? null
  const selectedOption = selectedService
    ? (selectedService.options.find((o) => o.id === booking.optionId) ??
      selectedService.options[0])
    : undefined
  const selectedPractitioner =
    PRACTITIONERS.find((p) => p.id === booking.practitioner) ?? PRACTITIONERS[0]
  const selectedDateObj = availableDates.find((d) => d.value === booking.date)

  const activeConcernObj =
    concernFilter === 'all' || concernFilter === 'saved'
      ? undefined
      : SKIN_CONCERNS.find((c) => c.id === concernFilter)

  const filteredServices = useMemo(() => {
    return SERVICES.filter((svc) => {
      const matchesCategory = categoryFilter === 'All' || svc.category === categoryFilter
      const matchesConcern =
        concernFilter === 'saved'
          ? QUICK_SAVED_SLUGS.includes(svc.slug)
          : !activeConcernObj || activeConcernObj.serviceSlugs.includes(svc.slug)
      return matchesCategory && matchesConcern
    })
  }, [categoryFilter, concernFilter, activeConcernObj])

  function selectService(slug: string) {
    const svc = SERVICES.find((s) => s.slug === slug) ?? SERVICES[0]
    setBooking((prev) => ({
      ...prev,
      serviceSlug: svc.slug,
      optionId: svc.options[0]?.id ?? '',
    }))
  }

  function handleNext() {
    setStep((prev) => Math.min(4, prev + 1))
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  function handleBack() {
    setStep((prev) => Math.max(1, prev - 1))
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  function handleConfirmBooking() {
    const randomCode = Math.floor(1000 + Math.random() * 9000)
    setConfirmationRef(`SHB-${randomCode}`)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  if (confirmationRef) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-10 sm:px-6 sm:py-16">
        <Card className="border-success/40 shadow-md">
          <CardContent className="space-y-6 p-6 sm:p-8">
            <div className="flex flex-col items-center text-center space-y-3">
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-success text-success-foreground">
                <CheckCircle2 className="h-7 w-7" />
              </div>
              <Badge variant="accent">
                {t('Request Reference', 'Référence')}: {confirmationRef}
              </Badge>
              <h1 className="font-serif text-3xl font-semibold text-card-foreground">
                {t('Appointment Request Received', 'Demande de Rendez-vous Reçue')}
              </h1>
              <p className="max-w-md text-sm leading-relaxed text-muted-foreground">
                {t('Thank you', 'Merci')},{' '}
                <span className="font-medium text-foreground">
                  {booking.fullName.trim() || t('Guest Client', 'Client(e)')}
                </span>
                .{' '}
                {t(
                  'Your simulated appointment request has been prepared. No live booking or charge has been processed.',
                  'Votre demande simulée a été préparée. Aucune réservation réelle ni facturation n’a été effectuée.',
                )}
              </p>
            </div>

            <div className="rounded-xl border border-border bg-secondary/40 p-5 space-y-3 text-sm">
              <div className="flex justify-between gap-4">
                <span className="text-muted-foreground">{t('Treatment', 'Traitement')}</span>
                <span className="font-semibold text-right text-foreground">
                  {selectedService?.name}
                </span>
              </div>
              {selectedOption && (
                <div className="flex justify-between gap-4">
                  <span className="text-muted-foreground">{t('Focus Area', 'Zone ciblée')}</span>
                  <span className="font-medium text-right text-foreground">
                    {selectedOption.label} ({selectedOption.duration})
                  </span>
                </div>
              )}
              <div className="flex justify-between gap-4">
                <span className="text-muted-foreground">{t('Date & Time', 'Date et Heure')}</span>
                <span className="font-medium text-right text-foreground">
                  {selectedDateObj?.dayName}, {selectedDateObj?.label} • {booking.timeSlot}
                </span>
              </div>
              <div className="flex justify-between gap-4">
                <span className="text-muted-foreground">{t('Specialist', 'Spécialiste')}</span>
                <span className="font-medium text-right text-foreground">
                  {selectedPractitioner.name.split('—')[0].trim()}
                </span>
              </div>
              <div className="flex justify-between gap-4 border-t border-border pt-3">
                <span className="text-muted-foreground">{t('Location', 'Clinique')}</span>
                <span className="font-medium text-right text-foreground">
                  {CLINIC_INFO.address}
                </span>
              </div>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row">
              <Button asChild className="flex-1">
                <Link to="/">{t('Return Home', 'Retour à l’accueil')}</Link>
              </Button>
              <Button
                variant="outline"
                className="flex-1"
                onClick={() => {
                  setConfirmationRef(null)
                  setStep(1)
                  setAcceptedPolicy(false)
                }}
              >
                {t('Book Another Treatment', 'Nouvelle Demande')}
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    )
  }

  const currentStepTitle = STEPS[step - 1]?.title ?? ''
  const progressPercent = (step / STEPS.length) * 100

  return (
    <div className="mx-auto max-w-5xl px-4 py-4 pb-36 sm:px-6 sm:py-10 md:pb-12 lg:px-8">
      <SectionHeader
        title={t('Book Your Consultation', 'Réservez Votre Consultation')}
        subtitle={t(
          'Select your treatment, preferred date, and contact details in four simple steps.',
          'Sélectionnez votre traitement, votre date et vos coordonnées en quatre étapes simples.',
        )}
      />

      {/* Sleek Linear Progress Bar (No Truncated Boxes) */}
      <div className="mt-6 space-y-2.5 rounded-2xl border border-border bg-card p-4 shadow-2xs">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <Badge variant="accent">
              {t(`Step ${step} of ${STEPS.length}`, `Étape ${step} sur ${STEPS.length}`)}
            </Badge>
            <span className="text-sm font-semibold text-foreground">{currentStepTitle}</span>
          </div>
          <span className="text-xs font-medium text-muted-foreground">
            {Math.round(progressPercent)}%
          </span>
        </div>
        <div className="h-2 w-full overflow-hidden rounded-full bg-secondary">
          <div
            className="h-full rounded-full bg-primary transition-all duration-300"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
      </div>

      {/* Main Two-Column Step Area */}
      <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-12">
        <div className="lg:col-span-8">
          {/* STEP 1: Select Treatment & Area */}
          {step === 1 && (
            <Card>
              <CardContent className="space-y-6 p-5 sm:p-6">
                {/* Topic / Concern & Category Dropdowns */}
                <div className="space-y-3">
                  <Label className="text-sm font-semibold">
                    {t('Filter Treatments', 'Filtrer les Traitements')}
                  </Label>
                  <div className="grid grid-cols-2 gap-2.5">
                    <Select value={concernFilter} onValueChange={setConcernFilter}>
                      <SelectTrigger aria-label={t('Skin Concern', 'Objectif')} className="h-9 rounded-md text-xs">
                        <SelectValue placeholder={t('All Concerns', 'Tous objectifs')} />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">
                          {t('All Concerns & Topics', 'Tous objectifs & sujets')}
                        </SelectItem>
                        <SelectItem value="saved">
                          {t('Quick Pick: Saved Treatments', 'Sélection Rapide : Favoris')}
                        </SelectItem>
                        {SKIN_CONCERNS.map((concern) => (
                          <SelectItem key={concern.id} value={concern.id}>
                            {lang === 'fr' ? concern.labelFr : concern.labelEn}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>

                    <Select value={categoryFilter} onValueChange={setCategoryFilter}>
                      <SelectTrigger aria-label={t('Category', 'Catégorie')} className="h-9 rounded-md text-xs">
                        <SelectValue placeholder={t('All Categories', 'Toutes catégories')} />
                      </SelectTrigger>
                      <SelectContent>
                        {CATEGORIES.map((cat) => (
                          <SelectItem key={cat} value={cat}>
                            {cat === 'All' ? t('All Categories', 'Toutes catégories') : cat}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                {/* Service List */}
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {filteredServices.map((svc) => {
                    const isSelected = svc.slug === booking.serviceSlug
                    return (
                      <button
                        key={svc.id}
                        type="button"
                        onClick={() => selectService(svc.slug)}
                        className={cn(
                          'flex items-start gap-3 rounded-xl border p-3.5 text-left transition-all cursor-pointer',
                          isSelected
                            ? 'border-primary bg-accent/50 ring-1 ring-primary'
                            : 'border-border bg-background hover:border-primary/40',
                        )}
                      >
                        <img
                          src={svc.image}
                          alt={svc.name}
                          className="h-14 w-14 rounded-lg object-cover shrink-0"
                        />
                        <div className="min-w-0 flex-1">
                          <p className="text-sm font-semibold text-foreground truncate">
                            {svc.shortName}
                          </p>
                          <p className="text-xs text-muted-foreground">{svc.duration}</p>
                          <p className="mt-1 text-xs text-muted-foreground line-clamp-1">
                            {svc.category}
                          </p>
                        </div>
                      </button>
                    )
                  })}
                </div>

                {/* Specific Option / Focus Area */}
                {selectedService && selectedService.options.length > 0 && (
                  <div className="space-y-3 border-t border-border pt-5">
                    <Label className="text-sm font-semibold">
                      {t('Specific Area / Option for', 'Zone ciblée pour')} {selectedService.shortName}
                    </Label>
                    <div className="grid grid-cols-1 gap-2.5">
                      {selectedService.options.map((opt) => {
                        const isSelected = opt.id === booking.optionId
                        return (
                          <button
                            key={opt.id}
                            type="button"
                            onClick={() => setBooking((p) => ({ ...p, optionId: opt.id }))}
                            className={cn(
                              'flex items-center justify-between rounded-xl border px-4 py-3 text-left transition-colors cursor-pointer',
                              isSelected
                                ? 'border-primary bg-accent/50'
                                : 'border-border bg-background hover:bg-secondary/50',
                            )}
                          >
                            <div>
                              <p className="text-sm font-medium text-foreground">{opt.label}</p>
                              <p className="text-xs text-muted-foreground">{opt.description}</p>
                            </div>
                            <Badge variant={isSelected ? 'default' : 'secondary'} className="shrink-0 ml-2">
                              {opt.duration}
                            </Badge>
                          </button>
                        )
                      })}
                    </div>
                  </div>
                )}

                {/* Consultation vs Direct */}
                <div className="space-y-2.5 border-t border-border pt-5">
                  <Label className="text-sm font-semibold">{t('Visit Type', 'Type de Visite')}</Label>
                  <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                    <button
                      type="button"
                      onClick={() =>
                        setBooking((p) => ({ ...p, consultationType: 'consultation' }))
                      }
                      className={cn(
                        'rounded-xl border p-3.5 text-left transition-colors cursor-pointer',
                        booking.consultationType === 'consultation'
                          ? 'border-primary bg-accent/50'
                          : 'border-border bg-background hover:bg-secondary/40',
                      )}
                    >
                      <p className="text-sm font-semibold text-foreground">
                        {t('In-Clinic Consultation', 'Consultation en Clinique')}
                      </p>
                      <p className="mt-0.5 text-xs text-muted-foreground">
                        {t(
                          'Assess your goals and build a personalized plan first.',
                          'Évaluez vos objectifs et créez un plan personnalisé.',
                        )}
                      </p>
                    </button>
                    <button
                      type="button"
                      onClick={() => setBooking((p) => ({ ...p, consultationType: 'direct' }))}
                      className={cn(
                        'rounded-xl border p-3.5 text-left transition-colors cursor-pointer',
                        booking.consultationType === 'direct'
                          ? 'border-primary bg-accent/50'
                          : 'border-border bg-background hover:bg-secondary/40',
                      )}
                    >
                      <p className="text-sm font-semibold text-foreground">
                        {t('Consultation + Same-Day Treatment', 'Consultation + Soin le Jour Même')}
                      </p>
                      <p className="mt-0.5 text-xs text-muted-foreground">
                        {t(
                          'Proceed with treatment if clinically suitable.',
                          'Réalisez le soin le jour même si indiqué.',
                        )}
                      </p>
                    </button>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}

          {/* STEP 2: Date, Time & Specialist */}
          {step === 2 && (
            <Card>
              <CardContent className="space-y-6 p-5 sm:p-6">
                <div>
                  <h2 className="font-serif text-2xl font-semibold text-card-foreground">
                    {t('Select Date, Time & Specialist', 'Choisir Date, Heure et Spécialiste')}
                  </h2>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {t('Clinic hours', 'Heures d’ouverture')}: {CLINIC_INFO.hoursPrimary}
                  </p>
                </div>

                {/* Date Picker */}
                <div className="space-y-2.5">
                  <Label>{t('Preferred Date', 'Date Souhaitée')}</Label>
                  <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                    {availableDates.map((d) => {
                      const isSelected = booking.date === d.value
                      return (
                        <button
                          key={d.value}
                          type="button"
                          onClick={() => setBooking((p) => ({ ...p, date: d.value }))}
                          className={cn(
                            'rounded-xl border p-3 text-center transition-colors cursor-pointer',
                            isSelected
                              ? 'border-primary bg-primary text-primary-foreground'
                              : 'border-border bg-background text-foreground hover:bg-secondary',
                          )}
                        >
                          <p className="text-xs opacity-80">{d.dayName}</p>
                          <p className="text-sm font-semibold">{d.label}</p>
                        </button>
                      )
                    })}
                  </div>
                </div>

                {/* Time Slots */}
                <div className="space-y-2.5">
                  <Label>{t('Available Time Slots', 'Plages Horaires Disponibles')}</Label>
                  <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                    {TIME_SLOTS.map((slot) => {
                      const isSelected = booking.timeSlot === slot
                      return (
                        <button
                          key={slot}
                          type="button"
                          onClick={() => setBooking((p) => ({ ...p, timeSlot: slot }))}
                          className={cn(
                            'rounded-xl border px-3 py-2.5 text-sm font-medium transition-colors cursor-pointer',
                            isSelected
                              ? 'border-primary bg-accent text-accent-foreground ring-1 ring-primary'
                              : 'border-border bg-background text-foreground hover:bg-secondary',
                          )}
                        >
                          {slot}
                        </button>
                      )
                    })}
                  </div>
                </div>

                {/* Practitioner */}
                <div className="space-y-2.5">
                  <Label>{t('Specialist Preference', 'Préférence de Spécialiste')}</Label>
                  <div className="grid grid-cols-1 gap-2.5">
                    {PRACTITIONERS.map((prac) => {
                      const isSelected = booking.practitioner === prac.id
                      return (
                        <button
                          key={prac.id}
                          type="button"
                          onClick={() => setBooking((p) => ({ ...p, practitioner: prac.id }))}
                          className={cn(
                            'flex items-start gap-3 rounded-xl border p-4 text-left transition-colors cursor-pointer',
                            isSelected
                              ? 'border-primary bg-accent/50 ring-1 ring-primary'
                              : 'border-border bg-background hover:bg-secondary/40',
                          )}
                        >
                          <User className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                          <div>
                            <p className="text-sm font-semibold text-foreground">{prac.name}</p>
                            <p className="text-xs text-muted-foreground">{prac.specialty}</p>
                          </div>
                        </button>
                      )
                    })}
                  </div>
                </div>
              </CardContent>
            </Card>
          )}

          {/* STEP 3: Patient Details */}
          {step === 3 && (
            <Card>
              <CardContent className="space-y-5 p-5 sm:p-6">
                <div>
                  <h2 className="font-serif text-2xl font-semibold text-card-foreground">
                    {t('Your Contact Details', 'Vos Coordonnées')}
                  </h2>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {t(
                      'We will use these details to confirm your appointment time.',
                      'Nous utiliserons ces informations pour confirmer votre rendez-vous.',
                    )}
                  </p>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div className="space-y-1.5 sm:col-span-2">
                    <Label htmlFor="fullName">{t('Full Name', 'Nom Complet')}</Label>
                    <Input
                      id="fullName"
                      value={booking.fullName}
                      onChange={(e) => setBooking((p) => ({ ...p, fullName: e.target.value }))}
                      placeholder="e.g., Sarah Tremblay"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <Label htmlFor="phone">{t('Phone Number', 'Téléphone')}</Label>
                    <Input
                      id="phone"
                      type="tel"
                      value={booking.phone}
                      onChange={(e) => setBooking((p) => ({ ...p, phone: e.target.value }))}
                      placeholder="(514) 555-0192"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <Label htmlFor="email">{t('Email Address', 'Courriel')}</Label>
                    <Input
                      id="email"
                      type="email"
                      value={booking.email}
                      onChange={(e) => setBooking((p) => ({ ...p, email: e.target.value }))}
                      placeholder="sarah@example.com"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div className="space-y-2">
                    <Label>{t('Preferred Language', 'Langue Préférée')}</Label>
                    <div className="grid grid-cols-2 gap-2">
                      {(['English', 'Français'] as const).map((l) => (
                        <button
                          key={l}
                          type="button"
                          onClick={() => setBooking((p) => ({ ...p, preferredLanguage: l }))}
                          className={cn(
                            'rounded-lg border py-2.5 text-sm font-medium transition-colors cursor-pointer',
                            booking.preferredLanguage === l
                              ? 'border-primary bg-accent text-accent-foreground'
                              : 'border-border bg-background text-foreground',
                          )}
                        >
                          {l}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label>{t('First Visit to Our Clinic?', 'Première Visite ?')}</Label>
                    <div className="grid grid-cols-2 gap-2">
                      {[
                        { label: t('New Client', 'Nouveau'), value: true },
                        { label: t('Returning', 'Existant'), value: false },
                      ].map((opt) => (
                        <button
                          key={opt.label}
                          type="button"
                          onClick={() => setBooking((p) => ({ ...p, isNewClient: opt.value }))}
                          className={cn(
                            'rounded-lg border py-2.5 text-sm font-medium transition-colors cursor-pointer',
                            booking.isNewClient === opt.value
                              ? 'border-primary bg-accent text-accent-foreground'
                              : 'border-border bg-background text-foreground',
                          )}
                        >
                          {opt.label}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <Label htmlFor="notes">{t('Skin Goals or Questions (Optional)', 'Objectifs ou Questions (Optionnel)')}</Label>
                  <Textarea
                    id="notes"
                    value={booking.notes}
                    onChange={(e) => setBooking((p) => ({ ...p, notes: e.target.value }))}
                    placeholder={t(
                      'Share any specific skin concerns, upcoming event dates, or questions...',
                      'Partagez vos objectifs cutanés ou questions...',
                    )}
                  />
                </div>
              </CardContent>
            </Card>
          )}

          {/* STEP 4: Review & Confirm */}
          {step === 4 && (
            <Card>
              <CardContent className="space-y-6 p-5 sm:p-6">
                <div>
                  <h2 className="font-serif text-2xl font-semibold text-card-foreground">
                    {t('Review Your Appointment Request', 'Vérifiez Votre Demande')}
                  </h2>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {t(
                      'Please verify your treatment, schedule, and contact details below.',
                      'Veuillez vérifier votre traitement, votre horaire et vos coordonnées.',
                    )}
                  </p>
                </div>

                <div className="space-y-4 rounded-xl border border-border bg-secondary/40 p-5 text-sm">
                  <div className="flex justify-between gap-4">
                    <span className="text-muted-foreground">{t('Treatment', 'Traitement')}</span>
                    <span className="font-semibold text-foreground text-right">
                      {selectedService?.name}
                    </span>
                  </div>
                  {selectedOption && (
                    <div className="flex justify-between gap-4">
                      <span className="text-muted-foreground">{t('Focus Area', 'Zone ciblée')}</span>
                      <span className="font-medium text-foreground text-right">
                        {selectedOption.label} ({selectedOption.duration})
                      </span>
                    </div>
                  )}
                  <div className="flex justify-between gap-4">
                    <span className="text-muted-foreground">{t('Date & Time', 'Date & Heure')}</span>
                    <span className="font-medium text-foreground text-right">
                      {selectedDateObj?.dayName}, {selectedDateObj?.label} • {booking.timeSlot}
                    </span>
                  </div>
                  <div className="flex justify-between gap-4">
                    <span className="text-muted-foreground">{t('Specialist', 'Spécialiste')}</span>
                    <span className="font-medium text-foreground text-right">
                      {selectedPractitioner.name.split('—')[0].trim()}
                    </span>
                  </div>
                  <div className="border-t border-border pt-3 space-y-2">
                    <div className="flex justify-between gap-4">
                      <span className="text-muted-foreground">{t('Patient', 'Patient(e)')}</span>
                      <span className="font-medium text-foreground text-right">
                        {booking.fullName.trim() || t('Guest Client', 'Client(e)')}
                      </span>
                    </div>
                    {(booking.phone || booking.email) && (
                      <div className="flex justify-between gap-4">
                        <span className="text-muted-foreground">{t('Contact', 'Contact')}</span>
                        <span className="font-medium text-foreground text-right">
                          {[booking.phone, booking.email].filter(Boolean).join(' • ')}
                        </span>
                      </div>
                    )}
                  </div>
                </div>

                <label className="flex items-start gap-3 rounded-xl border border-border bg-card p-4 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={acceptedPolicy}
                    onChange={(e) => setAcceptedPolicy(e.target.checked)}
                    className="mt-1 h-4 w-4 accent-primary"
                  />
                  <span className="text-xs leading-relaxed text-muted-foreground">
                    {t(
                      'I understand this is an interactive frontend prototype and submitting confirms a simulated appointment request preview without sending data to a backend.',
                      'Je comprends qu’il s’agit d’un prototype interactif et que la soumission affiche un aperçu simulé sans envoi vers un serveur.',
                    )}
                  </span>
                </label>
              </CardContent>
            </Card>
          )}

          {/* Desktop Navigation Buttons */}
          <div className="mt-6 hidden md:flex items-center justify-between gap-3">
            {step > 1 ? (
              <Button type="button" variant="outline" onClick={handleBack}>
                <ArrowLeft className="h-4 w-4" />
                {t('Back', 'Retour')}
              </Button>
            ) : (
              <div />
            )}

            {step < 4 ? (
              <Button
                type="button"
                onClick={handleNext}
                disabled={step === 1 && !selectedService}
              >
                {t('Continue', 'Continuer')}
                <ArrowRight className="h-4 w-4" />
              </Button>
            ) : (
              <Button type="button" size="lg" onClick={handleConfirmBooking}>
                <Check className="h-4 w-4" />
                {t('Confirm Request', 'Confirmer')}
              </Button>
            )}
          </div>
        </div>

        {/* Live Summary Sidebar (Desktop) */}
        <aside className="hidden lg:block lg:col-span-4">
          <Card className="sticky top-24">
            <CardContent className="space-y-4 p-5">
              <div className="flex items-center gap-2 text-primary">
                <Sparkles className="h-4 w-4" />
                <span className="text-xs font-semibold uppercase tracking-wider">
                  {t('Appointment Summary', 'Résumé du Rendez-vous')}
                </span>
              </div>

              {selectedService ? (
                <div className="flex items-center gap-3">
                  <img
                    src={selectedService.image}
                    alt={selectedService.name}
                    className="h-14 w-14 rounded-xl object-cover shrink-0"
                  />
                  <div className="min-w-0">
                    <p className="font-serif text-lg font-semibold text-card-foreground truncate">
                      {selectedService.name}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {selectedOption?.label ?? selectedService.category}
                    </p>
                  </div>
                </div>
              ) : (
                <div className="rounded-xl border border-dashed border-border bg-secondary/40 p-3.5 text-xs text-muted-foreground">
                  {t(
                    'Select a treatment on the left to see your appointment summary.',
                    'Sélectionnez un traitement à gauche pour voir le résumé.',
                  )}
                </div>
              )}

              <div className="space-y-2.5 border-t border-border pt-4 text-xs text-muted-foreground">
                {selectedService && (
                  <div className="flex items-center gap-2">
                    <Clock className="h-3.5 w-3.5 text-primary shrink-0" />
                    <span>{selectedOption?.duration || selectedService.duration}</span>
                  </div>
                )}
                {selectedDateObj && (
                  <div className="flex items-center gap-2">
                    <Calendar className="h-3.5 w-3.5 text-primary shrink-0" />
                    <span>
                      {selectedDateObj.dayName}, {selectedDateObj.label} • {booking.timeSlot}
                    </span>
                  </div>
                )}
                <div className="flex items-start gap-2">
                  <MapPin className="mt-0.5 h-3.5 w-3.5 text-primary shrink-0" />
                  <span>{CLINIC_INFO.address}</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </aside>
      </div>

      {/* Mobile Sticky Action Bar Above Floating MobileBottomBar */}
      <div className="fixed bottom-[74px] left-4 right-4 z-30 rounded-2xl border border-border bg-card/95 px-4 py-2.5 shadow-md backdrop-blur-md md:hidden">
        <div className="mx-auto flex max-w-md items-center justify-between gap-3">
          {step > 1 ? (
            <Button type="button" variant="outline" size="sm" onClick={handleBack}>
              <ArrowLeft className="h-4 w-4" />
              {t('Back', 'Retour')}
            </Button>
          ) : (
            <div className="min-w-0">
              <p className="truncate text-xs font-semibold text-foreground">
                {selectedService
                  ? selectedService.shortName
                  : t('Select a treatment', 'Choisir un traitement')}
              </p>
              <p className="truncate text-[11px] text-muted-foreground">
                {selectedService
                  ? selectedOption?.duration || selectedService.duration
                  : t('Tap any service above', 'Touchez un service ci-dessus')}
              </p>
            </div>
          )}

          {step < 4 ? (
            <Button
              type="button"
              size="sm"
              onClick={handleNext}
              disabled={step === 1 && !selectedService}
              className="shrink-0"
            >
              {t('Continue', 'Continuer')}
              <ArrowRight className="h-4 w-4" />
            </Button>
          ) : (
            <Button type="button" size="sm" onClick={handleConfirmBooking} className="shrink-0">
              <Check className="h-4 w-4" />
              {t('Confirm Request', 'Confirmer')}
            </Button>
          )}
        </div>
      </div>
    </div>
  )
}
