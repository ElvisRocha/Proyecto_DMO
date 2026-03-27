export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-[#141210]">
      <div className="max-w-[1400px] mx-auto px-6 md:px-10 py-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">

        {/* Logo + tagline */}
        <div className="flex items-center gap-3">
          <span className="w-5 h-5 rounded-full iridescent-strip opacity-80 flex-shrink-0" />
          <div>
            <p className="text-sm font-semibold text-[#f0ede8] tracking-tight leading-none">LumiDome</p>
            <p className="text-[10px] text-[#3a3028] tracking-[0.15em] uppercase mt-0.5">Arquitectura de cristal habitable</p>
          </div>
        </div>

        {/* Links */}
        <nav className="flex flex-wrap gap-x-8 gap-y-2">
          {['#concepto', '#modelos', '#caracteristicas', '#galeria', '#contacto'].map((href) => (
            <a
              key={href}
              href={href}
              className="text-xs text-[#3a3028] hover:text-[#a89880] transition-colors capitalize tracking-wide"
            >
              {href.replace('#', '')}
            </a>
          ))}
        </nav>

        {/* Copyright */}
        <p className="text-[11px] text-[#2a2218]">
          &copy; {year} LumiDome. Todos los derechos reservados.
        </p>
      </div>
    </footer>
  )
}
