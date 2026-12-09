import type { Metadata } from 'next'
import Breadcrumbs from '@/components/Breadcrumbs'
import NumeroClient from './NumeroClient'
import MultiAd from '@/components/MultiAd'

export const metadata: Metadata = {
  title: 'Gerador de Numero Aleatorio Online Gratis',
  description: 'Gere numeros aleatorios com intervalo personalizado. Sortear numero aleatorio entre dois valores. Gratuito e sem cadastro.',
  keywords: ['numero aleatorio', 'gerar numero aleatorio', 'sortear numero', 'numero aleatorio online'],
}

export default function Page() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <Breadcrumbs items={[{ label: 'Inicio', href: '/' }, { label: 'Numero Aleatorio' }]} />
      <h1 className="text-3xl font-bold text-gray-800 mb-2">Gerador de Numero Aleatorio</h1>
      <p className="text-gray-500 mb-6">Defina o intervalo e gere numeros aleatorios. Pode gerar um ou varios de uma vez.</p>
      <NumeroClient />
      <MultiAd className="my-8" />
      <section className="prose prose-sm text-gray-600 max-w-none mt-8">
        <h2>Como gerar numeros aleatorios</h2>
        <p>Defina o valor minimo e maximo, escolha a quantidade de numeros e clique em Gerar. Os numeros sao gerados usando crypto.getRandomValues, o mesmo algoritmo usado em criptografia, garantindo resultados verdadeiramente aleatorios. Use para sorteios, jogos, decisoes e qualquer situacao que precise de numeros ao acaso.</p>
      </section>
    </div>
  )
}
