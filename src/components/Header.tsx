'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { usePathname } from 'next/navigation'
import { HiOutlineHome, HiOutlineHomeModern, HiOutlineCurrencyDollar, HiOutlineSquares2X2, HiOutlineChatBubbleBottomCenterText, HiOutlineClipboardDocumentList, HiBars3, HiXMark, HiOutlineChevronRight } from 'react-icons/hi2'

const navLinks = [
  {
    href: '/',
    label: 'Inicio',
    Icon: HiOutlineHome,
  },
  {
    href: '/unidades',
    label: 'Unidades',
    Icon: HiOutlineHomeModern,
  },
  {
    href: '/precios',
    label: 'Precios',
    Icon: HiOutlineCurrencyDollar,
  },
  {
    href: '/servicios',
    label: 'Servicios',
    Icon: HiOutlineSquares2X2,
  },
  {
    href: '/normas',
    label: 'Normas',
    Icon: HiOutlineClipboardDocumentList,
  },
  {
    href: '/consultas-frecuentes',
    label: 'Preguntas',
    Icon: HiOutlineChatBubbleBottomCenterText,
  },
]

// The desktop nav (six links plus the CTA) needs about 980px; below lg it
// overflowed, so the hamburger menu covers everything under 1024px.
export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const pathname = usePathname()
  const menuButtonRef = useRef<HTMLButtonElement>(null)

  // Escape closes the menu and puts focus back on the button that opened it.
  useEffect(() => {
    if (!isMenuOpen) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return
      setIsMenuOpen(false)
      menuButtonRef.current?.focus()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [isMenuOpen])

  return (
    <>
      {/* Mobile Menu Backdrop - outside header for proper stacking */}
      <div
        className={`lg:hidden fixed inset-0 top-16 z-40 bg-black/30 transition-opacity duration-300 ${isMenuOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
        onClick={() => setIsMenuOpen(false)}
        aria-hidden="true"
      />

      {/* transform-gpu gives the fixed header its own layer; Chrome for iOS
          left it unpainted on a first open from another app until reload. */}
      <header className="fixed top-0 left-0 right-0 z-50 transform-gpu bg-cream/90 backdrop-blur-md border-b border-sand/50 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          {/* Closes the mobile menu too: the header stays mounted across
              pages, so without this the menu stayed open over the home page. */}
          <Link
            href="/"
            onClick={() => setIsMenuOpen(false)}
            className="group flex items-center gap-2.5 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest focus-visible:ring-offset-2"
          >
            <Image
              src="/icon-512.png"
              alt="Complejo El Alto"
              width={44}
              height={44}
              priority
              className="rounded-full shadow-md group-hover:scale-110 group-hover:shadow-lg transition-all duration-300"
            />
            <span className="text-xl font-bold text-forest-dark font-serif group-hover:text-forest transition-colors duration-300">
              El Alto
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => {
              const isActive = pathname === link.href
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`group relative flex items-center gap-1.5 px-3 py-2 rounded-lg font-medium text-sm transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-forest focus:ring-offset-2 ${
                    isActive
                      ? 'text-forest bg-forest/10'
                      : 'text-text-dark hover:text-forest hover:bg-forest/5'
                  }`}
                >
                  <link.Icon className={`w-4 h-4 transition-transform duration-300 group-hover:scale-110 ${isActive ? 'text-forest' : ''}`} />
                  <span>{link.label}</span>
                  <span className={`absolute bottom-0 left-3 right-3 h-0.5 bg-forest rounded-full transition-all duration-300 ${
                    isActive ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'
                  }`} />
                </Link>
              )
            })}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden lg:block">
            <Link
              href="/contacto"
              className="group relative inline-flex items-center gap-1.5 bg-amber-light text-text-dark px-5 py-2.5 rounded-full font-semibold overflow-hidden transition-all duration-300 hover:shadow-lg hover:shadow-amber/25 hover:scale-105 focus:outline-none focus:ring-2 focus:ring-amber focus:ring-offset-2"
            >
              <span className="absolute inset-0 bg-amber-pale translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
              <span className="relative">Consultar</span>
              <HiOutlineChevronRight className="relative w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            ref={menuButtonRef}
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="lg:hidden p-2 text-text-dark hover:text-forest hover:bg-forest/10 rounded-lg transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-forest focus:ring-offset-2"
            aria-label={isMenuOpen ? 'Cerrar menú' : 'Abrir menú'}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-menu"
          >
            <div className="relative w-6 h-6">
              <HiBars3 className={`w-6 h-6 absolute inset-0 transition-all duration-300 ${isMenuOpen ? 'opacity-0 rotate-90 scale-0' : 'opacity-100 rotate-0 scale-100'}`} />
              <HiXMark className={`w-6 h-6 absolute inset-0 transition-all duration-300 ${isMenuOpen ? 'opacity-100 rotate-0 scale-100' : 'opacity-0 -rotate-90 scale-0'}`} />
            </div>
          </button>
        </div>
      </div>

      {/* Mobile Menu. Animates grid rows 0fr -> 1fr so it opens to its real
          content height; a fixed max-h-96 clipped the "Consultar" button.
          Capped at the screen minus the h-16 header, scrolling past that. */}
      <div
        id="mobile-menu"
        inert={!isMenuOpen}
        className={`lg:hidden grid transition-all duration-300 ease-out ${isMenuOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}
      >
        <div className="overflow-hidden">
        <div className="bg-cream/95 backdrop-blur-md border-t border-sand/50 max-h-[calc(100dvh-4rem)] overflow-y-auto">
          <nav className="flex flex-col px-4 py-3 space-y-1">
            {navLinks.map((link, index) => {
              const isActive = pathname === link.href
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setIsMenuOpen(false)}
                  className={`flex items-center gap-3 font-medium py-3 px-3 rounded-xl transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-forest focus:ring-inset ${
                    isActive
                      ? 'text-forest bg-forest/10'
                      : 'text-text-dark hover:text-forest hover:bg-forest/5'
                  }`}
                  style={{ transitionDelay: isMenuOpen ? `${index * 50}ms` : '0ms' }}
                >
                  <link.Icon className="w-5 h-5" />
                  {link.label}
                </Link>
              )
            })}
            <div className="pt-3 flex justify-center">
              <Link
                href="/contacto"
                onClick={() => setIsMenuOpen(false)}
                className="inline-flex items-center justify-center gap-2 bg-amber-light hover:bg-amber-pale text-text-dark px-6 py-3 rounded-full font-semibold transition-all duration-300 hover:shadow-lg hover:shadow-amber/25 focus:outline-none focus:ring-2 focus:ring-amber focus:ring-offset-2"
              >
                Consultar
              </Link>
            </div>
          </nav>
        </div>
        </div>
      </div>
    </header>
    </>
  )
}
