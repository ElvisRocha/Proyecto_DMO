import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const table = [
  { spec: 'Material cubierta', aurora: 'Policarbonato 8 mm UV', solaris: 'Policarbonato 12 mm UV', terra: 'Policarbonato 16 mm UV' },
  { spec: 'Estructura', aurora: 'Aluminio 6061-T6', solaris: 'Aluminio 6061-T6', terra: 'Aluminio 6061-T6 reforzado' },
  { spec: 'Dimensiones (L×W)', aurora: '5 × 3.5 m', solaris: '7 × 4.5 m', terra: '10 × 6 m' },
  { spec: 'Altura interior máx.', aurora: '2.8 m', solaris: '3.2 m', terra: '3.8 m' },
  { spec: 'Panel solar', aurora: 'Opcional 200 W', solaris: '400 W incluido', terra: '800 W incluido' },
  { spec: 'Tiras LED RGBW', aurora: 'Incluido', solaris: 'Incluido pro', terra: 'Incluido pro' },
  { spec: 'Cubierta cenital', aurora: 'Manual', solaris: 'Motorizada', terra: 'Motorizada x2' },
  { spec: 'Resistencia viento', aurora: '90 km/h', solaris: '110 km/h', terra: '120 km/h' },
  { spec: 'Carga nieve', aurora: '70 kg/m²', solaris: '90 kg/m²', terra: '120 kg/m²' },
  { spec: 'Garantía', aurora: '10 años', solaris: '12 años', terra: '15 años' },
]

const colAccents = ['#63b9b2', '#d4b483', '#a07c50']

export default function Specs() {
  const sectionRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.specs-row',
        { opacity: 0, x: -20 },
        {
          opacity: 1,
          x: 0,
          duration: 0.5,
          ease: 'power2.out',
          stagger: 0.04,
          scrollTrigger: {
            trigger: '.specs-table',
            start: 'top 78%',
          },
        }
      )
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} className="py-28 md:py-36">
      <div className="max-w-[1400px] mx-auto px-6 md:px-10">

        <div className="mb-14">
          <p className="text-xs font-medium tracking-[0.25em] uppercase text-[#a07c50] mb-4">
            Especificaciones
          </p>
          <h2 className="text-4xl md:text-5xl font-bold tracking-tighter leading-tight text-[#f0ede8]">
            Tabla comparativa
          </h2>
        </div>

        <div className="specs-table overflow-x-auto">
          <table className="w-full min-w-[600px]">
            <thead>
              <tr>
                <th className="text-left py-4 pr-8 text-xs font-medium tracking-[0.2em] uppercase text-[#3a3028] w-[28%]">
                  Especificación
                </th>
                {['Aurora', 'Solaris', 'Terra'].map((name, i) => (
                  <th key={name} className="text-left py-4 px-4" style={{ color: colAccents[i] }}>
                    <span className="text-xs font-semibold tracking-[0.2em] uppercase">{name}</span>
                  </th>
                ))}
              </tr>
              <tr>
                <td colSpan={4}>
                  <div className="h-px bg-[#1e1a14]" />
                </td>
              </tr>
            </thead>
            <tbody>
              {table.map((row, i) => (
                <tr key={row.spec} className="specs-row opacity-0 group">
                  <td className="py-4 pr-8 text-xs font-medium text-[#5a5044] tracking-wide">
                    {row.spec}
                  </td>
                  {[row.aurora, row.solaris, row.terra].map((val, j) => (
                    <td key={j} className="py-4 px-4 text-sm text-[#a89880] group-hover:text-[#f0ede8] transition-colors duration-200">
                      {val}
                    </td>
                  ))}
                  {i < table.length - 1 && (
                    <td colSpan={4} className="p-0">
                      <div className="h-px bg-[#151210]" />
                    </td>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  )
}
