import Link from 'next/link'
import MultiAd from '@/components/MultiAd'

const tools = [
  {
    href: '/sorteio-nomes',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
      </svg>
    ),
    color: 'bg-purple-50 text-purple-600',
    title: 'Sorteio de Nomes',
    desc: 'Sorteie nomes de uma lista com animacao de roleta.',
  },
  {
    href: '/amigo-secreto',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v13m0-13V6a2 2 0 112 2h-2zm0 0V5.5A2.5 2.5 0 109.5 8H12zm-7 4h14M5 12a2 2 0 110-4h14a2 2 0 110 4M5 12v7a2 2 0 002 2h10a2 2 0 002-2v-7" />
      </svg>
    ),
    color: 'bg-fuchsia-50 text-fuchsia-600',
    title: 'Amigo Secreto',
    desc: 'Gere pares de amigo secreto offline, sem cadastro.',
  },
  {
    href: '/numero-aleatorio',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 20l4-16m2 16l4-16M6 9h14M4 15h14" />
      </svg>
    ),
    color: 'bg-violet-50 text-violet-600',
    title: 'Numero Aleatorio',
    desc: 'Gere numeros aleatorios com intervalo personalizado.',
  },
  {
    href: '/roleta',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
      </svg>
    ),
    color: 'bg-purple-50 text-purple-600',
    title: 'Roleta Online',
    desc: 'Roleta personalizavel com animacao de giro.',
  },
  {
    href: '/cara-ou-coroa',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    color: 'bg-fuchsia-50 text-fuchsia-600',
    title: 'Cara ou Coroa',
    desc: 'Jogue cara ou coroa com animacao 3D realista.',
  },
  {
    href: '/dado',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
      </svg>
    ),
    color: 'bg-violet-50 text-violet-600',
    title: 'Dado Online',
    desc: 'Dados de 4 a 20 lados com animacao.',
  },
]

const features = [
  {
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
      </svg>
    ),
    title: 'Seguro e Privado',
    desc: 'Nenhum dado e enviado para servidores. Todo o processamento acontece no seu navegador.',
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
    title: 'Rapido e Simples',
    desc: 'Ideal para sorteios em sala de aula, amigo secreto, decisoes rapidas e jogos de tabuleiro.',
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
      </svg>
    ),
    title: 'Funciona em Tudo',
    desc: 'Responsivo e funciona em qualquer dispositivo com navegador, sem instalar nada.',
  },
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
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map(f => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  }

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />

      {/* Hero */}
      <section className="relative bg-gradient-to-b from-purple-50/80 via-white to-fuchsia-50/30 py-20 md:py-28 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_-20%,rgba(147,51,234,0.08),transparent)]" />
        <div className="relative max-w-4xl mx-auto px-4 text-center">
          <div className="inline-flex items-center gap-2 rounded-full bg-purple-50 border border-purple-200/60 px-4 py-1.5 text-sm font-medium text-purple-700 mb-6 animate-fade-in">
            <span className="w-2 h-2 rounded-full bg-purple-500 animate-pulse" />
            100% gratuito e sem cadastro
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-gray-900 leading-tight mb-6 animate-slide-up">
            Sorteios Online{' '}
            <span className="text-gradient">Gratis e Sem Cadastro</span>
          </h1>
          <p className="text-lg md:text-xl text-gray-600 max-w-2xl mx-auto mb-8 animate-slide-up">
            Ferramentas de sorteio 100% gratuitas que funcionam direto no navegador. Resultados verdadeiramente aleatorios com criptografia.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center mb-10 animate-slide-up">
            <Link href="/sorteio-nomes" className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-purple-600 to-fuchsia-500 px-8 py-4 text-lg font-semibold text-white shadow-lg shadow-purple-500/25 hover:shadow-xl hover:shadow-purple-500/30 hover:-translate-y-0.5 transition-all">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
              </svg>
              Sortear Agora
            </Link>
            <Link href="#ferramentas" className="inline-flex items-center justify-center gap-2 rounded-xl bg-white border border-gray-200 px-8 py-4 text-lg font-semibold text-gray-700 shadow-sm hover:shadow-md hover:border-purple-200 hover:text-purple-700 transition-all">
              Ver Ferramentas
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </Link>
          </div>
          <div className="flex flex-wrap justify-center gap-3 animate-fade-in">
            {badges.map(b => (
              <span key={b.label} className="inline-flex items-center gap-1.5 rounded-full bg-white border border-gray-100 shadow-sm px-4 py-2 text-sm text-gray-600">
                <span className="text-purple-600 font-bold">{b.icon}</span> {b.label}
              </span>
            ))}
          </div>
        </div>
      </section>

      <div className="max-w-6xl mx-auto px-4">
        <MultiAd className="my-4" />
      </div>

      {/* Features */}
      <section className="max-w-6xl mx-auto px-4 py-16 md:py-20">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-3">Por que usar o SorteioFacil?</h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">Resultados aleatorios de verdade, sem enviar dados para servidores.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {features.map(f => (
            <div key={f.title} className="card-hover bg-white rounded-2xl border border-gray-100 p-6 shadow-sm text-center">
              <div className="w-12 h-12 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center mx-auto mb-4">
                {f.icon}
              </div>
              <h3 className="font-bold text-gray-900 mb-2">{f.title}</h3>
              <p className="text-sm text-gray-500 leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Tools Grid */}
      <section id="ferramentas" className="bg-gray-50/50 py-16 md:py-20">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-3">Nossas Ferramentas</h2>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">Escolha a ferramenta que precisa. Todas funcionam direto no navegador.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {tools.map(t => (
              <Link key={t.href} href={t.href} className="group card-hover bg-white rounded-2xl border border-gray-100 p-6 shadow-sm hover:border-purple-100">
                <div className={`w-12 h-12 rounded-xl ${t.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                  {t.icon}
                </div>
                <h3 className="text-lg font-bold text-gray-900 group-hover:text-purple-600 mb-2 transition-colors">{t.title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed">{t.desc}</p>
                <div className="mt-4 flex items-center gap-1 text-sm font-medium text-purple-600 opacity-0 group-hover:opacity-100 transition-opacity">
                  Usar ferramenta
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <div className="max-w-6xl mx-auto px-4">
        <MultiAd className="my-4" />
      </div>

      {/* FAQ */}
      <section className="max-w-3xl mx-auto px-4 py-16 md:py-20">
        <h2 className="text-3xl font-extrabold text-gray-900 text-center mb-10">Perguntas Frequentes</h2>
        <div className="space-y-3">
          {faqs.map(f => (
            <details key={f.q} className="group bg-white rounded-2xl border border-gray-100 shadow-sm card-hover">
              <summary className="flex items-center justify-between cursor-pointer p-5 font-semibold text-gray-900 hover:text-purple-600 transition-colors">
                {f.q}
                <svg className="w-5 h-5 text-gray-400 group-open:rotate-180 transition-transform flex-shrink-0 ml-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </summary>
              <p className="px-5 pb-5 text-gray-600 leading-relaxed">{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="relative bg-gradient-to-r from-purple-50 to-fuchsia-50 py-16 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(147,51,234,0.08),transparent_70%)]" />
        <div className="relative max-w-3xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-extrabold text-gray-900 mb-4">Pronto para sortear?</h2>
          <p className="text-gray-600 mb-8 text-lg">Escolha uma ferramenta e faca seu sorteio agora mesmo. Sem cadastro, sem espera.</p>
          <Link href="/sorteio-nomes" className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-purple-600 to-fuchsia-500 px-8 py-4 text-lg font-semibold text-white shadow-lg shadow-purple-500/25 hover:shadow-xl hover:shadow-purple-500/30 hover:-translate-y-0.5 transition-all">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
            </svg>
            Comecar Sorteio
          </Link>
        </div>
      </section>
    </>
  )
}
