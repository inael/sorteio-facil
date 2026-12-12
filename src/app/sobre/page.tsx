import type { Metadata } from 'next'
import Breadcrumbs from '@/components/Breadcrumbs'
export const metadata: Metadata = { title: 'Sobre o SorteioFacil', description: 'Conheca o SorteioFacil: ferramentas de sorteio gratuitas e sem cadastro.' }
export default function Sobre() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      <Breadcrumbs items={[{ label: 'Inicio', href: '/' }, { label: 'Sobre' }]} />
      <h1 className="text-3xl font-bold text-gray-800 mb-6">Sobre o SorteioFacil</h1>
      <div className="prose prose-sm text-gray-600 max-w-none space-y-4">
        <p>O SorteioFacil e uma plataforma 100% gratuita e sem cadastro com ferramentas de sorteio que funcionam direto no navegador. Criado para facilitar sorteios em sala de aula, amigo secreto, decisoes em grupo e jogos.</p>
        <h2>Nossas ferramentas</h2>
        <ul>
          <li><strong>Sorteio de Nomes</strong> - Sorteie nomes com animacao de roleta</li>
          <li><strong>Amigo Secreto</strong> - Gere pares offline sem cadastro</li>
          <li><strong>Numero Aleatorio</strong> - Numeros com intervalo personalizado</li>
          <li><strong>Roleta Online</strong> - Roleta customizavel com animacao</li>
          <li><strong>Cara ou Coroa</strong> - Moeda virtual com historico</li>
          <li><strong>Dado Online</strong> - Dados de D4 a D20 para RPG</li>
        </ul>
        <h2>Aleatoriedade</h2>
        <p>Todos os sorteios usam crypto.getRandomValues, a mesma API usada em criptografia, garantindo resultados verdadeiramente aleatorios e nao reproduziveis.</p>
        <h2>Privacidade</h2>
        <p>Nenhum dado e enviado para servidores. Todo processamento acontece no seu navegador.</p>
        <p>Contato: <strong>contato@sorteio.itbooster.com.br</strong></p>
      </div>
    </div>
  )
}
