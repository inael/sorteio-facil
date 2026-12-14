import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import Header from '@/components/Header'
import Footer from '@/components/Footer'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: { default: 'SorteioFacil - Sorteios Online Gratis e Sem Cadastro', template: '%s | SorteioFacil' },
  description: 'Ferramentas de sorteio gratuitas: sorteio de nomes, amigo secreto, numero aleatorio, roleta, cara ou coroa e dado online. Sem cadastro.',
  metadataBase: new URL('https://sorteio.itbooster.com.br'),
  openGraph: { type: 'website', locale: 'pt_BR', siteName: 'SorteioFacil', images: [{ url: '/og-image.png', width: 1200, height: 630 }] },
  twitter: { card: 'summary_large_image' },
  alternates: { canonical: '/', languages: { 'pt-BR': '/' } },
  other: { 'theme-color': '#9333ea' },
  icons: { icon: '/favicon.svg' },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const orgJsonLd = { '@context': 'https://schema.org', '@type': 'Organization', name: 'SorteioFacil', url: 'https://sorteio.itbooster.com.br' }
  return (
    <html lang="pt-BR">
      <head>
        <meta name="google-site-verification" content="g2j9tWloBrGZ-oCb6MY8FrrmECMt99GC-n6wikiCKHE" />
        <script async src="https://www.googletagmanager.com/gtag/js?id=G-PWWWYZNG3G" />
        <script dangerouslySetInnerHTML={{ __html: 'window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag("js",new Date());gtag("config","G-PWWWYZNG3G");' }} />
        <link rel="dns-prefetch" href="//pagead2.googlesyndication.com" />
        <script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-6549371812887411" crossOrigin="anonymous" />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }} />
      </head>
      <body className={`${inter.className} bg-white text-gray-800 min-h-screen flex flex-col`}>
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  )
}
