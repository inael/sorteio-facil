import Link from 'next/link'
import MultiAd from '@/components/MultiAd'

const tools = [
  { href: '/sorteio-nomes', icon: '🎰', title: 'Sorteio de Nomes', desc: 'Sorteie nomes de uma lista com animacao de roleta.' },
  { href: '/amigo-secreto', icon: '🎁', title: 'Amigo Secreto', desc: 'Gere pares de amigo secreto offline, sem cadastro.' },
  { href: '/numero-aleatorio', icon: '🔢', title: 'Numero Aleatorio', desc: 'Gere numeros aleatorios com intervalo personalizado.' },
  { href: '/roleta', icon: '🎡', title: 'Roleta Online', desc: 'Roleta personalizavel com animacao de giro.' },
  { href: '/cara-ou-coroa', icon: '🪙', title: 'Cara ou Coroa', desc: 'Jogue cara ou coroa com animacao 3D realista.' },
  { href: '/dado', icon: '🎲', title: 'Dado Online', desc: 'Dados de 4 a 20 lados com animacao.' },
]

const badges = [
  { label: '100% Gratuito', icon: '✓' },
  { label: 'Sem Cadastro', icon: '✓' },
  { label: 'No Navegador', icon: '✓' },
  { label: 'Aleatorio Real', icon: '✓' },
]

const faqs = [
  { q: 'O SorteioFacil e gratuito?', a: 'Sim, todas as ferramentas sao 100% gratuitas e nao exigem cadastro.' },
  { q: 'O sorteio e realmente aleatorio?', a: 'Sim, usamos a API crypto.getRandomValues do navegador para gerar numeros verdadeiramente aleatorios.' },
  { q: 'Posso usar em grupo presencial?', a: 'Sim, basta abrir no celular ou computador e fazer o sorteio na frente de todos.' },
  { q: 'Funciona no celular?', a: 'Sim, todas as ferramentas sao responsivas e funcionam perfeitamente em celulares e tablets.' },
]

export default function Home() {
  const faqJsonLd = {
    '@context': 'https://schema.org', '@type': 'FAQPage',
    mainEntity: faqs.map(f => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
  }
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />

      {/* Hero */}
      <section className="relative bg-gradient-to-b from-amber-50 via-white to-white py-20 md:py-28">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <div className="inline-flex items-center gap-2 rounded-full bg-amber-50 border border-amber-100 px-4 py-1.5 text-sm font-medium text-amber-700 mb-6">
            Ferramentas de sorteio online
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-gray-900 leading-tight mb-6">
            Sorteios Online
            <span className="block bg-gradient-to-r from-amber-500 to-orange-600 bg-clip-text text-transparent">Gratis e Sem Cadastro</span>
          </h1>
          <p className="text-lg md:text-xl text-gray-600 max-w-2xl mx-auto mb-8">
            Ferramentas de sorteio 100% gratuitas que funcionam direto no navegador. Resultados verdadeiramente aleatorios com criptografia.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center mb-10">
            <Link href="/sorteio-nomes" className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-amber-500 to-orange-600 px-8 py-4 text-lg font-semibold text-white shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all">
              Sortear Agora
            </Link>
            <Link href="#ferramentas" className="inline-flex items-center justify-center gap-2 rounded-xl bg-white border border-gray-200 px-8 py-4 text-lg font-semibold text-gray-700 shadow-sm hover:shadow-md hover:border-gray-300 transition-all">
              Ver Ferramentas
            </Link>
          </div>
          <div className="flex flex-wrap justify-center gap-3">
            {badges.map(b => (
              <span key={b.label} className="inline-flex items-center gap-1.5 rounded-full bg-white border border-gray-100 shadow-sm px-4 py-2 text-sm text-gray-600">
                <span className="text-amber-600 font-bold">{b.icon}</span> {b.label}
              </span>
            ))}
          </div>
        </div>
      </section>

      <div className="max-w-6xl mx-auto px-4">
        <MultiAd className="my-4" />
      </div>

      {/* Tools Grid */}
      <section id="ferramentas" className="max-w-6xl mx-auto px-4 py-16 md:py-20">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-3">Nossas Ferramentas</h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">Escolha a ferramenta que precisa. Todas funcionam direto no navegador.</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {tools.map(t => (
            <Link key={t.href} href={t.href} className="group bg-white rounded-2xl border border-gray-100 p-6 shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all">
              <span className="text-4xl mb-4 block">{t.icon}</span>
              <h3 className="text-lg font-bold text-gray-900 group-hover:text-amber-600 mb-2 transition-colors">{t.title}</h3>
              <p className="text-sm text-gray-500 leading-relaxed">{t.desc}</p>
            </Link>
          ))}
        </div>
      </section>

      <div className="max-w-6xl mx-auto px-4">
        <MultiAd className="my-4" />
      </div>

      {/* Why section */}
      <section className="py-16 md:py-20 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-3">Por que usar o SorteioFacil?</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-lg text-center">
              <div className="w-12 h-12 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center mx-auto mb-4 text-2xl">🔒</div>
              <h3 className="font-bold text-gray-900 mb-2">Seguro e Privado</h3>
              <p className="text-sm text-gray-500">Nenhum dado e enviado para servidores. Todo o processamento acontece no seu navegador.</p>
            </div>
            <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-lg text-center">
              <div className="w-12 h-12 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center mx-auto mb-4 text-2xl">⚡</div>
              <h3 className="font-bold text-gray-900 mb-2">Rapido e Simples</h3>
              <p className="text-sm text-gray-500">Ideal para sorteios em sala de aula, amigo secreto, decisoes rapidas e jogos de tabuleiro.</p>
            </div>
            <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-lg text-center">
              <div className="w-12 h-12 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center mx-auto mb-4 text-2xl">📱</div>
              <h3 className="font-bold text-gray-900 mb-2">Funciona em Tudo</h3>
              <p className="text-sm text-gray-500">Responsivo e funciona em qualquer dispositivo com navegador, sem instalar nada.</p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-3xl mx-auto px-4 py-16 md:py-20">
        <h2 className="text-3xl font-extrabold text-gray-900 text-center mb-10">Perguntas Frequentes</h2>
        <div className="space-y-4">
          {faqs.map(f => (
            <details key={f.q} className="group bg-white rounded-2xl border border-gray-100 shadow-sm">
              <summary className="flex items-center justify-between cursor-pointer p-5 font-semibold text-gray-900 hover:text-amber-600 transition-colors">
                {f.q}
                <svg className="w-5 h-5 text-gray-400 group-open:rotate-180 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
              </summary>
              <p className="px-5 pb-5 text-gray-600 leading-relaxed">{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="bg-gradient-to-r from-amber-50 to-orange-50 py-16">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-extrabold text-gray-900 mb-4">Pronto para sortear?</h2>
          <p className="text-gray-600 mb-6">Escolha uma ferramenta e faca seu sorteio agora mesmo. Sem cadastro, sem espera.</p>
          <Link href="/sorteio-nomes" className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-amber-500 to-orange-600 px-8 py-4 text-lg font-semibold text-white shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all">
            Comecar Sorteio
          </Link>
        </div>
      </section>
    </>
  )
}
