import Link from 'next/link'
export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 mt-12">
      <div className="max-w-6xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          <div>
            <h3 className="text-white font-bold mb-3">SorteioFacil</h3>
            <p className="text-sm text-gray-400">Ferramentas de sorteio 100% gratuitas e sem cadastro. Funciona direto no navegador.</p>
          </div>
          <div>
            <h3 className="text-white font-bold mb-3">Ferramentas</h3>
            <div className="flex flex-col gap-1 text-sm">
              <Link href="/sorteio-nomes" className="hover:text-primary-400">Sorteio de Nomes</Link>
              <Link href="/amigo-secreto" className="hover:text-primary-400">Amigo Secreto</Link>
              <Link href="/numero-aleatorio" className="hover:text-primary-400">Numero Aleatorio</Link>
              <Link href="/roleta" className="hover:text-primary-400">Roleta Online</Link>
              <Link href="/cara-ou-coroa" className="hover:text-primary-400">Cara ou Coroa</Link>
              <Link href="/dado" className="hover:text-primary-400">Dado Online</Link>
            </div>
          </div>
          <div>
            <h3 className="text-white font-bold mb-3">Links</h3>
            <div className="flex flex-col gap-1 text-sm">
              <Link href="/blog" className="hover:text-primary-400">Blog</Link>
              <Link href="/sobre" className="hover:text-primary-400">Sobre</Link>
              <Link href="/privacidade" className="hover:text-primary-400">Privacidade</Link>
              <Link href="/termos" className="hover:text-primary-400">Termos de Uso</Link>
            </div>
          </div>
        </div>
        <div className="border-t border-gray-800 pt-6">
          <h4 className="text-xs text-gray-500 uppercase tracking-wider mb-2">Nossos Sites</h4>
          <div className="flex flex-wrap gap-3">
            <a href="https://calcula-facil-ckd.pages.dev" target="_blank" rel="noopener" className="text-gray-400 hover:text-primary-400 text-xs">CalculaFacil</a>
            <a href="https://pdf-rapido.pages.dev" target="_blank" rel="noopener" className="text-gray-400 hover:text-primary-400 text-xs">PDFRapido</a>
            <a href="https://saude-facil.pages.dev" target="_blank" rel="noopener" className="text-gray-400 hover:text-primary-400 text-xs">SaudeFacil</a>
            <a href="https://qr-facil-4qf.pages.dev" target="_blank" rel="noopener" className="text-gray-400 hover:text-primary-400 text-xs">QRFacil</a>
            <a href="https://senha-segura.pages.dev" target="_blank" rel="noopener" className="text-gray-400 hover:text-primary-400 text-xs">SenhaSegura</a>
            <a href="https://converte-facil-cso.pages.dev" target="_blank" rel="noopener" className="text-gray-400 hover:text-primary-400 text-xs">ConverteFacil</a>
            <a href="https://texto-facil-9h3.pages.dev" target="_blank" rel="noopener" className="text-gray-400 hover:text-primary-400 text-xs">TextoFacil</a>
            <a href="https://data-facil.pages.dev" target="_blank" rel="noopener" className="text-gray-400 hover:text-primary-400 text-xs">DataFacil</a>
            <a href="https://valida-facil.pages.dev" target="_blank" rel="noopener" className="text-gray-400 hover:text-primary-400 text-xs">ValidaFacil</a>
            <a href="https://cores-facil.pages.dev" target="_blank" rel="noopener" className="text-gray-400 hover:text-primary-400 text-xs">CoresFacil</a>
            <a href="https://jogos-facil.pages.dev" target="_blank" rel="noopener" className="text-gray-400 hover:text-primary-400 text-xs">JogosFacil</a>
            <a href="https://desconto-facil.pages.dev" target="_blank" rel="noopener" className="text-gray-400 hover:text-primary-400 text-xs">DescontoFacil</a>
            <a href="https://mapa-facil-bym.pages.dev" target="_blank" rel="noopener" className="text-gray-400 hover:text-primary-400 text-xs">MapaFacil</a>
            <a href="https://timer-facil.pages.dev" target="_blank" rel="noopener" className="text-gray-400 hover:text-primary-400 text-xs">TimerFacil</a>
            <a href="https://audio-facil.pages.dev" target="_blank" rel="noopener" className="text-gray-400 hover:text-primary-400 text-xs">AudioFacil</a>
            <a href="https://curriculo-facil-36r.pages.dev" target="_blank" rel="noopener" className="text-gray-400 hover:text-primary-400 text-xs">CurriculoFacil</a>
            <a href="https://gerador-facil.pages.dev" target="_blank" rel="noopener" className="text-gray-400 hover:text-primary-400 text-xs">GeradorFacil</a>
            <a href="https://nota-facil-6q5.pages.dev" target="_blank" rel="noopener" className="text-gray-400 hover:text-primary-400 text-xs">NotaFacil</a>
            <a href="https://imagem-facil.pages.dev" target="_blank" rel="noopener" className="text-gray-400 hover:text-primary-400 text-xs">ImagemFacil</a>
            <a href="https://legenda-facil-kp2vwf7lg-inaels-projects-f2dcb9b7.vercel.app" target="_blank" rel="noopener" className="text-gray-400 hover:text-primary-400 text-xs">LegendaFacil</a>
          </div>
        </div>
        <p className="text-center text-xs text-gray-500 mt-6">SorteioFacil - Ferramentas de sorteio gratuitas e online.</p>
      </div>
    </footer>
  )
}
