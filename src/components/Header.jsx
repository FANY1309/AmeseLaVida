import { useEffect, useState } from 'react'
import { ArrowRight, Menu, X } from 'lucide-react'
import Logo from './Logo'

const links = [
  ['Quiénes somos', '#quienes-somos'],
  ['Qué hacemos', '#que-hacemos'],
  ['Metodología', '#metodologia'],
  ['Actividades', '#actividades'],
  ['Colabora', '#colabora'],
]

export default function Header() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${scrolled ? 'bg-cream/95 shadow-sm backdrop-blur-xl' : 'bg-cream/85 backdrop-blur-md'}`}>
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 sm:px-8">
        <Logo />
        <nav className="hidden items-center gap-7 lg:flex" aria-label="Navegación principal">
          {links.map(([label, href]) => (
            <a key={href} href={href} className="text-sm font-bold text-forest-900 transition-colors hover:text-coral-600">
              {label}
            </a>
          ))}
          <a href="#contacto" className="inline-flex items-center gap-2 rounded-full bg-forest-900 px-5 py-3 text-sm font-bold text-white transition hover:bg-forest-700">
            Contacto <ArrowRight size={16} />
          </a>
        </nav>
        <button
          className="grid h-11 w-11 place-items-center rounded-full bg-white text-forest-900 shadow-sm lg:hidden"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>
      {open && (
        <nav className="border-t border-forest-900/10 bg-cream px-5 pb-6 pt-3 lg:hidden" aria-label="Navegación móvil">
          {links.map(([label, href]) => (
            <a key={href} href={href} onClick={() => setOpen(false)} className="block border-b border-forest-900/10 py-4 font-bold text-forest-900">
              {label}
            </a>
          ))}
          <a href="#contacto" onClick={() => setOpen(false)} className="mt-5 flex items-center justify-center gap-2 rounded-full bg-forest-900 px-5 py-3 font-bold text-white">
            Contacto <ArrowRight size={16} />
          </a>
        </nav>
      )}
    </header>
  )
}
