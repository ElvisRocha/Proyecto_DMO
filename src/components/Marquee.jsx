const items = [
  'Policarbonato UV',
  'Estructura de aluminio',
  'Paneles solares opcionales',
  'Tiras LED iridiscentes',
  'Vista panorámica 360°',
  'Glamping de lujo',
  'Personalizable',
  'Resistente a la intemperie',
  'Aislamiento térmico',
  'Diseño modular',
]

export default function Marquee() {
  return (
    <div className="relative py-5 overflow-hidden border-y border-[#1e1a14]">
      <div className="flex animate-marquee whitespace-nowrap gap-0 will-change-transform">
        {[...items, ...items].map((item, i) => (
          <span key={i} className="inline-flex items-center gap-4 px-6 text-[11px] tracking-[0.2em] uppercase font-medium">
            <span className="text-[#a89880]">{item}</span>
            <span className="w-1 h-1 rounded-full bg-[#a07c50] flex-shrink-0" />
          </span>
        ))}
      </div>
    </div>
  )
}
