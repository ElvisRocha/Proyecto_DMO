import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Sun, Zap, Maximize2 } from 'lucide-react'

gsap.registerPlugin(ScrollTrigger)

const models = [
  {
    id: 'aurora',
    name: 'Aurora',
    subtitle: 'Domo compacto de experiencia',
    dims: '5 × 3.5 m',
    area: '17.5 m²',
    height: '2.8 m',
    image: 'https://picsum.photos/seed/aurora-dome/800/600',
    features: ['Cama matrimonial', 'Iluminación LED iridiscente', 'AC integrado', 'Suelo radiante'],
    tag: 'Más popular',
    accent: '#63b9b2',
  },
  {
    id: 'solaris',
    name: 'Solaris',
    subtitle: 'Suite de lujo con panel solar',
    dims: '7 × 4.5 m',
    area: '31.5 m²',
    height: '3.2 m',
    image: 'https://picsum.photos/seed/solaris-dome/800/600',
    features: ['Dormitorio + sala', 'Panel solar 400W', 'Bañera exenta', 'Cocina compacta'],
    tag: 'Premium',
    accent: '#d4b483',
  },
  {
    id: 'terra',
    name: 'Terra',
    subtitle: 'Residencia domo gran formato',
    dims: '10 × 6 m',
    area: '60 m²',
    height: '3.8 m',
    image: 'https://picsum.photos/seed/terra-dome/800/600',
    features: ['2 dormitorios', 'Sala + comedor', 'Doble panel solar 800W', 'Terraza integrada'],
    tag: 'Residencial',
    accent: '#a07c50',
  },
]

export default function Models() {
  const sectionRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.model-card',
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: 0.9,
          ease: 'power3.out',
          stagger: 0.15,
          scrollTrigger: {
            trigger: '.models-grid',
            start: 'top 75%',
          },
        }
      )
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section id="modelos" ref={sectionRef} className="py-28 md:py-36">
      <div className="max-w-[1400px] mx-auto px-6 md:px-10">

        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-16">
          <div>
            <p className="text-xs font-medium tracking-[0.25em] uppercase text-[#a07c50] mb-4">
              Colección
            </p>
            <h2 className="text-4xl md:text-5xl font-bold tracking-tighter leading-tight text-[#f0ede8]">
              Tres modelos,<br />una visión
            </h2>
          </div>
          <p className="text-[#8a7d6e] max-w-[40ch] font-light leading-relaxed text-sm md:text-right">
            Cada modelo se personaliza con acabados, tiras LED, paneles solares y
            mobiliario. Todos incluyen estructura de aluminio y policarbonato UV certificado.
          </p>
        </div>

        {/* Grid — asymmetric: 2fr 1fr 1fr on large */}
        <div className="models-grid grid grid-cols-1 md:grid-cols-2 xl:grid-cols-[2fr_1fr_1fr] gap-5">
          {models.map((m, i) => (
            <div
              key={m.id}
              className={`model-card opacity-0 group relative rounded-3xl overflow-hidden cursor-pointer
                ${i === 0 ? 'md:row-span-1 xl:row-span-1' : ''}`}
              style={{ minHeight: i === 0 ? '560px' : '420px' }}
            >
              {/* Image */}
              <img
                src={m.image}
                alt={`Domo ${m.name}`}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />

              {/* Gradient overlay */}
              <div
                className="absolute inset-0 transition-opacity duration-500"
                style={{
                  background: `linear-gradient(to top, rgba(12,11,9,0.92) 0%, rgba(12,11,9,0.3) 55%, transparent 100%)`,
                }}
              />

              {/* Iridescent left strip */}
              <div
                className="absolute left-5 top-5 bottom-5 w-[2px] rounded-full opacity-60 transition-opacity duration-300 group-hover:opacity-100"
                style={{
                  background: `linear-gradient(to bottom, ${m.accent}, transparent, ${m.accent})`,
                }}
              />

              {/* Tag */}
              <div className="absolute top-5 right-5">
                <span
                  className="text-[10px] font-semibold tracking-[0.18em] uppercase px-3 py-1.5 rounded-full"
                  style={{
                    background: `${m.accent}20`,
                    border: `1px solid ${m.accent}40`,
                    color: m.accent,
                  }}
                >
                  {m.tag}
                </span>
              </div>

              {/* Content */}
              <div className="absolute bottom-0 left-0 right-0 p-7">
                <p className="text-[11px] tracking-[0.2em] uppercase font-medium mb-1" style={{ color: m.accent }}>
                  {m.subtitle}
                </p>
                <h3 className="text-3xl font-bold tracking-tight text-[#f0ede8] mb-3">{m.name}</h3>

                <div className="flex gap-4 mb-5">
                  <span className="flex items-center gap-1.5 text-xs text-[#8a7d6e]">
                    <Maximize2 size={12} strokeWidth={1.5} />
                    {m.area}
                  </span>
                  <span className="flex items-center gap-1.5 text-xs text-[#8a7d6e]">
                    <Zap size={12} strokeWidth={1.5} />
                    {m.dims}
                  </span>
                </div>

                {/* Features — appear on hover */}
                <ul
                  className="flex flex-col gap-1.5 overflow-hidden transition-all duration-400 max-h-0 group-hover:max-h-40"
                >
                  {m.features.map((f) => (
                    <li key={f} className="flex items-center gap-2 text-xs text-[#a89880]">
                      <span className="w-1 h-1 rounded-full flex-shrink-0" style={{ background: m.accent }} />
                      {f}
                    </li>
                  ))}
                </ul>

                <a
                  href="#contacto"
                  className="mt-5 inline-flex items-center gap-2 text-xs font-semibold tracking-wide uppercase
                    transition-all duration-300 opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0"
                  style={{ color: m.accent }}
                >
                  Solicitar cotización
                  <span className="text-base leading-none">→</span>
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
