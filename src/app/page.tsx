import Link from 'next/link'
import MultiAd from '@/components/MultiAd'

const tools = [
  { href: '/sorteio-nomes', emoji: '🎰', title: 'Sorteio de Nomes', desc: 'Sorteie nomes de uma lista com animacao de roleta.' },
  { href: '/amigo-secreto', emoji: '🎁', title: 'Amigo Secreto', desc: 'Gere pares de amigo secreto offline, sem cadastro.' },
  { href: '/numero-aleatorio', emoji: '🔢', title: 'Numero Aleatorio', desc: 'Gere numeros aleatorios com intervalo personalizado.' },
  { href: '/roleta', emoji: '🎡', title: 'Roleta Online', desc: 'Roleta personalizavel com animacao de giro.' },
  { href: '/cara-ou-coroa', emoji: '🪙', title: 'Cara ou Coroa', desc: 'Jogue cara ou coroa com animacao 3D realista.' },
  { href: '/dado', emoji: '🎲', title: 'Dado Online', desc: 'Dados de 4 a 20 lados com animacao.' },
]

export default function Home() {
  const faqJsonLd = {
    '@context': 'https://schema.org', '@type': 'FAQPage',
    mainEntity: [
      { '@type': 'Question', name: 'O SorteioFacil e gratuito?', acceptedAnswer: { '@type': 'Answer', text: 'Sim, todas as ferramentas sao 100% gratuitas e nao exigem cadastro.' } },
      { '@type': 'Question', name: 'O sorteio e realmente aleatorio?', acceptedAnswer: { '@type': 'Answer', text: 'Sim, usamos a API crypto.getRandomValues do navegador para gerar numeros verdadeiramente aleatorios.' } },
      { '@type': 'Question', name: 'Posso usar em grupo presencial?', acceptedAnswer: { '@type': 'Answer', text: 'Sim, basta abrir no celular ou computador e fazer o sorteio na frente de todos.' } },
      { '@type': 'Question', name: 'Funciona no celular?', acceptedAnswer: { '@type': 'Answer', text: 'Sim, todas as ferramentas sao responsivas e funcionam perfeitamente em celulares e tablets.' } },
    ]
  }
  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <section className="text-center mb-10">
        <h1 className="text-4xl font-bold text-gray-800 mb-3">Sorteios Online Gratis e Sem Cadastro</h1>
        <p className="text-gray-500 text-lg max-w-2xl mx-auto">Ferramentas de sorteio 100% gratuitas que funcionam direto no navegador. Sem cadastro, sem instalacao.</p>
      </section>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
        {tools.map(t => (
          <Link key={t.href} href={t.href} className="bg-white rounded-xl border border-gray-100 p-6 shadow-sm hover:shadow-md hover:border-primary-200 transition-all group">
            <span className="text-3xl mb-3 block">{t.emoji}</span>
            <h2 className="text-lg font-bold text-gray-800 group-hover:text-primary-600 mb-1">{t.title}</h2>
            <p className="text-sm text-gray-500">{t.desc}</p>
          </Link>
        ))}
      </div>
      <MultiAd className="my-8" />
      <section className="bg-white rounded-xl p-8 border border-gray-100 shadow-sm max-w-3xl mx-auto">
        <h2 className="text-2xl font-bold text-gray-800 mb-4">Por que usar o SorteioFacil?</h2>
        <p className="text-gray-600 mb-3">O SorteioFacil oferece as melhores ferramentas de sorteio online do Brasil. Todas gratuitas, sem cadastro e sem limites de uso. Nossos sorteios usam algoritmos criptograficamente seguros para garantir resultados verdadeiramente aleatorios.</p>
        <p className="text-gray-600 mb-3">Ideal para sorteios em sala de aula, amigo secreto de familia ou empresa, decisoes rapidas, jogos de tabuleiro e qualquer situacao que precise de aleatoriedade. Funciona em qualquer dispositivo com navegador.</p>
        <p className="text-gray-600">Nenhum dado e enviado para servidores. Todo o processamento acontece no seu navegador, garantindo total privacidade.</p>
      </section>
    </div>
  )
}
