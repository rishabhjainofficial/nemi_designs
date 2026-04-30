'use client'
import { useState } from 'react'

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const links = {
    'Home': '#',
    'Services': '#services',
    'About': '#about',
    'Projects': '#projects',
    'Testimonials': '#testimonials',
    'Contact': '#contact',
  }

  return (
    <nav className="w-full bg-white border-b border-gray-100 px-6 md:px-12 py-4 flex items-center justify-between sticky top-0 z-50">
      {/* Logo */}
      <div className="flex items-center gap-1">
        <div className="border border-gray-800 rounded px-2 py-0.5">
          <span className="text-sm font-semibold text-gray-900 tracking-tight">Nemi Design</span>
        </div>
      </div>

      {/* Nav Links - Desktop */}
      <ul className="hidden md:flex items-center gap-8">
        {Object.entries(links).map(([label, href]) => (
          <li key={label}>
            <a
              href={href}
              className="text-sm text-gray-700 hover:text-gray-900 transition-colors font-medium"
            >
              {label}
            </a>
          </li>
        ))}
      </ul>

      {/* Mobile Menu Button */}
      <button
        className="md:hidden text-gray-900"
        onClick={() => setMenuOpen(!menuOpen)}
      >
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          {menuOpen ? (
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          ) : (
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
          )}
        </svg>
      </button>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="absolute top-full left-0 right-0 bg-white border-b border-gray-100 shadow-sm md:hidden">
          <ul className="flex flex-col px-6 py-4 gap-4">
            {Object.entries(links).map(([label, href]) => (
              <li key={label} className="border-b border-none">
                <a href={href} className="text-sm text-gray-700 font-medium">
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </nav>
  )
}
