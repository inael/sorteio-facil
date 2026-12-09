import type { Metadata } from 'next'
import Breadcrumbs from '@/components/Breadcrumbs'
import RoletaClient from './RoletaClient'
import MultiAd from '@/components/MultiAd'

export const metadata: Metadata = {
  title: 'Roleta Online Gratis - Personalizavel e Sem Cadastro',
  description: 'Roleta online personalizavel com animacao de giro. Adicione opcoes e gire. Gratuito e sem cadastro.',
  keywords: ['roleta online', 'roleta gratis', 'roleta personalizada', 'girar roleta'],
}

export default function Page() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <Breadcrumbs items={[{ label: 'Inicio', href: '/' }, { label: 'Roleta Online' }]} />
      <h1 className="text-3xl font-bold text-gray-800 mb-2">Roleta Online</h1>
      <p className="text-gray-500 mb-6">Adicione suas opcoes e gire a roleta. Totalmente personalizavel.</p>
      <RoletaClient />
      <MultiAd className="my-8" />
      <section className="prose prose-sm text-gray-600 max-w-none mt-8">
        <h2>Roleta online personalizavel</h2>
        <p>Adicione quantas opcoes quiser, cada uma com uma cor diferente. Clique em Girar e a roleta ira sortear um resultado aleatorio com animacao suave. Perfeita para sorteios, decisoes em grupo, jogos e brincadeiras. Funciona no celular e no computador.</p>
      </section>
    </div>
  )
}
