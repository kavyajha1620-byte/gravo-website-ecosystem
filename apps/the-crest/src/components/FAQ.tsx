import { useState } from 'react'
import { Plus, Minus } from 'lucide-react'
import { Reveal } from './Reveal'
import { brand } from '../config'

const faqs = [
  {
    q: 'What configurations are available at GRAVO THE CREST?',
    a: 'GRAVO THE CREST offers premium 2 BHK and 3 BHK residential apartments, thoughtfully planned for comfortable modern living.',
  },
  {
    q: 'What is the starting price?',
    a: 'Residences at GRAVO THE CREST start at ₹65 Lakhs onwards. For detailed pricing and availability, please enquire with our team.',
  },
  {
    q: 'What is the project status?',
    a: 'GRAVO THE CREST is currently under construction.',
  },
  {
    q: 'What amenities are available?',
    a: 'The project includes Parking, Gym, Community Hall, Reception Waiting Area, Green Area, Terrace, and Lift.',
  },
  {
    q: 'How can I arrange a site visit?',
    a: `You can book a site visit through the enquiry form on this website, call us at ${brand.company.phoneDisplay}, or message us on WhatsApp. Our team will confirm your visit.`,
  },
  {
    q: 'What is the RERA registration number?',
    a: `The RERA registration number for GRAVO THE CREST is ${brand.project.reraNumber} (Registration Date: ${brand.project.reraRegistrationDate}).`,
  },
  {
    q: 'How many towers are there?',
    a: 'GRAVO THE CREST comprises 1 tower.',
  },
  {
    q: 'What is the building structure?',
    a: 'The building structure is G+4.',
  },
]

export function FAQ() {
  const [open, setOpen] = useState<number | null>(0)

  return (
    <section id="faq" className="bg-ivory section-pad">
      <div className="container-wide">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8">
          <div className="lg:col-span-4">
            <Reveal>
              <p className="label flex items-center gap-4 mb-6">
                <span className="inline-block h-px w-8 bg-[#AFA79D]" />
                Frequently Asked
              </p>
            </Reveal>
            <Reveal delay={0.05}>
              <h2 className="font-serif text-[clamp(34px,4.5vw,60px)] leading-[1] tracking-[-0.02em] text-ink">
                Good to
                <span className="block italic text-[#6E665E]">know.</span>
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="mt-6 text-[15px] leading-[1.9] text-[#4E4945] max-w-[340px]">
                A few helpful answers about GRAVO THE CREST. For anything more, our team is happy to assist.
              </p>
            </Reveal>
            <Reveal delay={0.15}>
              <a
                href={`tel:${brand.company.phone}`}
                className="mt-8 inline-flex items-center gap-2 text-[13px] font-medium text-ink border-b border-ink/30 pb-0.5 hover:border-ink transition-colors"
              >
                Speak with our team
              </a>
            </Reveal>
          </div>

          <div className="lg:col-span-7 lg:col-start-6">
            <div className="border-t border-[#D8D0C5]">
              {faqs.map((item, i) => {
                const isOpen = open === i
                return (
                  <Reveal key={item.q} delay={Math.min(i * 0.03, 0.2)}>
                    <div className="border-b border-[#D8D0C5]">
                      <button
                        className="w-full flex items-start justify-between gap-6 py-5 sm:py-6 text-left group"
                        onClick={() => setOpen(isOpen ? null : i)}
                        aria-expanded={isOpen}
                        aria-controls={`faq-panel-${i}`}
                        id={`faq-btn-${i}`}
                      >
                        <span className="font-serif text-[20px] sm:text-[24px] leading-[1.3] text-ink group-hover:text-[#4A4642] transition-colors pr-2">
                          {item.q}
                        </span>
                        <span className="mt-1 inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#D3CAC0] text-stone shrink-0 group-hover:border-[#AFA79D] transition-colors">
                          {isOpen ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                        </span>
                      </button>
                      <div
                        id={`faq-panel-${i}`}
                        role="region"
                        aria-labelledby={`faq-btn-${i}`}
                        className={`grid transition-all duration-300 ease-out ${isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}
                      >
                        <div className="overflow-hidden">
                          <p className="pb-6 pr-12 text-[14px] sm:text-[15px] leading-[1.9] text-[#4E4945] max-w-[680px]">
                            {item.a}
                          </p>
                        </div>
                      </div>
                    </div>
                  </Reveal>
                )
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
