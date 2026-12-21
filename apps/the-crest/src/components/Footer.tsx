import { ArrowUpRight, Phone, MapPin } from 'lucide-react'
import { brand } from '../config'

const nav = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Residences', href: '#residences' },
  { label: 'Amenities', href: '#amenities' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Contact', href: '#contact' },
]

export function Footer() {
  const go = (href: string) => {
    const el = document.querySelector(href)
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <footer id="contact" className="bg-[#1A1816] text-[#EAE5DF]">
      <div className="container-wide py-14 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-8">
          {/* Brand */}
          <div className="md:col-span-4">
            <div className="flex items-center gap-3 mb-5">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/25 text-[#F3EEEA] font-serif text-xl leading-none">
                G
              </span>
              <div>
                <p className="text-[13px] font-semibold tracking-[0.24em] uppercase text-[#F3EEEA]">Gravo</p>
                <p className="text-[9px] tracking-[0.2em] uppercase text-[#A9A29A] mt-0.5">Buildcon</p>
              </div>
            </div>
            <p className="font-serif text-[30px] leading-[1.1] text-[#F3EEEA]">
              Gravo <span className="italic text-[#D8CFC3]">The Crest</span>
            </p>
            <p className="mt-2 text-[11px] tracking-[0.2em] uppercase text-[#A9A29A]">Creating Legacies</p>
            <p className="mt-6 text-[14px] leading-[1.85] text-[#BEB7AE] max-w-[320px]">
              A contemporary residential address offering premium 2 &amp; 3 BHK residences, by Gravo Buildcon India Private Limited.
            </p>
          </div>

          {/* Navigation */}
          <div className="md:col-span-2 md:col-start-6">
            <p className="text-[10px] font-semibold tracking-[0.2em] uppercase text-[#A9A29A] mb-5">Navigation</p>
            <ul className="space-y-3">
              {nav.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    onClick={(e) => { e.preventDefault(); go(l.href) }}
                    className="text-[14px] text-[#D6D0C9] hover:text-white transition-colors"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Project */}
          <div className="md:col-span-2">
            <p className="text-[10px] font-semibold tracking-[0.2em] uppercase text-[#A9A29A] mb-5">The Project</p>
            <ul className="space-y-3 text-[14px] text-[#D6D0C9]">
              <li><span className="text-[#A9A29A]">2 &amp; 3 BHK</span> Residences</li>
              <li><span className="text-[#A9A29A]">G+4</span> &bull; 1 Tower</li>
              <li><span className="text-[#A9A29A]">From</span> ₹65 Lakhs onwards</li>
              <li className="pt-2">
                <a
                  href={brand.links.corporate}
                  className="inline-flex items-center gap-2 text-[#F0EBE6] hover:text-white transition-colors border-b border-white/20 pb-0.5"
                >
                  Gravo Buildcon
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div className="md:col-span-3">
            <p className="text-[10px] font-semibold tracking-[0.2em] uppercase text-[#A9A29A] mb-5">Contact</p>
            <div className="space-y-4 text-[14px] text-[#D6D0C9]">
              <p className="flex items-start gap-3">
                <MapPin className="h-4 w-4 mt-0.5 text-[#A9A29A] shrink-0" strokeWidth={1.5} />
                <span className="leading-[1.75]">
                  {brand.company.address.line1},<br />
                  {brand.company.address.line2},<br />
                  {brand.company.address.city}, {brand.company.address.state}
                </span>
              </p>
              <p className="flex items-center gap-3">
                <Phone className="h-4 w-4 text-[#A9A29A] shrink-0" strokeWidth={1.5} />
                <a href={`tel:${brand.company.phone}`} className="hover:text-white transition-colors">{brand.company.phoneDisplay}</a>
              </p>
              <div className="pt-2 flex flex-wrap gap-3">
                <a
                  href={`tel:${brand.company.phone}`}
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-white/25 px-4 py-2.5 text-[12px] text-[#F0EBE6] hover:bg-white hover:text-ink transition-all"
                >
                  Call Now
                </a>
                <a
                  href={`https://wa.me/${brand.company.whatsapp}?text=${encodeURIComponent('Hello, I am interested in GRAVO THE CREST. Please share more details.')}`}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-white/25 px-4 py-2.5 text-[12px] text-[#F0EBE6] hover:bg-white hover:text-ink transition-all"
                >
                  WhatsApp
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <p className="text-[12px] text-[#9A948D]">
            &copy; {new Date().getFullYear()} {brand.company.name}. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-[12px] text-[#9A948D]">
            <span className="hover:text-[#D6D0C9] transition-colors cursor-default" title="Policy page to be added">Privacy Policy</span>
            <span className="hover:text-[#D6D0C9] transition-colors cursor-default" title="Policy page to be added">Terms &amp; Conditions</span>
            <span className="text-[#7F7972]">RERA: {brand.project.reraNumber}</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
