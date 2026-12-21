import { useState } from 'react'
import { ShieldCheck, X, ZoomIn, FileCheck } from 'lucide-react'
import { Reveal } from './Reveal'
import { brand } from '../config'

export function Rera() {
  const p = brand.project
  const [zoom, setZoom] = useState(false)
  const qr = brand.assets.reraQr

  return (
    <section id="rera" className="bg-sand pt-16 sm:pt-20 pb-10">
      <div className="container-wide">
        <Reveal>
          <div className="bg-[#FBF8F5] border border-[#D6CDC2] rounded-[8px] overflow-hidden shadow-soft">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-0">
              {/* Left: details */}
              <div className="lg:col-span-8 p-6 sm:p-8 md:p-10">
                <div className="flex items-start gap-4 mb-8">
                  <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-ivory border border-[#D9D1C7] text-ink shrink-0">
                    <ShieldCheck className="h-5 w-5" strokeWidth={1.5} />
                  </span>
                  <div>
                    <p className="text-[10px] font-semibold tracking-[0.22em] uppercase text-stone mb-2">RERA Registration</p>
                    <h2 className="font-serif text-[30px] sm:text-[36px] leading-[1.1] text-ink">
                      Transparently registered.
                    </h2>
                    <p className="mt-3 text-[14px] leading-[1.8] text-[#4E4945] max-w-[640px]">
                      GRAVO THE CREST is registered under the Real Estate (Regulation and Development) Act. Project details are provided below for reference and verification.
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-5">
                  <div className="sm:col-span-2 pb-5 border-b border-[#E3DBD0]">
                    <p className="text-[10px] font-semibold tracking-[0.16em] uppercase text-stone mb-1.5">Project Name</p>
                    <p className="font-serif text-[24px] text-ink">{p.name}</p>
                    <p className="mt-1 text-[12px] text-stone">{p.developer}</p>
                  </div>
                  <div>
                    <p className="text-[10px] font-semibold tracking-[0.16em] uppercase text-stone mb-1.5">RERA Registration Number</p>
                    <p className="text-[14px] sm:text-[15px] font-mono text-ink tracking-[0.01em] break-all">{p.reraNumber}</p>
                  </div>
                  <div>
                    <p className="text-[10px] font-semibold tracking-[0.16em] uppercase text-stone mb-1.5">Registration Date</p>
                    <p className="text-[15px] text-ink">{p.reraRegistrationDate}</p>
                  </div>
                  <div>
                    <p className="text-[10px] font-semibold tracking-[0.16em] uppercase text-stone mb-1.5">Project End Date</p>
                    <p className="text-[15px] text-ink">{p.projectEndDate}</p>
                  </div>
                  <div>
                    <p className="text-[10px] font-semibold tracking-[0.16em] uppercase text-stone mb-1.5">Tower Count</p>
                    <p className="text-[15px] text-ink">{p.towerCount}</p>
                  </div>
                  <div>
                    <p className="text-[10px] font-semibold tracking-[0.16em] uppercase text-stone mb-1.5">Building Structure</p>
                    <p className="text-[15px] text-ink">{p.buildingStructure}</p>
                  </div>
                </div>

                <p className="mt-8 text-[11px] leading-[1.75] text-stone max-w-[700px]">
                  For official verification, please refer to the Bihar RERA portal. The QR code shown here links to the official project registration details when scanned.
                </p>
              </div>

              {/* Right: QR */}
              <div className="lg:col-span-4 bg-ivory border-t lg:border-t-0 lg:border-l border-[#DDD5CA] p-6 sm:p-8 md:p-10 flex flex-col items-center justify-center text-center">
                <p className="text-[10px] font-semibold tracking-[0.22em] uppercase text-stone mb-5">Scan for RERA Details</p>
                <div className="bg-white p-4 rounded-[6px] border border-[#DCD4C9] shadow-sm inline-block">
                  {qr ? (
                    <button
                      onClick={() => setZoom(true)}
                      className="relative block group cursor-zoom-in"
                      aria-label="Enlarge RERA QR code"
                    >
                      <img
                        src={qr}
                        alt="Official GRAVO THE CREST RERA registration QR code"
                        className="w-[180px] h-[180px] sm:w-[200px] sm:h-[200px] object-contain"
                        style={{ imageRendering: 'pixelated' }}
                      />
                      <span className="absolute inset-0 flex items-center justify-center bg-black/0 group-hover:bg-black/5 transition-colors rounded-[2px]">
                        <span className="opacity-0 group-hover:opacity-100 transition-opacity inline-flex items-center gap-1.5 bg-white/95 text-ink text-[10px] font-medium tracking-[0.06em] px-3 py-1.5 rounded-full shadow-sm">
                          <ZoomIn className="h-3 w-3" /> Enlarge
                        </span>
                      </span>
                    </button>
                  ) : (
                    <div className="w-[180px] h-[180px] sm:w-[200px] sm:h-[200px] border border-dashed border-[#D2C9BE] bg-[#FAF8F5] flex flex-col items-center justify-center p-4 text-center">
                      <FileCheck className="h-7 w-7 text-[#B5ACA2] mb-3" strokeWidth={1.2} />
                      <p className="text-[11px] font-medium text-stone leading-snug">Official RERA QR</p>
                      <p className="mt-1 text-[10px] text-[#A29A90] leading-relaxed">The exact client-supplied QR will be placed here.</p>
                    </div>
                  )}
                </div>
                <p className="mt-5 text-[12px] text-ink font-medium">GRAVO THE CREST</p>
                <p className="mt-1 text-[10px] tracking-[0.08em] text-stone font-mono break-all max-w-[240px]">{p.reraNumber}</p>
                {qr && (
                  <p className="mt-4 text-[10px] text-[#A29A90]">Click QR to enlarge</p>
                )}
              </div>
            </div>
          </div>
        </Reveal>
      </div>

      {/* QR Zoom modal (uses the exact same image asset) */}
      {zoom && qr && (
        <div
          className="fixed inset-0 z-[90] bg-black/80 flex items-center justify-center p-6"
          role="dialog"
          aria-modal="true"
          aria-label="RERA QR code enlarged"
          onClick={() => setZoom(false)}
        >
          <button
            onClick={() => setZoom(false)}
            className="absolute top-5 right-5 h-11 w-11 inline-flex items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors"
            aria-label="Close"
          >
            <X className="h-5 w-5" />
          </button>
          <div className="bg-white p-6 sm:p-8 rounded-[8px] max-w-[90vw]" onClick={(e) => e.stopPropagation()}>
            <img
              src={qr}
              alt="Official GRAVO THE CREST RERA registration QR code"
              className="w-[min(70vw,420px)] h-auto object-contain"
              style={{ imageRendering: 'pixelated' }}
            />
            <p className="mt-4 text-center text-[11px] text-stone font-mono">{p.reraNumber}</p>
          </div>
        </div>
      )}
    </section>
  )
}
