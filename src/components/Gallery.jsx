import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { X, ChevronLeft, ChevronRight } from 'lucide-react'

gsap.registerPlugin(ScrollTrigger)

const images = [
  { src: 'https://picsum.photos/seed/dome-aerial/900/700', label: 'Vista aérea — Domo Aurora' },
  { src: 'https://picsum.photos/seed/dome-interior/700/900', label: 'Interior — Suite Solaris' },
  { src: 'https://picsum.photos/seed/dome-sunset/900/600', label: 'Atardecer — Emplazamiento natural' },
  { src: 'https://picsum.photos/seed/dome-pool/800/600', label: 'Domo Terra — junto a piscina' },
  { src: 'https://picsum.photos/seed/dome-night/600/800', label: 'Iluminación nocturna LED' },
  { src: 'https://picsum.photos/seed/dome-detail/800/700', label: 'Detalle estructura aluminio' },
  { src: 'https://picsum.photos/seed/dome-bedroom/900/700', label: 'Dormitorio — transparencia total' },
]

export default function Gallery() {
  const sectionRef = useRef(null)
  const [active, setActive] = useState(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.gallery-item',
        { opacity: 0, scale: 0.96 },
        {
          opacity: 1,
          scale: 1,
          duration: 0.8,
          ease: 'power3.out',
          stagger: 0.08,
          scrollTrigger: {
            trigger: '.gallery-grid',
            start: 'top 78%',
          },
        }
      )
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  // Lightbox keyboard nav
  useEffect(() => {
    if (active === null) return
    const handler = (e) => {
      if (e.key === 'Escape') setActive(null)
      if (e.key === 'ArrowRight') setActive((p) => (p + 1) % images.length)
      if (e.key === 'ArrowLeft') setActive((p) => (p - 1 + images.length) % images.length)
    }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [active])

  return (
    <section id="galeria" ref={sectionRef} className="py-28 md:py-36">
      <div className="max-w-[1400px] mx-auto px-6 md:px-10">

        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-14">
          <div>
            <p className="text-xs font-medium tracking-[0.25em] uppercase text-[#a07c50] mb-4">
              Galería
            </p>
            <h2 className="text-4xl md:text-5xl font-bold tracking-tighter leading-tight text-[#f0ede8]">
              Ver para creer
            </h2>
          </div>
          <p className="text-[#8a7d6e] text-sm font-light max-w-[38ch]">
            Haz clic en cualquier imagen para ampliarla.
          </p>
        </div>

        {/* Masonry-style asymmetric grid */}
        <div className="gallery-grid grid grid-cols-2 md:grid-cols-4 gap-3 auto-rows-[180px] md:auto-rows-[200px]">
          {images.map((img, i) => (
            <div
              key={i}
              onClick={() => setActive(i)}
              className={`gallery-item opacity-0 relative rounded-2xl overflow-hidden cursor-pointer group
                ${i === 0 ? 'col-span-2 row-span-2' : ''}
                ${i === 3 ? 'col-span-2' : ''}
                ${i === 4 ? 'row-span-2' : ''}
              `}
            >
              <img
                src={img.src}
                alt={img.label}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                loading="lazy"
              />
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4"
                style={{ background: 'linear-gradient(to top, rgba(12,11,9,0.75) 0%, transparent 60%)' }}
              >
                <span className="text-xs font-medium text-[#f0ede8]">{img.label}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {active !== null && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center"
          style={{ background: 'rgba(6,5,4,0.95)', backdropFilter: 'blur(12px)' }}
          onClick={() => setActive(null)}
        >
          <button
            className="absolute top-5 right-5 text-[#a89880] hover:text-[#f0ede8] transition-colors"
            onClick={() => setActive(null)}
            aria-label="Cerrar"
          >
            <X size={24} strokeWidth={1.5} />
          </button>
          <button
            className="absolute left-5 top-1/2 -translate-y-1/2 text-[#a89880] hover:text-[#f0ede8] transition-colors"
            onClick={(e) => { e.stopPropagation(); setActive((p) => (p - 1 + images.length) % images.length) }}
            aria-label="Anterior"
          >
            <ChevronLeft size={32} strokeWidth={1.5} />
          </button>
          <button
            className="absolute right-5 top-1/2 -translate-y-1/2 text-[#a89880] hover:text-[#f0ede8] transition-colors"
            onClick={(e) => { e.stopPropagation(); setActive((p) => (p + 1) % images.length) }}
            aria-label="Siguiente"
          >
            <ChevronRight size={32} strokeWidth={1.5} />
          </button>

          <div
            className="max-w-4xl w-full mx-10"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={images[active].src}
              alt={images[active].label}
              className="w-full max-h-[80vh] object-contain rounded-2xl"
            />
            <p className="text-center text-sm text-[#a89880] mt-4">{images[active].label}</p>
          </div>
        </div>
      )}
    </section>
  )
}
