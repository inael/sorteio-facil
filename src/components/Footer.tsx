import Link from 'next/link'

const sisterSites = [
  { name: 'SenhaSegura', href: 'https://senha.itbooster.com.br' },
  { name: 'AudioFacil', href: 'https://audio.itbooster.com.br' },
  { name: 'CalculaFacil', href: 'https://calcula.itbooster.com.br' },
  { name: 'ConverteFacil', href: 'https://converte.itbooster.com.br' },
  { name: 'CoresFacil', href: 'https://cores.itbooster.com.br' },
  { name: 'CurriculoFacil', href: 'https://curriculo.itbooster.com.br' },
  { name: 'DataFacil', href: 'https://data.itbooster.com.br' },
  { name: 'DescontoFacil', href: 'https://desconto.itbooster.com.br' },
  { name: 'GeradorFacil', href: 'https://gerador.itbooster.com.br' },
  { name: 'ImagemFacil', href: 'https://imagem.itbooster.com.br' },
  { name: 'JogosFacil', href: 'https://jogos.itbooster.com.br' },
  { name: 'LegendaFacil', href: 'https://legenda.itbooster.com.br' },
  { name: 'MapaFacil', href: 'https://mapa.itbooster.com.br' },
  { name: 'NotaFacil', href: 'https://nota.itbooster.com.br' },
  { name: 'PDFRapido', href: 'https://pdf.itbooster.com.br' },
  { name: 'QRFacil', href: 'https://qr.itbooster.com.br' },
  { name: 'SaudeFacil', href: 'https://saude.itbooster.com.br' },
  { name: 'TextoFacil', href: 'https://texto.itbooster.com.br' },
  { name: 'TimerFacil', href: 'https://timer.itbooster.com.br' },
  { name: 'ValidaFacil', href: 'https://valida.itbooster.com.br' },
]

export default function Footer() {
  return (
    <footer className="bg-gray-50 border-t border-gray-100 mt-16">
      <div className="max-w-6xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-10">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-purple-600 to-fuchsia-500 flex items-center justify-center">
                <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                </svg>
              </div>
              <span className="font-bold text-gray-900">SorteioFacil</span>
            </div>
            <p className="text-sm text-gray-500 leading-relaxed">
              Ferramentas de sorteio 100% gratuitas e sem cadastro. Resultados verdadeiramente aleatorios direto no navegador.
            </p>
          </div>

          {/* Ferramentas */}
          <div>
            <h3 className="text-sm font-semibold text-gray-900 uppercase tracking-wider mb-3">Ferramentas</h3>
            <div className="flex flex-col gap-2 text-sm">
              <Link href="/sorteio-nomes" className="text-gray-500 hover:text-purple-600 transition-colors">Sorteio de Nomes</Link>
              <Link href="/amigo-secreto" className="text-gray-500 hover:text-purple-600 transition-colors">Amigo Secreto</Link>
              <Link href="/numero-aleatorio" className="text-gray-500 hover:text-purple-600 transition-colors">Numero Aleatorio</Link>
              <Link href="/roleta" className="text-gray-500 hover:text-purple-600 transition-colors">Roleta Online</Link>
              <Link href="/cara-ou-coroa" className="text-gray-500 hover:text-purple-600 transition-colors">Cara ou Coroa</Link>
              <Link href="/dado" className="text-gray-500 hover:text-purple-600 transition-colors">Dado Online</Link>
            </div>
          </div>

          {/* Institucional */}
          <div>
            <h3 className="text-sm font-semibold text-gray-900 uppercase tracking-wider mb-3">Institucional</h3>
            <div className="flex flex-col gap-2 text-sm">
              <Link href="/blog" className="text-gray-500 hover:text-purple-600 transition-colors">Blog</Link>
              <Link href="/sobre" className="text-gray-500 hover:text-purple-600 transition-colors">Sobre</Link>
              <Link href="/privacidade" className="text-gray-500 hover:text-purple-600 transition-colors">Privacidade</Link>
              <Link href="/termos" className="text-gray-500 hover:text-purple-600 transition-colors">Termos de Uso</Link>
            </div>
          </div>

          {/* Mais Ferramentas */}
          <div>
            <h3 className="text-sm font-semibold text-gray-900 uppercase tracking-wider mb-3">Mais Ferramentas</h3>
            <div className="flex flex-wrap gap-1.5">
              {sisterSites.map(s => (
                <a key={s.href} href={s.href} target="_blank" rel="noopener" className="bg-gray-100 text-gray-600 rounded-full px-3 py-1 text-xs hover:bg-purple-50 hover:text-purple-600 transition-colors">
                  {s.name}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-gray-200 pt-6 flex flex-col md:flex-row items-center justify-between gap-3">
          <p className="text-xs text-gray-400">&copy; {new Date().getFullYear()} SorteioFacil - Ferramentas de sorteio gratuitas e online.</p>
          <p className="text-xs text-gray-400">
            Feito com cuidado por{' '}
            <a href="https://itbooster.com.br" target="_blank" rel="noopener" className="text-purple-500 hover:text-purple-600 transition-colors">
              IT Booster
            </a>
          </p>
        </div>
      </div>
    </footer>
  )
}
