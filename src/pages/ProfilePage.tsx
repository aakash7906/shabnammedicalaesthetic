import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  Calendar,
  CheckCircle2,
  ChevronRight,
  Clock,
  Globe,
  Heart,
  Mail,
  MapPin,
  Pencil,
  ShieldCheck,
  Sparkles,
  User,
} from 'lucide-react'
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
import { Label } from '@/components/ui/label'
import { useLanguage } from '@/context/LanguageContext'
import { CLINIC_INFO, SERVICES } from '@/data/clinicData'
import { cn } from '@/lib/utils'

const SIMULATED_APPOINTMENTS = [
  {
    id: 'SHB-2048',
    serviceName: 'HydraFacial',
    serviceSlug: 'hydrafacial',
    option: 'Signature HydraFacial (45 min)',
    date: 'Saturday, Dec 14',
    time: '11:30 AM',
    specialist: 'Shabnam — Lead Aesthetic Nurse',
    status: 'Upcoming' as const,
  },
  {
    id: 'SHB-1892',
    serviceName: 'Skin Analyzing',
    serviceSlug: 'skin-analyzing',
    option: 'Full Diagnostic Skin Scan & Plan',
    date: 'Tuesday, Nov 19',
    time: '02:30 PM',
    specialist: 'Shabnam — Lead Aesthetic Nurse',
    status: 'Completed' as const,
  },
]

export function ProfilePage() {
  const { lang, setLang, t } = useLanguage()

  const [fullName, setFullName] = useState('Sarah Tremblay')
  const [email, setEmail] = useState('sarah.tremblay@example.com')
  const [phone, setPhone] = useState('(514) 555-0192')
  const [skinGoal, setSkinGoal] = useState('Hydration & Glow')
  const [savedNotice, setSavedNotice] = useState(false)

  const [savedSlugs, setSavedSlugs] = useState<string[]>([
    'skin-booster',
    'botulinum-toxin',
    'hydrafacial',
  ])

  const [editOpen, setEditOpen] = useState(false)
  const [appointmentsOpen, setAppointmentsOpen] = useState(false)
  const [savedOpen, setSavedOpen] = useState(false)

  const savedTreatments = SERVICES.filter((s) => savedSlugs.includes(s.slug))

  function handleSaveProfile(e: React.FormEvent) {
    e.preventDefault()
    setSavedNotice(true)
    setTimeout(() => {
      setSavedNotice(false)
      setEditOpen(false)
    }, 900)
  }

  function removeSaved(slug: string) {
    setSavedSlugs((prev) => prev.filter((item) => item !== slug))
  }

  const directoryLinks = [
    {
      label: t('Contact & Directions', 'Nous Joindre'),
      description: `${CLINIC_INFO.phones[0]} • ${CLINIC_INFO.hoursPrimary}`,
      to: '/contact',
      icon: Mail,
    },
  ]

  return (
    <div className="mx-auto max-w-xl px-4 py-5 sm:px-6 sm:py-10">
      {/* 1. Top Profile Summary Card */}
      <Card className="overflow-hidden shadow-sm">
        <CardContent className="p-0">
          <div className="flex items-center justify-between gap-4 p-5">
            <div className="flex items-center gap-4 min-w-0">
              <div className="flex h-15 w-15 shrink-0 items-center justify-center rounded-full border-2 border-primary/40 bg-accent text-accent-foreground">
                <User className="h-7 w-7" />
              </div>
              <div className="min-w-0">
                <h1 className="truncate font-serif text-2xl font-semibold text-card-foreground">
                  {fullName || t('Client Profile', 'Profil Client')}
                </h1>
                <p className="truncate text-sm text-muted-foreground">{email}</p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setEditOpen(true)}
              aria-label={t('Edit profile', 'Modifier le profil')}
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-border bg-secondary/60 text-foreground transition-colors hover:bg-secondary cursor-pointer"
            >
              <Pencil className="h-4 w-4 text-primary" />
            </button>
          </div>

          <div className="flex items-center justify-between gap-4 border-t border-border px-5 py-3 text-xs">
            <button
              type="button"
              onClick={() => setEditOpen(true)}
              className="inline-flex min-w-0 items-center gap-2 text-muted-foreground hover:text-foreground cursor-pointer"
            >
              <Sparkles className="h-4 w-4 shrink-0 text-primary" />
              <span className="truncate">{skinGoal || t('Add skin goal', 'Ajouter objectif')}</span>
            </button>
            <div className="inline-flex shrink-0 items-center gap-1.5 font-medium text-foreground">
              <MapPin className="h-4 w-4 text-primary" />
              <span>Laval, QC</span>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* 2. Middle Grouped Menu Card (Profile Actions + More Page Content) */}
      <Card className="mt-4 overflow-hidden shadow-sm">
        <div className="divide-y divide-border/70">
          {/* My Appointments */}
          <button
            type="button"
            onClick={() => setAppointmentsOpen(true)}
            className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left transition-colors hover:bg-secondary/40 cursor-pointer"
          >
            <div className="flex items-center gap-3.5 min-w-0">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-accent text-accent-foreground">
                <Calendar className="h-4.5 w-4.5" />
              </div>
              <div className="min-w-0">
                <p className="text-sm font-semibold text-card-foreground">
                  {t('My Appointments', 'Mes Rendez-vous')}
                </p>
                <p className="truncate text-xs text-muted-foreground">
                  {t(
                    `${SIMULATED_APPOINTMENTS.length} scheduled & past visits`,
                    `${SIMULATED_APPOINTMENTS.length} visites planifiées et passées`,
                  )}
                </p>
              </div>
            </div>
            <ChevronRight className="h-4 w-4 shrink-0 text-muted-foreground" />
          </button>

          {/* Saved Treatments */}
          <button
            type="button"
            onClick={() => setSavedOpen(true)}
            className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left transition-colors hover:bg-secondary/40 cursor-pointer"
          >
            <div className="flex items-center gap-3.5 min-w-0">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-accent text-accent-foreground">
                <Heart className="h-4.5 w-4.5" />
              </div>
              <div className="min-w-0">
                <p className="text-sm font-semibold text-card-foreground">
                  {t('Saved Treatments', 'Traitements Favoris')}
                </p>
                <p className="truncate text-xs text-muted-foreground">
                  {t(
                    `${savedTreatments.length} bookmarked clinic services`,
                    `${savedTreatments.length} soins enregistrés`,
                  )}
                </p>
              </div>
            </div>
            <ChevronRight className="h-4 w-4 shrink-0 text-muted-foreground" />
          </button>

          {/* Clinic Directory Links (from More Page) */}
          {directoryLinks.map((item) => {
            const Icon = item.icon
            return (
              <Link
                key={item.to}
                to={item.to}
                className="flex items-center justify-between gap-4 px-5 py-4 transition-colors hover:bg-secondary/40"
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-accent text-accent-foreground">
                    <Icon className="h-4.5 w-4.5" />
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

          {/* App Language Toggle Row */}
          <div className="flex items-center justify-between gap-4 px-5 py-4">
            <div className="flex items-center gap-3.5 min-w-0">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-accent text-accent-foreground">
                <Globe className="h-4.5 w-4.5" />
              </div>
              <div className="min-w-0">
                <p className="text-sm font-semibold text-card-foreground">
                  {t('App Language', 'Langue de l’application')}
                </p>
                <p className="text-xs text-muted-foreground">English / Français</p>
              </div>
            </div>
            <div className="inline-flex shrink-0 rounded-lg border border-border bg-secondary p-0.5 text-xs font-semibold">
              {(['en', 'fr'] as const).map((code) => (
                <button
                  key={code}
                  type="button"
                  onClick={() => setLang(code)}
                  className={cn(
                    'rounded-md px-2.5 py-1 uppercase transition-colors cursor-pointer',
                    lang === code
                      ? 'bg-primary text-primary-foreground'
                      : 'text-muted-foreground hover:text-foreground',
                  )}
                >
                  {code}
                </button>
              ))}
            </div>
          </div>
        </div>
      </Card>

      {/* Edit Personal Info Dialog */}
      <Dialog open={editOpen} onOpenChange={setEditOpen}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle className="font-serif text-2xl">
              {t('Personal Information', 'Informations Personnelles')}
            </DialogTitle>
            <DialogDescription>
              {t(
                'Update your contact details and primary skin goal.',
                'Mettez à jour vos coordonnées et votre objectif cutané.',
              )}
            </DialogDescription>
          </DialogHeader>

          <form onSubmit={handleSaveProfile} className="space-y-4">
            <div className="space-y-1.5">
              <Label htmlFor="prof-name">{t('Full Name', 'Nom complet')}</Label>
              <Input
                id="prof-name"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="prof-email">{t('Email', 'Courriel')}</Label>
              <Input
                id="prof-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="prof-phone">{t('Phone', 'Téléphone')}</Label>
              <Input
                id="prof-phone"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="prof-goal">{t('Primary Skin Goal', 'Objectif principal')}</Label>
              <Input
                id="prof-goal"
                value={skinGoal}
                onChange={(e) => setSkinGoal(e.target.value)}
              />
            </div>

            <div className="flex items-center justify-end gap-3 pt-2">
              {savedNotice && (
                <span className="inline-flex items-center gap-1.5 text-xs font-medium text-success">
                  <CheckCircle2 className="h-4 w-4" />
                  {t('Saved', 'Enregistré')}
                </span>
              )}
              <Button type="submit">{t('Save Profile', 'Enregistrer')}</Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>

      {/* Appointments Dialog */}
      <Dialog open={appointmentsOpen} onOpenChange={setAppointmentsOpen}>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle className="font-serif text-2xl">
              {t('My Appointments', 'Mes Rendez-vous')}
            </DialogTitle>
            <DialogDescription>
              {t('Your upcoming and past clinic visits.', 'Vos visites à venir et passées.')}
            </DialogDescription>
          </DialogHeader>

          <div className="max-h-[65vh] space-y-3 overflow-y-auto pr-1">
            {SIMULATED_APPOINTMENTS.map((appt) => (
              <Card key={appt.id}>
                <CardContent className="space-y-3 p-4">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="text-[11px] font-medium text-muted-foreground">
                        Ref: {appt.id}
                      </p>
                      <h3 className="font-serif text-lg font-semibold text-card-foreground">
                        {appt.serviceName}
                      </h3>
                      <p className="text-xs text-muted-foreground">{appt.option}</p>
                    </div>
                    <Badge variant={appt.status === 'Upcoming' ? 'default' : 'secondary'}>
                      {appt.status}
                    </Badge>
                  </div>

                  <div className="space-y-1 border-t border-border pt-2.5 text-xs text-muted-foreground">
                    <div className="flex items-center gap-2">
                      <Clock className="h-3.5 w-3.5 text-primary shrink-0" />
                      <span>
                        {appt.date} • {appt.time}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <ShieldCheck className="h-3.5 w-3.5 text-primary shrink-0" />
                      <span>{appt.specialist}</span>
                    </div>
                  </div>

                  <div className="flex gap-2">
                    <Button asChild variant="outline" size="sm" onClick={() => setAppointmentsOpen(false)}>
                      <Link to={`/services/${appt.serviceSlug}`}>
                        {t('View Treatment', 'Voir le Soin')}
                      </Link>
                    </Button>
                    <Button asChild size="sm" onClick={() => setAppointmentsOpen(false)}>
                      <Link to={`/book?service=${appt.serviceSlug}`}>
                        {t('Book Again', 'Réserver')}
                      </Link>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </DialogContent>
      </Dialog>

      {/* Saved Treatments Dialog */}
      <Dialog open={savedOpen} onOpenChange={setSavedOpen}>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle className="font-serif text-2xl">
              {t('Saved Treatments', 'Traitements Favoris')}
            </DialogTitle>
            <DialogDescription>
              {t('Your bookmarked treatments for quick booking.', 'Vos soins favoris.')}
            </DialogDescription>
          </DialogHeader>

          <div className="max-h-[65vh] space-y-3 overflow-y-auto pr-1">
            {savedTreatments.length > 0 ? (
              savedTreatments.map((svc) => (
                <Card key={svc.id}>
                  <CardContent className="flex items-center gap-3.5 p-3.5">
                    <img
                      src={svc.image}
                      alt={svc.name}
                      className="h-14 w-14 shrink-0 rounded-xl object-cover"
                    />
                    <div className="min-w-0 flex-1">
                      <Link
                        to={`/services/${svc.slug}`}
                        onClick={() => setSavedOpen(false)}
                        className="block truncate font-serif text-lg font-semibold text-card-foreground hover:text-primary"
                      >
                        {svc.shortName}
                      </Link>
                      <p className="text-xs text-muted-foreground">{svc.duration}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <Button asChild size="sm" onClick={() => setSavedOpen(false)}>
                        <Link to={`/book?service=${svc.slug}`}>{t('Book', 'Réserver')}</Link>
                      </Button>
                      <button
                        type="button"
                        onClick={() => removeSaved(svc.slug)}
                        aria-label={`Remove ${svc.shortName}`}
                        className="text-primary hover:text-destructive cursor-pointer"
                      >
                        <Heart className="h-4 w-4 fill-primary" />
                      </button>
                    </div>
                  </CardContent>
                </Card>
              ))
            ) : (
              <p className="py-6 text-center text-sm text-muted-foreground">
                {t('No saved treatments yet.', 'Aucun traitement enregistré.')}
              </p>
            )}
          </div>
        </DialogContent>
      </Dialog>
    </div>
  )
}
