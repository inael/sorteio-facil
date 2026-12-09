import type { Metadata } from 'next'
import Breadcrumbs from '@/components/Breadcrumbs'
import CaraCoroaClient from './CaraCoroaClient'
import MultiAd from '@/components/MultiAd'

export const metadata: Metadata = {
  title: 'Cara ou Coroa Online Gratis - Jogar Moeda Virtual',
  description: 'Jogue cara ou coroa online com animacao. Gratuito e sem cadastro. Decisao rapida e justa.',
  keywords: ['cara ou coroa', 'jogar moeda online', 'cara ou coroa virtual', 'flip coin'],
}

export default function Page() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <Breadcrumbs items={[{ label: 'Inicio', href: '/' }, { label: 'Cara ou Coroa' }]} />
      <h1 className="text-3xl font-bold text-gray-800 mb-2">Cara ou Coroa Online</h1>
      <p className="text-gray-500 mb-6">Clique na moeda para jogar. Resultado 100% aleatorio.</p>
      <CaraCoroaClient />
      <MultiAd className="my-8" />
      <section className="prose prose-sm text-gray-600 max-w-none mt-8">
        <h2>Cara ou coroa justo e aleatorio</h2>
        <p>Nosso cara ou coroa usa criptografia para garantir 50/50 de chance real. A animacao simula o giro de uma moeda. Ideal para decisoes rapidas, apostas amigaveis e qualquer situacao binaria. Historico de jogadas disponivel para conferir a distribuicao.</p>
      </section>
    </div>
  )
}
