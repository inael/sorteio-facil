import type { Metadata } from 'next'
import Breadcrumbs from '@/components/Breadcrumbs'
import SorteioNomesClient from './SorteioNomesClient'
import MultiAd from '@/components/MultiAd'

export const metadata: Metadata = {
  title: 'Sorteio de Nomes Online Gratis - Sortear Nomes com Roleta',
  description: 'Sorteie nomes de uma lista com animacao de roleta. Gratuito, sem cadastro. Ideal para sala de aula, sorteios e brincadeiras.',
  keywords: ['sorteio de nomes', 'sortear nomes online', 'roleta de nomes', 'sorteio online gratis'],
}

export default function Page() {
  const webAppJsonLd = { '@context': 'https://schema.org', '@type': 'WebApplication', name: 'Sorteio de Nomes Online', url: 'https://sorteio.itbooster.com.br/sorteio-nomes', applicationCategory: 'UtilityApplication', operatingSystem: 'Web', offers: { '@type': 'Offer', price: '0', priceCurrency: 'BRL' } }
  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(webAppJsonLd) }} />
      <Breadcrumbs items={[{ label: 'Inicio', href: '/' }, { label: 'Sorteio de Nomes' }]} />
      <h1 className="text-3xl font-bold text-gray-800 mb-2">Sorteio de Nomes Online</h1>
      <p className="text-gray-500 mb-6">Adicione nomes e sorteie com animacao de roleta. Gratuito e sem cadastro.</p>
      <SorteioNomesClient />
      <MultiAd className="my-8" />
      <section className="prose prose-sm text-gray-600 max-w-none mt-8">
        <h2>Como funciona o sorteio de nomes</h2>
        <p>Digite os nomes (um por linha), escolha quantos sortear e clique em Sortear. A roleta gira e seleciona aleatoriamente usando crypto.getRandomValues para garantir um resultado justo. Ideal para professores sortearem alunos, empresas sortearem brindes, ou qualquer situacao que precise de um sorteio transparente e rapido.</p>
      </section>
    </div>
  )
}
