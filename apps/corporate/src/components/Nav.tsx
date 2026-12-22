import { useEffect, useState } from 'react'
import { Menu, X, ArrowUpRight } from 'lucide-react'
import { brand } from '../config'

const links = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Our Projects', href: '#projects' },
  { label: 'GRAVO THE CREST', href: brand.links.crest, external: true },
  { label: 'Contact', href: '#contact' },
] as const

export function Nav() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!open) return
    const onResize = () => { if (window.innerWidth >= 1024) setOpen(false) }
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [open])

  const go = (href: string) => {
    setOpen(false)
    const el = document.querySelector(href)
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <header className="fixed top-0 left-0 right-0 z-50 px-3 sm:px-5 md:px-8 pt-3 sm:pt-4">
      <div className="mx-auto w-full max-w-[1680px]">
        <div className={`flex items-center justify-between gap-4 rounded-[16px] border px-4 sm:px-6 md:px-7 py-3 transition-all duration-500 ${scrolled ? 'bg-[#1A1816]/72 backdrop-blur-xl border-white/10 shadow-[0_10px_40px_rgba(0,0,0,0.18)]' : 'bg-white/[0.08] backdrop-blur-md border-white/20'}`}>
          <a href="#home" onClick={(e) => { e.preventDefault(); go('#home') }} className="flex items-center gap-3 shrink-0" aria-label="Gravo Buildcon home">
            {brand.assets.gravoLogo ? (
              <img src={brand.assets.gravoLogo} alt="Gravo Buildcon" className="h-9 sm:h-10 w-auto brightness-0 invert opacity-95" />
            ) : (
              <div className="flex items-center gap-3">
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/45 bg-white/10 text-white font-serif text-lg leading-none">G</span>
                <span className="hidden sm:block text-white text-[13px] font-semibold tracking-[0.28em] uppercase">Gravo</span>
              </div>
            )}
          </a>

          <nav className="hidden lg:flex items-center gap-6 xl:gap-8" aria-label="Primary">
            {links.map((l) => (
              <a
                key={l.label}
                href={l.href}
                onClick={(e) => { if (!('external' in l)) { e.preventDefault(); go(l.href) } }}
                target={'external' in l ? '_blank' : undefined}
                rel={'external' in l ? 'noreferrer' : undefined}
                className="text-[13px] tracking-[0.03em] text-white/88 hover:text-white transition-colors relative group"
              >
                {l.label}
                <span className="absolute -bottom-1 left-0 h-px w-0 bg-white/80 transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <a href="#book-visit" onClick={(e) => { e.preventDefault(); go('#book-visit') }} className="hidden sm:inline-flex items-center gap-2 rounded-full border border-white/50 bg-white/6 px-5 py-2.5 text-[13px] font-medium text-white hover:bg-white hover:text-ink transition-all duration-300">
              <span>Book a Site Visit</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
            <button className="lg:hidden inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/30 text-white hover:bg-white/10 transition-colors" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} onClick={() => setOpen((v) => !v)}>
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        <div className={`lg:hidden overflow-hidden transition-all duration-300 ease-out ${open ? 'max-h-[440px] opacity-100 mt-3' : 'max-h-0 opacity-0 mt-0'}`}>
          <div className="rounded-[16px] border border-white/12 bg-[#1F1D1B]/82 backdrop-blur-xl px-5 py-5 shadow-[0_10px_40px_rgba(0,0,0,0.22)]">
            <nav className="flex flex-col" aria-label="Mobile">
              {links.map((l) => (
                <a
                  key={l.label}
                  href={l.href}
                  onClick={(e) => { if (!('external' in l)) { e.preventDefault(); go(l.href) } else { setOpen(false) } }}
                  target={'external' in l ? '_blank' : undefined}
                  rel={'external' in l ? 'noreferrer' : undefined}
                  className="py-3 text-[15px] text-white/90 hover:text-white border-b border-white/10 last:border-b-0"
                >
                  {l.label}
                </a>
              ))}
            </nav>
            <a href="#book-visit" onClick={(e) => { e.preventDefault(); go('#book-visit') }} className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full bg-white px-5 py-3 text-[14px] font-medium text-ink">
              <span>Book a Site Visit</span>
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>
    </header>
  )
}
