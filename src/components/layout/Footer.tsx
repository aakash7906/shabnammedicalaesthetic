import { Link } from 'react-router-dom'
import { Clock, Mail, MapPin, Phone } from 'lucide-react'
import { CLINIC_INFO, SERVICES } from '@/data/clinicData'

const CURRENT_YEAR = new Date().getFullYear()

export function Footer() {
  const popularServices = SERVICES.slice(0, 6)

  return (
    <footer className="hidden md:block border-t border-border bg-secondary/40 text-foreground">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand Column */}
          <div className="space-y-4">
            <Link to="/" className="inline-flex items-center gap-2.5">
              <img
                src="/images/shabnam-logo.jpg"
                alt={CLINIC_INFO.name}
                className="h-10 w-10 rounded-full border border-border object-cover"
              />
              <div>
                <p className="font-serif text-lg font-semibold leading-tight">
                  Shabnam
                </p>
                <p className="text-[10px] font-medium uppercase tracking-[0.16em] text-muted-foreground">
                  Medical Aesthetic
                </p>
              </div>
            </Link>
            <p className="text-sm leading-relaxed text-muted-foreground">
              {CLINIC_INFO.tagline}. Safe, personalized, non-surgical treatments
              delivered by certified aesthetic specialists.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-foreground">
              Clinic
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-muted-foreground">
              <li>
                <Link to="/about" className="hover:text-primary transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/services" className="hover:text-primary transition-colors">
                  All Treatments
                </Link>
              </li>
              <li>
                <Link to="/skincare" className="hover:text-primary transition-colors">
                  Skincare Brands
                </Link>
              </li>
              <li>
                <Link to="/gallery" className="hover:text-primary transition-colors">
                  Results Gallery
                </Link>
              </li>
              <li>
                <Link to="/book" className="hover:text-primary transition-colors">
                  Book Consultation
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-primary transition-colors">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Popular Treatments */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-foreground">
              Popular Services
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-muted-foreground">
              {popularServices.map((service) => (
                <li key={service.id}>
                  <Link
                    to={`/services/${service.slug}`}
                    className="hover:text-primary transition-colors"
                  >
                    {service.shortName}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Details */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-foreground">
              Visit &amp; Contact
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-muted-foreground">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                <span>{CLINIC_INFO.address}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                <div className="flex flex-col gap-0.5">
                  <a href="tel:5145537373" className="hover:text-foreground transition-colors">
                    {CLINIC_INFO.phones[0]}
                  </a>
                  <a href="tel:4505057373" className="hover:text-foreground transition-colors">
                    {CLINIC_INFO.phones[1]}
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                <a
                  href={`mailto:${CLINIC_INFO.email}`}
                  className="break-all hover:text-foreground transition-colors"
                >
                  {CLINIC_INFO.email}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                <span>{CLINIC_INFO.hoursPrimary}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-border pt-6 text-xs text-muted-foreground sm:flex-row">
          <p>&copy; {CURRENT_YEAR} {CLINIC_INFO.name}. All rights reserved.</p>
          <p>Laval &amp; Greater Montreal, Quebec</p>
        </div>
      </div>
    </footer>
  )
}
