import type { Metadata } from 'next'
import Breadcrumbs from '@/components/Breadcrumbs'
import AmigoSecretoClient from './AmigoSecretoClient'
import MultiAd from '@/components/MultiAd'

export const metadata: Metadata = {
  title: 'Amigo Secreto Online Gratis - Sorteio Offline Sem Cadastro',
  description: 'Gere pares de amigo secreto offline, sem cadastro. Cada participante ve apenas seu par. Ideal para familia, empresa e amigos.',
  keywords: ['amigo secreto', 'sorteio amigo secreto', 'amigo oculto online', 'amigo secreto gratis'],
}

export default function Page() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <Breadcrumbs items={[{ label: 'Inicio', href: '/' }, { label: 'Amigo Secreto' }]} />
      <h1 className="text-3xl font-bold text-gray-800 mb-2">Amigo Secreto Online</h1>
      <p className="text-gray-500 mb-6">Adicione os participantes e gere os pares. Cada pessoa ve apenas quem tirou.</p>
      <AmigoSecretoClient />
      <MultiAd className="my-8" />
      <section className="prose prose-sm text-gray-600 max-w-none mt-8">
        <h2>Como funciona o amigo secreto</h2>
        <p>Adicione todos os participantes, clique em Sortear e os pares serao gerados automaticamente. O resultado fica oculto: cada participante clica no seu nome para revelar quem tirou. Ninguem mais ve. Ideal para confraternizacoes de empresa, festas de familia e encontros de amigos. Tudo funciona offline no seu navegador, sem enviar dados para servidores.</p>
      </section>
    </div>
  )
}
