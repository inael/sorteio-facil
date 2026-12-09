import type { Metadata } from 'next'
import Breadcrumbs from '@/components/Breadcrumbs'
import DadoClient from './DadoClient'
import MultiAd from '@/components/MultiAd'

export const metadata: Metadata = {
  title: 'Dado Online Gratis - D4 a D20 com Animacao',
  description: 'Role dados virtuais de 4 a 20 lados. Gratuito e sem cadastro. Ideal para RPG, jogos de tabuleiro e sorteios.',
  keywords: ['dado online', 'rolar dado', 'dado virtual', 'd20 online', 'dado rpg'],
}

export default function Page() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <Breadcrumbs items={[{ label: 'Inicio', href: '/' }, { label: 'Dado Online' }]} />
      <h1 className="text-3xl font-bold text-gray-800 mb-2">Dado Online</h1>
      <p className="text-gray-500 mb-6">Escolha o tipo de dado e role. De D4 a D20, com historico.</p>
      <DadoClient />
      <MultiAd className="my-8" />
      <section className="prose prose-sm text-gray-600 max-w-none mt-8">
        <h2>Dados virtuais para RPG e jogos</h2>
        <p>Role dados de 4 a 20 lados com nosso simulador. Suporta multiplos dados ao mesmo tempo e mostra a soma total. Ideal para jogos de RPG (D&D, Pathfinder), jogos de tabuleiro, War e qualquer jogo que use dados. Resultado aleatorio garantido por criptografia.</p>
      </section>
    </div>
  )
}
