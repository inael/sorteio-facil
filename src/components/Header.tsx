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
    <header className="bg-white border-b border-gray-100 sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
        <Link href="/" className="text-xl font-bold text-primary-600">SorteioFacil</Link>
        <nav className="hidden md:flex gap-4 text-sm">
          {tools.map(t => <Link key={t.href} href={t.href} className="text-gray-600 hover:text-primary-600">{t.label}</Link>)}
          <Link href="/blog" className="text-gray-600 hover:text-primary-600">Blog</Link>
        </nav>
        <button onClick={() => setOpen(!open)} className="md:hidden text-gray-600 p-2">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={open ? 'M6 18L18 6M6 6l12 12' : 'M4 6h16M4 12h16M4 18h16'} /></svg>
        </button>
      </div>
      {open && (
        <nav className="md:hidden border-t px-4 py-2 space-y-2 bg-white">
          {tools.map(t => <Link key={t.href} href={t.href} onClick={() => setOpen(false)} className="block text-sm text-gray-600 py-1">{t.label}</Link>)}
          <Link href="/blog" onClick={() => setOpen(false)} className="block text-sm text-gray-600 py-1">Blog</Link>
        </nav>
      )}
    </header>
  )
}
