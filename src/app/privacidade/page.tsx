import type { Metadata } from 'next'
import Breadcrumbs from '@/components/Breadcrumbs'
export const metadata: Metadata = { title: 'Politica de Privacidade - SorteioFacil', description: 'Politica de privacidade do SorteioFacil.' }
export default function Privacidade() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      <Breadcrumbs items={[{ label: 'Inicio', href: '/' }, { label: 'Privacidade' }]} />
      <h1 className="text-3xl font-bold text-gray-800 mb-6">Politica de Privacidade</h1>
      <div className="prose prose-sm text-gray-600 max-w-none space-y-4">
        <p><strong>Ultima atualizacao:</strong> Dezembro de 2026</p>
        <h2>1. Dados coletados</h2>
        <p>O SorteioFacil nao coleta dados pessoais. Nomes digitados nos sorteios nao sao enviados para servidores. Todo processamento ocorre localmente no navegador.</p>
        <h2>2. Cookies</h2>
        <p>Utilizamos cookies de terceiros para publicidade (Google AdSense) e analytics anonimos. Eles nao identificam voce pessoalmente.</p>
        <h2>3. Compartilhamento</h2>
        <p>Nao compartilhamos dados com terceiros. Os unicos servicos externos sao Google AdSense e Google Analytics.</p>
        <h2>4. LGPD</h2>
        <p>Em conformidade com a LGPD. Como nao armazenamos dados pessoais, basta limpar o cache do navegador para remover qualquer informacao local.</p>
        <p>Contato: <strong>contato@sorteio.itbooster.com.br</strong></p>
      </div>
    </div>
  )
}
