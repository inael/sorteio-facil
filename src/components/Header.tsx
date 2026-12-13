'use client'
import Link from 'next/link'
import { useState } from 'react'

const tools = [
  { label: 'Sorteio de Nomes', href: '/sorteio-nomes' },
  { label: 'Amigo Secreto', href: '/amigo-secreto' },
  { label: 'Numero Aleatorio', href: '/numero-aleatorio' },
  { label: 'Roleta Online', href: '/roleta' },
  { label: 'Cara ou Coroa', href: '/cara-ou-coroa' },
  { label: 'Dado Online', href: '/dado' },
]

export default function Header() {
  const [open, setOpen] = useState(false)
  return (
    <header className="sticky top-0 z-50 glass-header border-b border-gray-100">
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-purple-600 to-fuchsia-500 flex items-center justify-center shadow-md">
            <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
            </svg>
          </div>
          <span className="text-lg font-bold text-gray-900">SorteioFacil</span>
        </Link>
        <nav className="hidden md:flex items-center gap-1">
          {tools.map(t => (
            <Link key={t.href} href={t.href} className="rounded-lg px-3 py-2 text-sm text-gray-500 hover:text-purple-700 hover:bg-purple-50 transition-colors">{t.label}</Link>
          ))}
          <Link href="/blog" className="rounded-lg px-3 py-2 text-sm text-gray-500 hover:text-purple-700 hover:bg-purple-50 transition-colors">Blog</Link>
          <Link href="/sorteio-nomes" className="ml-2 rounded-xl bg-gradient-to-r from-purple-600 to-fuchsia-500 px-4 py-2 text-sm font-medium text-white shadow-md hover:shadow-lg hover:-translate-y-0.5 transition-all">
            Sortear Agora
          </Link>
        </nav>
        <button onClick={() => setOpen(!open)} className="md:hidden text-gray-600 p-2 rounded-lg hover:bg-purple-50" aria-label="Menu">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={open ? 'M6 18L18 6M6 6l12 12' : 'M4 6h16M4 12h16M4 18h16'} />
          </svg>
        </button>
      </div>
      {open && (
        <nav className="md:hidden border-t border-gray-100 px-4 py-3 space-y-1 bg-white/95 backdrop-blur-lg animate-fade-in">
          {tools.map(t => (
            <Link key={t.href} href={t.href} onClick={() => setOpen(false)} className="block rounded-lg px-3 py-2.5 text-sm text-gray-600 hover:bg-purple-50 hover:text-purple-700 transition-colors">{t.label}</Link>
          ))}
          <Link href="/blog" onClick={() => setOpen(false)} className="block rounded-lg px-3 py-2.5 text-sm text-gray-600 hover:bg-purple-50 hover:text-purple-700 transition-colors">Blog</Link>
          <Link href="/sorteio-nomes" onClick={() => setOpen(false)} className="block rounded-xl bg-gradient-to-r from-purple-600 to-fuchsia-500 px-4 py-2.5 text-sm font-medium text-white text-center mt-2">
            Sortear Agora
          </Link>
        </nav>
      )}
    </header>
  )
}
