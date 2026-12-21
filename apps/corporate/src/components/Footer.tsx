import { ArrowUpRight, Phone, MapPin } from 'lucide-react'
import { brand } from '../config'

const nav = [
  { label: 'Home', href: '#home' },
  { label: 'About Us', href: '#about' },
  { label: 'Our Projects', href: '#projects' },
  { label: 'Our Vision', href: '#vision' },
  { label: 'Contact', href: '#contact' },
]

export function Footer() {
  const go = (href: string) => {
    const el = document.querySelector(href)
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <footer className="bg-[#1A1816] text-[#EAE5DF]">
      <div className="container-wide py-14 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-8">
          <div className="md:col-span-4">
            <div className="flex items-center gap-3 mb-5">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/25 text-[#F3EEEA] font-serif text-xl leading-none">G</span>
              <div>
                <p className="text-[13px] font-semibold tracking-[0.24em] uppercase text-[#F3EEEA]">Gravo</p>
                <p className="text-[9px] tracking-[0.2em] uppercase text-[#A9A29A] mt-0.5">Buildcon</p>
              </div>
            </div>
            <p className="font-serif text-[28px] leading-[1.15] text-[#F3EEEA] max-w-[320px]">
              Building spaces <span className="italic text-[#D8CFC3]">that endure.</span>
            </p>
            <p className="mt-5 text-[14px] leading-[1.85] text-[#BEB7AE] max-w-[320px]">
              GRAVO BUILDCON INDIA PRIVATE LIMITED &mdash; contemporary real estate development shaped by thoughtful planning and modern living.
            </p>
          </div>

          <div className="md:col-span-2 md:col-start-6">
            <p className="text-[10px] font-semibold tracking-[0.2em] uppercase text-[#A9A29A] mb-5">Navigation</p>
            <ul className="space-y-3">
              {nav.map((l) => (
                <li key={l.href}>
                  <a href={l.href} onClick={(e) => { e.preventDefault(); go(l.href) }} className="text-[14px] text-[#D6D0C9] hover:text-white transition-colors">{l.label}</a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-2">
            <p className="text-[10px] font-semibold tracking-[0.2em] uppercase text-[#A9A29A] mb-5">Projects</p>
            <ul className="space-y-3 text-[14px] text-[#D6D0C9]">
              {brand.projects.map((p) => (
                <li key={p.slug}>
                  <a href={p.projectUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 hover:text-white transition-colors">
                    {p.name.replace('GRAVO ', '')}
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </li>
              ))}
              <li className="pt-2 text-[#A9A29A] text-[13px]">More coming soon</li>
            </ul>
          </div>

          <div className="md:col-span-3">
            <p className="text-[10px] font-semibold tracking-[0.2em] uppercase text-[#A9A29A] mb-5">Contact</p>
            <div className="space-y-4 text-[14px] text-[#D6D0C9]">
              <p className="flex items-start gap-3">
                <MapPin className="h-4 w-4 mt-0.5 text-[#A9A29A] shrink-0" strokeWidth={1.5} />
                <span className="leading-[1.75]">{brand.company.address.line1},<br />{brand.company.address.line2},<br />{brand.company.address.city}, {brand.company.address.state}</span>
              </p>
              <p className="flex items-center gap-3">
                <Phone className="h-4 w-4 text-[#A9A29A] shrink-0" strokeWidth={1.5} />
                <a href={`tel:${brand.company.phone}`} className="hover:text-white transition-colors">{brand.company.phoneDisplay}</a>
              </p>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <p className="text-[12px] text-[#9A948D]">&copy; {new Date().getFullYear()} {brand.company.name}. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-[12px] text-[#9A948D]">
            <span className="hover:text-[#D6D0C9] transition-colors cursor-default" title="Policy page to be added">Privacy Policy</span>
            <span className="hover:text-[#D6D0C9] transition-colors cursor-default" title="Policy page to be added">Terms &amp; Conditions</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
