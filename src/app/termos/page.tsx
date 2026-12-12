import type { Metadata } from 'next'
import Breadcrumbs from '@/components/Breadcrumbs'
export const metadata: Metadata = { title: 'Termos de Uso - SorteioFacil', description: 'Termos de uso do SorteioFacil.' }
export default function Termos() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      <Breadcrumbs items={[{ label: 'Inicio', href: '/' }, { label: 'Termos de Uso' }]} />
      <h1 className="text-3xl font-bold text-gray-800 mb-6">Termos de Uso</h1>
      <div className="prose prose-sm text-gray-600 max-w-none space-y-4">
        <p><strong>Ultima atualizacao:</strong> Dezembro de 2026</p>
        <h2>1. Aceitacao</h2>
        <p>Ao utilizar o SorteioFacil, voce concorda com estes termos.</p>
        <h2>2. Servico</h2>
        <p>Oferecemos ferramentas gratuitas de sorteio que funcionam no navegador. Nao garantimos disponibilidade ininterrupta.</p>
        <h2>3. Uso adequado</h2>
        <p>Use o site apenas para fins legais. E proibido usar para fraudes ou manipulacao de sorteios oficiais.</p>
        <h2>4. Responsabilidade</h2>
        <p>O SorteioFacil nao se responsabiliza por decisoes tomadas com base nos sorteios realizados. Os resultados sao aleatorios e nao tem valor legal.</p>
        <h2>5. Publicidade</h2>
        <p>O site exibe anuncios do Google AdSense para financiar a operacao.</p>
        <p>Contato: <strong>contato@sorteio.itbooster.com.br</strong></p>
      </div>
    </div>
  )
}
