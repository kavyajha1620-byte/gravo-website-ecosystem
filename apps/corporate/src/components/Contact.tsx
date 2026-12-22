import { useState } from 'react'
import { ArrowUpRight, Phone, MessageCircle, MapPin, CheckCircle2, AlertCircle } from 'lucide-react'
import { Reveal } from './Reveal'
import { brand } from '../config'

type FormData = { name: string; phone: string; email: string; interest: string; message: string }
type Errors = Partial<Record<keyof FormData, string>>
const initial: FormData = { name: '', phone: '', email: '', interest: '', message: '' }

export function Contact() {
  const [data, setData] = useState<FormData>(initial)
  const [errors, setErrors] = useState<Errors>({})
  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle')

  const onChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setData((d) => ({ ...d, [name]: value }))
    setErrors((prev) => { if (!prev[name as keyof FormData]) return prev; const n = { ...prev }; delete n[name as keyof FormData]; return n })
  }

  const validate = (): Errors => {
    const next: Errors = {}
    if (!data.name.trim()) next.name = 'Full name is required.'
    const phoneClean = data.phone.replace(/[\s\-()]/g, '')
    if (!phoneClean) next.phone = 'Phone number is required.'
    else if (!/^[+]?\d{10,14}$/.test(phoneClean)) next.phone = 'Enter a valid phone number.'
    if (data.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email.trim())) next.email = 'Enter a valid email address.'
    if (!data.interest) next.interest = 'Please select an option.'
    if (!data.message.trim()) next.message = 'Please enter a message.'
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
      `Hello GRAVO BUILDCON, I would like to make an enquiry.`,
      '',
      `Name: ${data.name.trim()}`,
      `Phone: ${data.phone.trim()}`,
      data.email.trim() ? `Email: ${data.email.trim()}` : null,
      `Interest: ${data.interest}`,
      `Message: ${data.message.trim()}`,
    ].filter(Boolean)
    const url = `https://wa.me/${brand.company.whatsapp}?text=${encodeURIComponent(lines.join('\n'))}`
    window.open(url, '_blank', 'noopener,noreferrer')
    setStatus('success')
  }

  return (
    <section id="contact" className="bg-sand section-pad scroll-mt-24">
      <div id="book-visit" className="scroll-mt-28" /><div className="container-wide">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-start">
          <div className="lg:col-span-5">
            <Reveal>
              <p className="label flex items-center gap-4 mb-6"><span className="inline-block h-px w-8 bg-[#AFA79D]" />Contact</p>
            </Reveal>
            <Reveal delay={0.05}>
              <h2 className="font-serif text-[clamp(34px,4.8vw,64px)] leading-[1] tracking-[-0.02em] text-ink">
                Let's start a
                <span className="block italic text-[#6E665E]">conversation.</span>
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="mt-6 text-[15px] leading-[1.9] text-[#4E4945] max-w-[420px]">
                Whether you're exploring a home at GRAVO THE CREST or simply want to know more about our work, we're here to help.
              </p>
            </Reveal>

            <Reveal delay={0.15}>
              <div className="mt-10 space-y-6">
                <div>
                  <p className="text-[10px] font-semibold tracking-[0.18em] uppercase text-stone mb-2">Office</p>
                  <p className="flex items-start gap-3 text-[15px] leading-[1.8] text-[#4E4945]">
                    <MapPin className="h-4 w-4 mt-1 text-stone shrink-0" strokeWidth={1.5} />
                    <span>{brand.company.address.line1},<br />{brand.company.address.line2},<br />{brand.company.address.city}, {brand.company.address.state}, {brand.company.address.country}</span>
                  </p>
                </div>
                <div>
                  <p className="text-[10px] font-semibold tracking-[0.18em] uppercase text-stone mb-2">Phone</p>
                  <a href={`tel:${brand.company.phone}`} className="inline-flex items-center gap-3 text-[18px] font-serif text-ink hover:text-stone transition-colors">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-ivory border border-[#D9D1C7]"><Phone className="h-4 w-4" strokeWidth={1.5} /></span>
                    {brand.company.phoneDisplay}
                  </a>
                </div>
                <div className="pt-2 flex flex-wrap gap-3">
                  <a href={`tel:${brand.company.phone}`} className="inline-flex items-center gap-2 rounded-full bg-ink text-white px-5 py-3 text-[13px] font-medium hover:bg-[#33302D] transition-colors">
                    <Phone className="h-4 w-4" /> Call Now
                  </a>
                  <a href={`https://wa.me/${brand.company.whatsapp}?text=${encodeURIComponent('Hello GRAVO BUILDCON, I would like to know more about your projects.')}`} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-[#BFB6AB] text-ink px-5 py-3 text-[13px] font-medium hover:bg-ivory transition-colors">
                    <MessageCircle className="h-4 w-4" /> WhatsApp
                  </a>
                </div>
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-6 lg:col-start-7">
            <Reveal delay={0.1}>
              <form onSubmit={onSubmit} className="bg-[#FBF8F5] border border-[#D9D1C7] rounded-[8px] p-6 sm:p-8 md:p-10 shadow-soft" noValidate>
                <div className="mb-8">
                  <p className="font-serif text-[28px] text-ink leading-[1.1]">Send an enquiry</p>
                  <p className="mt-2 text-[13px] text-stone leading-relaxed">Share your details and we'll connect with you on WhatsApp.</p>
                </div>

                {status === 'success' && (
                  <div className="mb-6 flex items-start gap-3 p-4 rounded-[6px] bg-[#EEF5F0] border border-[#CFE2D5] text-[#2F5E3A]">
                    <CheckCircle2 className="h-5 w-5 mt-0.5 shrink-0" />
                    <div>
                      <p className="text-[14px] font-medium">Your enquiry is ready on WhatsApp.</p>
                      <p className="mt-1 text-[12px] leading-[1.7] text-[#3E6A4A]">Please press <strong>Send</strong> in WhatsApp to complete your enquiry.</p>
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
                  <div className="sm:col-span-2">
                    <label htmlFor="interest" className="field-label">I am interested in <span className="text-[#B86A5B]">*</span></label>
                    <select id="interest" name="interest" className={`field ${errors.interest ? 'error' : ''}`} value={data.interest} onChange={onChange}>
                      <option value="">Select an option</option>
                      <option value="GRAVO THE CREST - 2 BHK">GRAVO THE CREST — 2 BHK</option>
                      <option value="GRAVO THE CREST - 3 BHK">GRAVO THE CREST — 3 BHK</option>
                      <option value="General enquiry">General enquiry</option>
                    </select>
                    {errors.interest && <p className="field-error">{errors.interest}</p>}
                  </div>
                  <div className="sm:col-span-2">
                    <label htmlFor="message" className="field-label">Message <span className="text-[#B86A5B]">*</span></label>
                    <textarea id="message" name="message" className={`field ${errors.message ? 'error' : ''}`} placeholder="How can we help you?" value={data.message} onChange={onChange} rows={4} />
                    {errors.message && <p className="field-error">{errors.message}</p>}
                  </div>
                </div>

                <button type="submit" className="mt-7 w-full inline-flex items-center justify-center gap-2 rounded-[4px] bg-ink text-white px-6 py-4 text-[13px] font-semibold tracking-[0.02em] hover:bg-[#33302D] transition-colors duration-300">
                  Send Enquiry
                  <ArrowUpRight className="h-4 w-4" />
                </button>
                <p className="mt-4 text-[11px] leading-[1.7] text-stone text-center">
                  By submitting, your enquiry details will be shared via WhatsApp to GRAVO BUILDCON.
                </p>
              </form>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}
