import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  Calendar,
  CheckCircle2,
  Clock,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react'
import { SectionHeader } from '@/components/common/SectionHeader'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { CLINIC_INFO, SERVICES } from '@/data/clinicData'

export function ContactPage() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [topic, setTopic] = useState(SERVICES[0].name)
  const [message, setMessage] = useState('')
  const [submitted, setSubmitted] = useState(false)

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
      <SectionHeader
        eyebrow="Get In Touch"
        title="Contact Shabnam Medical Aesthetic"
        subtitle="Have a question about a treatment, skincare line, or appointment? Reach our Laval & Montreal team directly."
      />

      <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Left: Clinic Details */}
        <div className="space-y-4 lg:col-span-5">
          <Card>
            <CardContent className="space-y-5 p-6">
              <div className="flex items-start gap-3.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-accent text-accent-foreground">
                  <MapPin className="h-5 w-5" />
                </div>
                <div>
                  <h2 className="text-sm font-semibold text-card-foreground">Clinic Address</h2>
                  <p className="mt-1 text-sm text-muted-foreground">{CLINIC_INFO.address}</p>
                </div>
              </div>

              <div className="flex items-start gap-3.5 border-t border-border pt-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-accent text-accent-foreground">
                  <Phone className="h-5 w-5" />
                </div>
                <div>
                  <h2 className="text-sm font-semibold text-card-foreground">Call For Appointments</h2>
                  <div className="mt-1 flex flex-col gap-1 text-sm text-muted-foreground">
                    <a href="tel:5145537373" className="hover:text-primary transition-colors">
                      {CLINIC_INFO.phones[0]}
                    </a>
                    <a href="tel:4505057373" className="hover:text-primary transition-colors">
                      {CLINIC_INFO.phones[1]}
                    </a>
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-3.5 border-t border-border pt-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-accent text-accent-foreground">
                  <Mail className="h-5 w-5" />
                </div>
                <div>
                  <h2 className="text-sm font-semibold text-card-foreground">Email</h2>
                  <a
                    href={`mailto:${CLINIC_INFO.email}`}
                    className="mt-1 block break-all text-sm text-muted-foreground hover:text-primary transition-colors"
                  >
                    {CLINIC_INFO.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5 border-t border-border pt-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-accent text-accent-foreground">
                  <Clock className="h-5 w-5" />
                </div>
                <div>
                  <h2 className="text-sm font-semibold text-card-foreground">Opening Hours</h2>
                  <p className="mt-1 text-sm text-muted-foreground">{CLINIC_INFO.hoursPrimary}</p>
                  <p className="mt-0.5 text-xs text-muted-foreground">{CLINIC_INFO.closedDays}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-secondary/40">
            <CardContent className="space-y-3 p-6">
              <h2 className="font-serif text-xl font-semibold text-card-foreground">
                Ready to Schedule?
              </h2>
              <p className="text-sm text-muted-foreground">
                Use our interactive booking flow to choose your treatment, preferred date, and
                specialist in minutes.
              </p>
              <Button asChild className="w-full">
                <Link to="/book">
                  <Calendar className="h-4 w-4" />
                  Book Appointment Online
                </Link>
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Right: Interactive Inquiry Form */}
        <div className="lg:col-span-7">
          <Card>
            <CardContent className="p-6 sm:p-8">
              {submitted ? (
                <div className="flex flex-col items-center py-8 text-center space-y-4">
                  <div className="flex h-14 w-14 items-center justify-center rounded-full bg-success text-success-foreground">
                    <CheckCircle2 className="h-7 w-7" />
                  </div>
                  <h2 className="font-serif text-2xl font-semibold text-card-foreground">
                    Message Preview Sent
                  </h2>
                  <p className="max-w-md text-sm leading-relaxed text-muted-foreground">
                    Thank you, <span className="font-medium text-foreground">{name.trim() || 'Guest'}</span>. Your
                    inquiry regarding <span className="font-medium text-foreground">{topic}</span>{' '}
                    has been prepared in this frontend prototype.
                  </p>
                  <Button
                    variant="outline"
                    onClick={() => {
                      setSubmitted(false)
                      setName('')
                      setEmail('')
                      setPhone('')
                      setMessage('')
                    }}
                  >
                    Send Another Inquiry
                  </Button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                  <div>
                    <h2 className="font-serif text-2xl font-semibold text-card-foreground">
                      Send Us a Message
                    </h2>
                    <p className="mt-1 text-sm text-muted-foreground">
                      Ask about treatments, pre-care instructions, or medical-grade skincare.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div className="space-y-1.5">
                      <Label htmlFor="contact-name">Full Name</Label>
                      <Input
                        id="contact-name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Your full name"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <Label htmlFor="contact-phone">Phone (Optional)</Label>
                      <Input
                        id="contact-phone"
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="(514) 555-0100"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div className="space-y-1.5">
                      <Label htmlFor="contact-email">Email Address</Label>
                      <Input
                        id="contact-email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@example.com"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <Label htmlFor="contact-topic">Treatment of Interest</Label>
                      <select
                        id="contact-topic"
                        value={topic}
                        onChange={(e) => setTopic(e.target.value)}
                        className="flex h-11 w-full rounded-lg border border-input bg-card px-3.5 py-2 text-sm text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                      >
                        {SERVICES.map((svc) => (
                          <option key={svc.id} value={svc.name}>
                            {svc.name}
                          </option>
                        ))}
                        <option value="Medical-Grade Skincare">Medical-Grade Skincare</option>
                        <option value="General Inquiry">General Inquiry</option>
                      </select>
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <Label htmlFor="contact-message">Message</Label>
                    <Textarea
                      id="contact-message"
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="How can our aesthetic team help you?"
                    />
                  </div>

                  <Button type="submit" size="lg" className="w-full sm:w-auto">
                    <Send className="h-4 w-4" />
                    Send Message
                  </Button>
                </form>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
