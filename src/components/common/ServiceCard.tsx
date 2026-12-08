import { Link } from 'react-router-dom'
import { ArrowRight, Clock } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import type { Service } from '@/types/clinic'

interface ServiceCardProps {
  service: Service
}

export function ServiceCard({ service }: ServiceCardProps) {
  return (
    <article className="group flex flex-col">
      {/* Standalone Image Card */}
      <Link
        to={`/services/${service.slug}`}
        className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-border bg-muted shadow-xs transition-all duration-300 group-hover:border-primary/40 group-hover:shadow-md"
      >
        <img
          src={service.image}
          alt={service.name}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute left-3 top-3">
          <Badge variant="secondary" className="bg-card/90 backdrop-blur-xs text-card-foreground shadow-xs">
            {service.category}
          </Badge>
        </div>
      </Link>

      {/* Content Outside the Card */}
      <div className="flex flex-1 flex-col pt-3.5">
        <div className="flex items-center justify-between gap-2 text-xs text-muted-foreground">
          <span className="inline-flex items-center gap-1">
            <Clock className="h-3.5 w-3.5 text-primary" />
            {service.duration}
          </span>
          <span>{service.downtime.split('(')[0].trim()}</span>
        </div>

        <h3 className="mt-1.5 font-serif text-xl font-semibold text-foreground transition-colors group-hover:text-primary">
          <Link to={`/services/${service.slug}`}>{service.name}</Link>
        </h3>

        <p className="mt-1.5 flex-1 text-sm leading-relaxed text-muted-foreground line-clamp-2">
          {service.tagline}
        </p>

        <div className="mt-4 flex items-center gap-2.5">
          <Button asChild variant="outline" size="sm" className="flex-1">
            <Link to={`/services/${service.slug}`}>
              Details
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </Button>
          <Button asChild size="sm" className="flex-1">
            <Link to={`/book?service=${service.slug}`}>Book Now</Link>
          </Button>
        </div>
      </div>
    </article>
  )
}
