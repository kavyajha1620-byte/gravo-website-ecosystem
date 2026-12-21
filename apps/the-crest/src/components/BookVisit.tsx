import { useState } from 'react'
import { ArrowUpRight, Phone, MessageCircle, CheckCircle2, AlertCircle } from 'lucide-react'
import { Reveal } from './Reveal'
import { brand } from '../config'

type FormData = {
  name: string
  phone: string
  email: string
  configuration: string
  visitDate: string
  visitors: string
  message: string
}

type Errors = Partial<Record<keyof FormData, string>>

const initial: FormData = {
  name: '',
  phone: '',
  email: '',
  configuration: '',
  visitDate: '',
  visitors: '',
  message: '',
}

export function BookVisit() {
  const [data, setData] = useState<FormData>(initial)
  const [errors, setErrors] = useState<Errors>({})
  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle')

  const onChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setData((d) => ({ ...d, [name]: value }))
    setErrors((prev) => {
      if (!prev[name as keyof FormData]) return prev
      const next = { ...prev }
      delete next[name as keyof FormData]
      return next
    })
  }

  const validate = (): Errors => {
    const next: Errors = {}
    if (!data.name.trim()) next.name = 'Full name is required.'
    else if (data.name.trim().length < 2) next.name = 'Please enter your full name.'

    const phoneClean = data.phone.replace(/[\s\-()]/g, '')
    if (!phoneClean) next.phone = 'Phone number is required.'
    else if (!/^[+]?\d{10,14}$/.test(phoneClean)) next.phone = 'Enter a valid phone number (10-14 digits).'

    if (data.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email.trim())) {
      next.email = 'Enter a valid email address.'
    }
    if (!data.configuration) next.configuration = 'Please select a configuration.'
    if (!data.visitDate) next.visitDate = 'Please select a preferred visit date.'
    else {
      const today = new Date()
      today.setHours(0, 0, 0, 0)
      const picked = new Date(data.visitDate + 'T00:00:00')
      if (picked < today) next.visitDate = 'Please choose a date from today onward.'
    }
    if (!data.visitors) next.visitors = 'Please select the number of visitors.'
    return next
  }

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setStatus('idle')
    const next = validate()
    setErrors(next)
    if (Object.keys(next).length > 0) {
      setStatus('error')
      const firstKey = Object.keys(next)[0]
      const el = document.querySelector(`[name="${firstKey}"]`) as HTMLElement | null
      if (el) el.focus()
      return
    }

    const lines = [
      `Hello GRAVO BUILDCON, I would like to book a site visit for GRAVO THE CREST.`,
      '',
      `Name: ${data.name.trim()}`,
      `Phone: ${data.phone.trim()}`,
      data.email.trim() ? `Email: ${data.email.trim()}` : null,
      `Preferred Configuration: ${data.configuration}`,
      `Preferred Visit Date: ${data.visitDate}`,
      `Number of Visitors: ${data.visitors}`,
      data.message.trim() ? `Message: ${data.message.trim()}` : null,
      '',
      `Please confirm the site visit availability. Thank you.`,
    ].filter(Boolean)

    const text = lines.join('\n')
    const url = `https://wa.me/${brand.company.whatsapp}?text=${encodeURIComponent(text)}`
    window.open(url, '_blank', 'noopener,noreferrer')
    setStatus('success')
  }

  const todayStr = new Date().toISOString().split('T')[0]

  return (
    <section id="book-visit" className="bg-sand section-pad">
      <div className="container-wide">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-start">
          <div className="lg:col-span-5">
            <Reveal>
              <p className="label flex items-center gap-4 mb-6">
                <span className="inline-block h-px w-8 bg-[#AFA79D]" />
                Book a Site Visit
              </p>
            </Reveal>
            <Reveal delay={0.05}>
              <h2 className="font-serif text-[clamp(34px,4.8vw,64px)] leading-[1] tracking-[-0.02em] text-ink">
                Come see
                <span className="block italic text-[#6E665E]">the vision.</span>
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="mt-6 text-[15px] leading-[1.9] text-[#4E4945] max-w-[420px]">
                Schedule a visit and experience the setting of GRAVO THE CREST for yourself. Share your details and our team will get in touch to confirm your visit.
              </p>
            </Reveal>

            <Reveal delay={0.15}>
              <div className="mt-10 space-y-6">
                <div>
                  <p className="text-[10px] font-semibold tracking-[0.18em] uppercase text-stone mb-2">Call us</p>
                  <a href={`tel:${brand.company.phone}`} className="inline-flex items-center gap-3 text-[18px] font-serif text-ink hover:text-stone transition-colors">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-ivory border border-[#D9D1C7]">
                      <Phone className="h-4 w-4" strokeWidth={1.5} />
                    </span>
                    {brand.company.phoneDisplay}
                  </a>
                </div>
                <div>
                  <p className="text-[10px] font-semibold tracking-[0.18em] uppercase text-stone mb-2">WhatsApp</p>
                  <a
                    href={`https://wa.me/${brand.company.whatsapp}?text=${encodeURIComponent('Hello, I am interested in GRAVO THE CREST. Please share more details.')}`}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-3 text-[15px] text-ink hover:text-stone transition-colors"
                  >
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-ivory border border-[#D9D1C7]">
                      <MessageCircle className="h-4 w-4" strokeWidth={1.5} />
                    </span>
                    Chat on WhatsApp
                  </a>
                </div>
                <div className="pt-4 border-t border-[#D6CDC2]">
                  <p className="text-[10px] font-semibold tracking-[0.18em] uppercase text-stone mb-2">Office</p>
                  <p className="text-[14px] leading-[1.8] text-[#4E4945]">
                    {brand.company.address.line1},<br />
                    {brand.company.address.line2},<br />
                    {brand.company.address.city}, {brand.company.address.state}, {brand.company.address.country}
                  </p>
                </div>
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-6 lg:col-start-7">
            <Reveal delay={0.1}>
              <form
                onSubmit={onSubmit}
                className="bg-[#FBF8F5] border border-[#D9D1C7] rounded-[8px] p-6 sm:p-8 md:p-10 shadow-soft"
                noValidate
              >
                <div className="mb-8">
                  <p className="font-serif text-[28px] text-ink leading-[1.1]">Request a visit</p>
                  <p className="mt-2 text-[13px] text-stone leading-relaxed">
                    Fill in your details and we'll open WhatsApp with your enquiry ready to send.
                  </p>
                </div>

                {status === 'success' && (
                  <div className="mb-6 flex items-start gap-3 p-4 rounded-[6px] bg-[#EEF5F0] border border-[#CFE2D5] text-[#2F5E3A]">
                    <CheckCircle2 className="h-5 w-5 mt-0.5 shrink-0" />
                    <div>
                      <p className="text-[14px] font-medium">Your enquiry is ready on WhatsApp.</p>
                      <p className="mt-1 text-[12px] leading-[1.7] text-[#3E6A4A]">
                        A WhatsApp message with your details has been prepared. Please press <strong>Send</strong> in WhatsApp to complete your enquiry. Your visit will be confirmed by our team.
                      </p>
                    </div>
                  </div>
                )}
                {status === 'error' && Object.keys(errors).length > 0 && (
                  <div className="mb-6 flex items-start gap-3 p-4 rounded-[6px] bg-[#FBF1EF] border border-[#F0D6D2] text-[#8C3E35]">
                    <AlertCircle className="h-5 w-5 mt-0.5 shrink-0" />
                    <p className="text-[13px] leading-[1.7]">Please correct the highlighted fields below.</p>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="sm:col-span-2">
                    <label htmlFor="name" className="field-label">Full Name <span className="text-[#B86A5B]">*</span></label>
                    <input id="name" name="name" type="text" className={`field ${errors.name ? 'error' : ''}`} placeholder="Your full name" value={data.name} onChange={onChange} autoComplete="name" />
                    {errors.name && <p className="field-error">{errors.name}</p>}
                  </div>

                  <div>
                    <label htmlFor="phone" className="field-label">Phone Number <span className="text-[#B86A5B]">*</span></label>
                    <input id="phone" name="phone" type="tel" className={`field ${errors.phone ? 'error' : ''}`} placeholder="+91 XXXXX XXXXX" value={data.phone} onChange={onChange} autoComplete="tel" />
                    {errors.phone && <p className="field-error">{errors.phone}</p>}
                  </div>

                  <div>
                    <label htmlFor="email" className="field-label">Email <span className="text-[#A8A29A] normal-case tracking-normal">(optional)</span></label>
                    <input id="email" name="email" type="email" className={`field ${errors.email ? 'error' : ''}`} placeholder="you@example.com" value={data.email} onChange={onChange} autoComplete="email" />
                    {errors.email && <p className="field-error">{errors.email}</p>}
                  </div>

                  <div>
                    <label htmlFor="configuration" className="field-label">Preferred Configuration <span className="text-[#B86A5B]">*</span></label>
                    <select id="configuration" name="configuration" className={`field ${errors.configuration ? 'error' : ''}`} value={data.configuration} onChange={onChange}>
                      <option value="">Select configuration</option>
                      <option value="2 BHK">2 BHK</option>
                      <option value="3 BHK">3 BHK</option>
                      <option value="2 BHK / 3 BHK">2 BHK / 3 BHK (Either)</option>
                    </select>
                    {errors.configuration && <p className="field-error">{errors.configuration}</p>}
                  </div>

                  <div>
                    <label htmlFor="visitDate" className="field-label">Preferred Visit Date <span className="text-[#B86A5B]">*</span></label>
                    <input id="visitDate" name="visitDate" type="date" className={`field ${errors.visitDate ? 'error' : ''}`} value={data.visitDate} onChange={onChange} min={todayStr} />
                    {errors.visitDate && <p className="field-error">{errors.visitDate}</p>}
                  </div>

                  <div>
                    <label htmlFor="visitors" className="field-label">Number of Visitors <span className="text-[#B86A5B]">*</span></label>
                    <select id="visitors" name="visitors" className={`field ${errors.visitors ? 'error' : ''}`} value={data.visitors} onChange={onChange}>
                      <option value="">Select number</option>
                      <option value="1">1 person</option>
                      <option value="2">2 people</option>
                      <option value="3">3 people</option>
                      <option value="4">4 people</option>
                      <option value="5+">5+ people</option>
                    </select>
                    {errors.visitors && <p className="field-error">{errors.visitors}</p>}
                  </div>

                  <div className="sm:col-span-2">
                    <label htmlFor="message" className="field-label">Message <span className="text-[#A8A29A] normal-case tracking-normal">(optional)</span></label>
                    <textarea id="message" name="message" className="field" placeholder="Any specific questions or preferences..." value={data.message} onChange={onChange} rows={4} />
                  </div>
                </div>

                <button
                  type="submit"
                  className="mt-7 w-full inline-flex items-center justify-center gap-2 rounded-[4px] bg-ink text-white px-6 py-4 text-[13px] font-semibold tracking-[0.02em] hover:bg-[#33302D] transition-colors duration-300"
                >
                  Book a Site Visit
                  <ArrowUpRight className="h-4 w-4" />
                </button>

                <p className="mt-4 text-[11px] leading-[1.7] text-stone text-center">
                  By submitting, your enquiry details will be shared via WhatsApp to GRAVO BUILDCON. No booking is confirmed until our team responds.
                </p>
              </form>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}
