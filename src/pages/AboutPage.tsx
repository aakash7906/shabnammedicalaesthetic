import { Link } from 'react-router-dom'
import { Award, Calendar, Cpu, HeartHandshake, ShieldCheck, Sparkles } from 'lucide-react'
import { SectionHeader } from '@/components/common/SectionHeader'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { CLINIC_INFO, CLINIC_PILLARS } from '@/data/clinicData'

const STORY_VALUES = [
  {
    icon: Award,
    title: 'Skilled Hands & Expert Teams',
    description:
      'At Shabnam Aesthetic Clinic, certified aesthetic nursing experts and trained professionals handle every procedure, ensuring top-notch safety and accurate, natural results.',
  },
  {
    icon: Sparkles,
    title: 'Treatments Designed Just For You',
    description:
      'Everyone’s skin is different. We develop individualized treatment plans tailored to your exact anatomy and goals—never a generic one-size-fits-all solution.',
  },
  {
    icon: Cpu,
    title: 'Top Tech for Best Results',
    description:
      'Our clinic features advanced medical lasers and diagnostic skin tools, staying current with dermatological advances to deliver effective treatments with minimal downtime.',
  },
  {
    icon: HeartHandshake,
    title: 'Adhered to Safety & Comfort',
    description:
      'We want you to feel calm and cared for from the moment you arrive, placing strong emphasis on integrity, cleanliness, and sincere compassion.',
  },
]

export function AboutPage() {
  return (
    <div className="flex flex-col">
      {/* Intro Hero */}
      <section className="border-b border-border bg-secondary/30 py-12 sm:py-16">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8">
          <div className="space-y-5 lg:col-span-7">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">
              Our Story
            </p>
            <h1 className="font-serif text-3xl font-semibold leading-tight text-foreground sm:text-5xl">
              Transforming Confidence at Shabnam Medical Aesthetic
            </h1>
            <p className="text-base leading-relaxed text-muted-foreground sm:text-lg">
              Shabnam Medical Aesthetic is a premier non-surgical medical aesthetic clinic in Laval
              and Greater Montreal. We provide high-quality skin, laser, and injectable care with a
              commitment to clinical safety, ongoing education, and individualized results.
            </p>
            <div className="flex flex-col gap-3 pt-1 sm:flex-row">
              <Button asChild size="lg">
                <Link to="/book">
                  <Calendar className="h-4 w-4" />
                  Book a Consultation
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg">
                <Link to="/services">Explore Treatments</Link>
              </Button>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-md aspect-[4/3]">
              <img
                src="/images/clinic-feature.png"
                alt="Shabnam Medical Aesthetic Clinic Care"
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 4 Core Story Values */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <SectionHeader
          eyebrow="Our Philosophy"
          title="Clinical Excellence & Sincere Compassion"
          subtitle="Every treatment at our Laval clinic is vetted for safety, precision, and natural-looking harmony."
        />

        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2">
          {STORY_VALUES.map((item) => {
            const Icon = item.icon
            return (
              <Card key={item.title}>
                <CardContent className="flex items-start gap-4 p-6">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-accent text-accent-foreground">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div className="space-y-1.5">
                    <h2 className="font-serif text-xl font-semibold text-card-foreground">
                      {item.title}
                    </h2>
                    <p className="text-sm leading-relaxed text-muted-foreground">
                      {item.description}
                    </p>
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </section>

      {/* Visual Pillars */}
      <section className="border-t border-border bg-secondary/30 py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Our Standards"
            title="Why Patients Choose Shabnam"
            align="center"
          />

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {CLINIC_PILLARS.map((pillar) => (
              <Card key={pillar.id} className="overflow-hidden">
                <div className="aspect-[16/10] w-full overflow-hidden bg-muted">
                  <img
                    src={pillar.image}
                    alt={pillar.title}
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                </div>
                <CardContent className="space-y-2 p-6">
                  <div className="flex items-center gap-2 text-primary">
                    <ShieldCheck className="h-4 w-4" />
                    <span className="text-xs font-semibold uppercase tracking-wider">
                      Clinic Standard
                    </span>
                  </div>
                  <h3 className="font-serif text-xl font-semibold text-card-foreground">
                    {pillar.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {pillar.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Visit Banner */}
      <section className="mx-auto w-full max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <Card className="bg-card">
          <CardContent className="flex flex-col items-start justify-between gap-6 p-6 sm:p-8 lg:flex-row lg:items-center">
            <div className="space-y-1.5">
              <p className="text-xs font-semibold uppercase tracking-wider text-primary">
                Visit Our Laval Clinic
              </p>
              <h2 className="font-serif text-2xl font-semibold text-card-foreground">
                {CLINIC_INFO.address}
              </h2>
              <p className="text-sm text-muted-foreground">
                {CLINIC_INFO.hoursPrimary} • {CLINIC_INFO.phones[0]}
              </p>
            </div>
            <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
              <Button asChild>
                <Link to="/book">Schedule Visit</Link>
              </Button>
              <Button asChild variant="outline">
                <Link to="/contact">Directions &amp; Contact</Link>
              </Button>
            </div>
          </CardContent>
        </Card>
      </section>
    </div>
  )
}
