import { Link } from 'react-router-dom'
import { ArrowRight, Clock } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import type { Service } from '@/types/clinic'

interface ServiceCardProps {
  service: Service
}

export function ServiceCard({ service }: ServiceCardProps) {
  return (
    <Card className="group flex flex-col overflow-hidden hover:border-primary/40 hover:shadow-md">
      <Link to={`/services/${service.slug}`} className="relative aspect-[16/10] w-full overflow-hidden bg-muted">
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

      <CardHeader className="pb-2">
        <div className="flex items-center justify-between gap-2 text-xs text-muted-foreground">
          <span className="inline-flex items-center gap-1">
            <Clock className="h-3.5 w-3.5 text-primary" />
            {service.duration}
          </span>
          <span>{service.downtime.split('(')[0].trim()}</span>
        </div>
        <CardTitle className="pt-1 font-serif text-xl font-semibold group-hover:text-primary transition-colors">
          <Link to={`/services/${service.slug}`}>{service.name}</Link>
        </CardTitle>
      </CardHeader>

      <CardContent className="flex-1 pb-4">
        <p className="text-sm leading-relaxed text-muted-foreground line-clamp-2">
          {service.tagline}
        </p>
      </CardContent>

      <CardFooter className="gap-2.5 border-t border-border/60 pt-4">
        <Button asChild variant="outline" size="sm" className="flex-1">
          <Link to={`/services/${service.slug}`}>
            Details
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </Button>
        <Button asChild size="sm" className="flex-1">
          <Link to={`/book?service=${service.slug}`}>Book Now</Link>
        </Button>
      </CardFooter>
    </Card>
  )
}
