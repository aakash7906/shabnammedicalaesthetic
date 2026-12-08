import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import {
  ArrowLeft,
  Calendar,
  Check,
  Clock,
  RefreshCw,
  ShieldCheck,
  Sparkles,
} from 'lucide-react'
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { SERVICES } from '@/data/clinicData'
import { cn } from '@/lib/utils'

export function ServiceDetailPage() {
  const { slug } = useParams<{ slug: string }>()
  const service = SERVICES.find((item) => item.slug === slug)

  const [selectedOptionId, setSelectedOptionId] = useState<string>(
    service?.options[0]?.id ?? '',
  )

  if (!service) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-20 text-center">
        <h1 className="font-serif text-3xl font-semibold text-foreground">
          Treatment Not Found
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          The requested treatment could not be found in our clinic menu.
        </p>
        <Button asChild className="mt-6">
          <Link to="/services">Back to All Services</Link>
        </Button>
      </div>
    )
  }

  const selectedOption =
    service.options.find((o) => o.id === selectedOptionId) ?? service.options[0]

  const bookingHref = selectedOption
    ? `/book?service=${service.slug}&option=${selectedOption.id}`
    : `/book?service=${service.slug}`

  const relatedServices = SERVICES.filter(
    (s) => s.category === service.category && s.slug !== service.slug,
  ).slice(0, 2)

  return (
    <div className="pb-16">
      {/* Breadcrumb */}
      <div className="border-b border-border bg-secondary/30">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
          <Link
            to="/services"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            All Services
          </Link>
          <Badge variant="accent">{service.category}</Badge>
        </div>
      </div>

      {/* Main Content */}
      <div className="mx-auto max-w-7xl px-4 pt-8 sm:px-6 lg:px-8 lg:pt-12">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Visual & Clinical Info */}
          <div className="space-y-8 lg:col-span-7">
            <div className="overflow-hidden rounded-2xl border border-border bg-muted aspect-[16/10]">
              <img
                src={service.image}
                alt={service.name}
                className="h-full w-full object-cover"
              />
            </div>

            <div className="space-y-3">
              <h1 className="font-serif text-3xl font-semibold text-foreground sm:text-4xl">
                {service.name}
              </h1>
              <p className="text-base leading-relaxed text-muted-foreground sm:text-lg">
                {service.overview}
              </p>
            </div>

            {/* Key Quick Facts */}
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              <Card>
                <CardContent className="p-4">
                  <Clock className="h-4 w-4 text-primary" />
                  <p className="mt-2 text-[11px] uppercase tracking-wider text-muted-foreground">
                    Duration
                  </p>
                  <p className="mt-0.5 text-sm font-semibold text-card-foreground">
                    {selectedOption?.duration || service.duration}
                  </p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-4">
                  <ShieldCheck className="h-4 w-4 text-primary" />
                  <p className="mt-2 text-[11px] uppercase tracking-wider text-muted-foreground">
                    Downtime
                  </p>
                  <p className="mt-0.5 text-sm font-semibold text-card-foreground">
                    {service.downtime.split('(')[0].trim()}
                  </p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-4">
                  <RefreshCw className="h-4 w-4 text-primary" />
                  <p className="mt-2 text-[11px] uppercase tracking-wider text-muted-foreground">
                    Sessions
                  </p>
                  <p className="mt-0.5 text-sm font-semibold text-card-foreground">
                    {service.recommendedSessions.split('(')[0].trim()}
                  </p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-4">
                  <Sparkles className="h-4 w-4 text-primary" />
                  <p className="mt-2 text-[11px] uppercase tracking-wider text-muted-foreground">
                    Longevity
                  </p>
                  <p className="mt-0.5 text-sm font-semibold text-card-foreground">
                    {service.resultsDuration}
                  </p>
                </CardContent>
              </Card>
            </div>

            {/* Visual 3-Step Results Timeline */}
            <Card className="bg-secondary/30">
              <CardContent className="space-y-4 p-5">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-primary">
                    What to Expect
                  </p>
                  <h2 className="font-serif text-xl font-semibold text-card-foreground">
                    Your Treatment Timeline
                  </h2>
                </div>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                  <div className="rounded-xl border border-border bg-card p-3.5">
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-primary">
                      1. During Visit
                    </p>
                    <p className="mt-1 text-sm font-semibold text-card-foreground">
                      {selectedOption?.duration || service.duration}
                    </p>
                    <p className="mt-0.5 text-xs text-muted-foreground">
                      Personalized assessment &amp; comfortable session
                    </p>
                  </div>
                  <div className="rounded-xl border border-border bg-card p-3.5">
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-primary">
                      2. Recovery
                    </p>
                    <p className="mt-1 text-sm font-semibold text-card-foreground">
                      {service.downtime.split('(')[0].trim()}
                    </p>
                    <p className="mt-0.5 text-xs text-muted-foreground">
                      Follow simple post-care SPF &amp; hydration tips
                    </p>
                  </div>
                  <div className="rounded-xl border border-border bg-card p-3.5">
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-primary">
                      3. Full Results
                    </p>
                    <p className="mt-1 text-sm font-semibold text-card-foreground">
                      {service.resultsDuration}
                    </p>
                    <p className="mt-0.5 text-xs text-muted-foreground">
                      {service.recommendedSessions}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Benefits & Ideal Candidates */}
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
              <Card>
                <CardContent className="space-y-3 p-5">
                  <h2 className="font-serif text-xl font-semibold text-card-foreground">
                    Key Benefits
                  </h2>
                  <ul className="space-y-2.5">
                    {service.benefits.map((benefit) => (
                      <li key={benefit} className="flex items-start gap-2.5 text-sm text-muted-foreground">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                        <span>{benefit}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="space-y-3 p-5">
                  <h2 className="font-serif text-xl font-semibold text-card-foreground">
                    Ideal For
                  </h2>
                  <ul className="space-y-2.5">
                    {service.idealFor.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-sm text-muted-foreground">
                        <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </div>

            {/* Pre/Post Care & FAQs */}
            <div className="space-y-4">
              <h2 className="font-serif text-2xl font-semibold text-foreground">
                Preparation, Aftercare &amp; FAQs
              </h2>
              <Accordion type="single" collapsible className="rounded-2xl border border-border bg-card px-5">
                <AccordionItem value="pre-care">
                  <AccordionTrigger>Pre-Treatment Preparation</AccordionTrigger>
                  <AccordionContent>
                    <ul className="list-disc space-y-1.5 pl-4">
                      {service.preCare.map((tip) => (
                        <li key={tip}>{tip}</li>
                      ))}
                    </ul>
                  </AccordionContent>
                </AccordionItem>

                <AccordionItem value="post-care">
                  <AccordionTrigger>Post-Treatment Aftercare</AccordionTrigger>
                  <AccordionContent>
                    <ul className="list-disc space-y-1.5 pl-4">
                      {service.postCare.map((tip) => (
                        <li key={tip}>{tip}</li>
                      ))}
                    </ul>
                  </AccordionContent>
                </AccordionItem>

                {service.faqs.map((faq, idx) => (
                  <AccordionItem key={faq.question} value={`faq-${idx}`} className="last:border-b-0">
                    <AccordionTrigger>{faq.question}</AccordionTrigger>
                    <AccordionContent>{faq.answer}</AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
          </div>

          {/* Right Column: Interactive Option Selector & Booking Card */}
          <div className="lg:col-span-5">
            <div className="sticky top-24 space-y-6">
              <Card className="border-primary/30 shadow-sm">
                <CardContent className="space-y-5 p-6">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-primary">
                      Customize Your Session
                    </p>
                    <h2 className="mt-1 font-serif text-2xl font-semibold text-card-foreground">
                      Select Treatment Focus
                    </h2>
                    <p className="mt-1 text-sm text-muted-foreground">
                      Choose your area of interest to pre-fill your consultation or appointment request.
                    </p>
                  </div>

                  <div className="space-y-2.5">
                    {service.options.map((opt) => {
                      const isSelected = selectedOption?.id === opt.id
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => setSelectedOptionId(opt.id)}
                          className={cn(
                            'w-full rounded-xl border p-4 text-left transition-all cursor-pointer',
                            isSelected
                              ? 'border-primary bg-accent/60 ring-1 ring-primary'
                              : 'border-border bg-background hover:border-primary/40',
                          )}
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-sm font-semibold text-foreground">
                              {opt.label}
                            </span>
                            <Badge variant={isSelected ? 'default' : 'secondary'}>
                              {opt.duration}
                            </Badge>
                          </div>
                          <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
                            {opt.description}
                          </p>
                        </button>
                      )
                    })}
                  </div>

                  <div className="space-y-2.5 pt-2">
                    <Button asChild size="lg" className="w-full">
                      <Link to={bookingHref}>
                        <Calendar className="h-4 w-4" />
                        Book {service.shortName}
                      </Link>
                    </Button>
                    <Button asChild variant="outline" className="w-full">
                      <Link to="/contact">Ask a Question First</Link>
                    </Button>
                  </div>
                </CardContent>
              </Card>

              {relatedServices.length > 0 && (
                <div className="space-y-3">
                  <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                    Related in {service.category}
                  </p>
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-1">
                    {relatedServices.map((rel) => (
                      <Link
                        key={rel.id}
                        to={`/services/${rel.slug}`}
                        className="flex items-center gap-3.5 rounded-xl border border-border bg-card p-3 transition-colors hover:border-primary/40"
                      >
                        <img
                          src={rel.image}
                          alt={rel.name}
                          className="h-14 w-14 rounded-lg object-cover shrink-0"
                        />
                        <div className="min-w-0">
                          <p className="truncate text-sm font-semibold text-card-foreground">
                            {rel.name}
                          </p>
                          <p className="truncate text-xs text-muted-foreground">
                            {rel.duration} • {rel.tagline}
                          </p>
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
