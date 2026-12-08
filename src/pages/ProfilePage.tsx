import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  Calendar,
  CheckCircle2,
  Clock,
  Heart,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
  Sparkles,
  User,
} from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { CLINIC_INFO, SERVICES } from '@/data/clinicData'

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
  const [fullName, setFullName] = useState('Sarah Tremblay')
  const [email, setEmail] = useState('sarah.tremblay@example.com')
  const [phone, setPhone] = useState('(514) 555-0192')
  const [language, setLanguage] = useState<'English' | 'Français'>('English')
  const [skinGoal, setSkinGoal] = useState('Hydration, fine line prevention & glow')
  const [savedNotice, setSavedNotice] = useState(false)

  const [savedSlugs, setSavedSlugs] = useState<string[]>([
    'skin-booster',
    'botulinum-toxin',
    'hydrafacial',
  ])

  const savedTreatments = SERVICES.filter((s) => savedSlugs.includes(s.slug))

  function handleSaveProfile(e: React.FormEvent) {
    e.preventDefault()
    setSavedNotice(true)
    setTimeout(() => setSavedNotice(false), 3000)
  }

  function removeSaved(slug: string) {
    setSavedSlugs((prev) => prev.filter((item) => item !== slug))
  }

  return (
    <div className="mx-auto max-w-4xl px-4 py-4 sm:px-6 sm:py-10">
      {/* Profile Header Card */}
      <Card className="overflow-hidden">
        <CardContent className="flex flex-col gap-5 p-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-4">
            <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-accent text-accent-foreground border border-border">
              <User className="h-8 w-8" />
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-2 flex-wrap">
                <h1 className="font-serif text-2xl font-semibold text-card-foreground truncate">
                  {fullName || 'Client Profile'}
                </h1>
                <Badge variant="accent">Patient Member</Badge>
              </div>
              <p className="mt-0.5 text-sm text-muted-foreground truncate">{email}</p>
              <p className="mt-1 inline-flex items-center gap-1.5 text-xs text-muted-foreground">
                <MapPin className="h-3.5 w-3.5 text-primary" />
                Laval &amp; Greater Montreal Clinic
              </p>
            </div>
          </div>

          <Button asChild size="sm" className="w-full sm:w-auto shrink-0">
            <Link to="/book">
              <Calendar className="h-4 w-4" />
              New Appointment
            </Link>
          </Button>
        </CardContent>
      </Card>

      {/* Profile Tabs */}
      <Tabs defaultValue="appointments" className="mt-6">
        <TabsList className="w-full justify-start">
          <TabsTrigger value="appointments">Appointments</TabsTrigger>
          <TabsTrigger value="treatments">Treatments </TabsTrigger>
          <TabsTrigger value="details">Personal Info</TabsTrigger>
        </TabsList>

        {/* Appointments Tab */}
        <TabsContent value="appointments" className="space-y-4">
          {SIMULATED_APPOINTMENTS.map((appt) => (
            <Card key={appt.id}>
              <CardContent className="space-y-4 p-5">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-xs font-medium text-muted-foreground">
                      Ref: {appt.id}
                    </p>
                    <h2 className="mt-0.5 font-serif text-xl font-semibold text-card-foreground">
                      {appt.serviceName}
                    </h2>
                    <p className="text-xs text-muted-foreground">{appt.option}</p>
                  </div>
                  <Badge variant={appt.status === 'Upcoming' ? 'default' : 'secondary'}>
                    {appt.status}
                  </Badge>
                </div>

                <div className="grid grid-cols-1 gap-2 border-t border-border pt-3 text-xs text-muted-foreground sm:grid-cols-2">
                  <div className="flex items-center gap-2">
                    <Clock className="h-3.5 w-3.5 text-primary shrink-0" />
                    <span>
                      {appt.date} at {appt.time}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <ShieldCheck className="h-3.5 w-3.5 text-primary shrink-0" />
                    <span>{appt.specialist}</span>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2.5 pt-1">
                  <Button asChild variant="outline" size="sm">
                    <Link to={`/services/${appt.serviceSlug}`}>View Treatment</Link>
                  </Button>
                  <Button asChild size="sm">
                    <Link to={`/book?service=${appt.serviceSlug}`}>Book Again</Link>
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </TabsContent>

        {/* Saved Treatments Tab */}
        <TabsContent value="saved" className="space-y-4">
          {savedTreatments.length > 0 ? (
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {savedTreatments.map((svc) => (
                <Card key={svc.id} className="overflow-hidden">
                  <CardContent className="flex items-start gap-3.5 p-4">
                    <img
                      src={svc.image}
                      alt={svc.name}
                      className="h-16 w-16 rounded-xl object-cover shrink-0"
                    />
                    <div className="min-w-0 flex-1 space-y-1">
                      <div className="flex items-start justify-between gap-2">
                        <Link
                          to={`/services/${svc.slug}`}
                          className="font-serif text-lg font-semibold text-card-foreground hover:text-primary truncate"
                        >
                          {svc.shortName}
                        </Link>
                        <button
                          type="button"
                          onClick={() => removeSaved(svc.slug)}
                          aria-label={`Remove ${svc.name} from saved`}
                          className="text-primary hover:opacity-75 cursor-pointer"
                        >
                          <Heart className="h-4 w-4 fill-primary" />
                        </button>
                      </div>
                      <p className="text-xs text-muted-foreground">
                        {svc.category} • {svc.duration}
                      </p>
                      <div className="pt-1.5">
                        <Button asChild size="sm" variant="secondary" className="h-8 text-xs">
                          <Link to={`/book?service=${svc.slug}`}>Book Now</Link>
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : (
            <Card>
              <CardContent className="py-10 text-center space-y-3">
                <Sparkles className="mx-auto h-6 w-6 text-primary" />
                <p className="font-serif text-xl font-semibold text-card-foreground">
                  No Saved Treatments Yet
                </p>
                <p className="text-sm text-muted-foreground">
                  Explore our treatment menu to save procedures you are interested in.
                </p>
                <Button asChild variant="outline">
                  <Link to="/services">Browse Services</Link>
                </Button>
              </CardContent>
            </Card>
          )}
        </TabsContent>

        {/* Personal Details Tab */}
        <TabsContent value="details">
          <Card>
            <CardContent className="p-5 sm:p-6">
              <form onSubmit={handleSaveProfile} className="space-y-4">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div className="space-y-1.5">
                    <Label htmlFor="profile-name">Full Name</Label>
                    <Input
                      id="profile-name"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                    />
                  </div>
                  <div className="space-y-1.5">
                    <Label htmlFor="profile-phone">Phone Number</Label>
                    <div className="relative">
                      <Phone className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                      <Input
                        id="profile-phone"
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="pl-9"
                      />
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div className="space-y-1.5">
                    <Label htmlFor="profile-email">Email Address</Label>
                    <div className="relative">
                      <Mail className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                      <Input
                        id="profile-email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="pl-9"
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <Label>Preferred Language</Label>
                    <div className="grid grid-cols-2 gap-2">
                      {(['English', 'Français'] as const).map((lang) => (
                        <button
                          key={lang}
                          type="button"
                          onClick={() => setLanguage(lang)}
                          className={`rounded-lg border py-2.5 text-sm font-medium transition-colors cursor-pointer ${
                            language === lang
                              ? 'border-primary bg-accent text-accent-foreground'
                              : 'border-border bg-background text-foreground'
                          }`}
                        >
                          {lang}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <Label htmlFor="profile-goal">Primary Skin &amp; Aesthetic Goals</Label>
                  <Input
                    id="profile-goal"
                    value={skinGoal}
                    onChange={(e) => setSkinGoal(e.target.value)}
                  />
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                  <p className="text-xs text-muted-foreground">
                    Clinic: {CLINIC_INFO.address}
                  </p>
                  <Button type="submit">Save Preferences</Button>
                </div>

                {savedNotice && (
                  <div className="flex items-center gap-2 rounded-xl border border-success/40 bg-success/10 px-4 py-2.5 text-xs font-medium text-success">
                    <CheckCircle2 className="h-4 w-4 shrink-0" />
                    Profile preferences updated in preview.
                  </div>
                )}
              </form>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
