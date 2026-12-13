import Link from 'next/link'
export default function Footer() {
  return (
    <footer className="bg-gray-50 border-t border-gray-100 mt-16">
      <div className="max-w-6xl mx-auto px-4 py-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          <div>
            <h3 className="text-gray-900 font-bold mb-3">SorteioFacil</h3>
            <p className="text-sm text-gray-500 leading-relaxed">Ferramentas de sorteio 100% gratuitas e sem cadastro. Funciona direto no navegador.</p>
          </div>
          <div>
            <h3 className="text-gray-900 font-bold mb-3">Ferramentas</h3>
            <div className="flex flex-col gap-1.5 text-sm">
              <Link href="/sorteio-nomes" className="text-gray-500 hover:text-gray-700 transition-colors">Sorteio de Nomes</Link>
              <Link href="/amigo-secreto" className="text-gray-500 hover:text-gray-700 transition-colors">Amigo Secreto</Link>
              <Link href="/numero-aleatorio" className="text-gray-500 hover:text-gray-700 transition-colors">Numero Aleatorio</Link>
              <Link href="/roleta" className="text-gray-500 hover:text-gray-700 transition-colors">Roleta Online</Link>
              <Link href="/cara-ou-coroa" className="text-gray-500 hover:text-gray-700 transition-colors">Cara ou Coroa</Link>
              <Link href="/dado" className="text-gray-500 hover:text-gray-700 transition-colors">Dado Online</Link>
            </div>
          </div>
          <div>
            <h3 className="text-gray-900 font-bold mb-3">Links</h3>
            <div className="flex flex-col gap-1.5 text-sm">
              <Link href="/blog" className="text-gray-500 hover:text-gray-700 transition-colors">Blog</Link>
              <Link href="/sobre" className="text-gray-500 hover:text-gray-700 transition-colors">Sobre</Link>
              <Link href="/privacidade" className="text-gray-500 hover:text-gray-700 transition-colors">Privacidade</Link>
              <Link href="/termos" className="text-gray-500 hover:text-gray-700 transition-colors">Termos de Uso</Link>
            </div>
          </div>
        </div>
        <div className="border-t border-gray-200 pt-6">
          <h4 className="text-xs text-gray-400 uppercase tracking-wider mb-3">Nossos Sites</h4>
          <div className="flex flex-wrap gap-3">
            <a href="https://calcula.itbooster.com.br" target="_blank" rel="noopener" className="text-xs text-gray-400 hover:text-gray-600 transition-colors">CalculaFacil</a>
            <a href="https://pdf.itbooster.com.br" target="_blank" rel="noopener" className="text-xs text-gray-400 hover:text-gray-600 transition-colors">PDFRapido</a>
            <a href="https://saude.itbooster.com.br" target="_blank" rel="noopener" className="text-xs text-gray-400 hover:text-gray-600 transition-colors">SaudeFacil</a>
            <a href="https://qr.itbooster.com.br" target="_blank" rel="noopener" className="text-xs text-gray-400 hover:text-gray-600 transition-colors">QRFacil</a>
            <a href="https://senha.itbooster.com.br" target="_blank" rel="noopener" className="text-xs text-gray-400 hover:text-gray-600 transition-colors">SenhaSegura</a>
            <a href="https://converte.itbooster.com.br" target="_blank" rel="noopener" className="text-xs text-gray-400 hover:text-gray-600 transition-colors">ConverteFacil</a>
            <a href="https://texto.itbooster.com.br" target="_blank" rel="noopener" className="text-xs text-gray-400 hover:text-gray-600 transition-colors">TextoFacil</a>
            <a href="https://data.itbooster.com.br" target="_blank" rel="noopener" className="text-xs text-gray-400 hover:text-gray-600 transition-colors">DataFacil</a>
            <a href="https://valida.itbooster.com.br" target="_blank" rel="noopener" className="text-xs text-gray-400 hover:text-gray-600 transition-colors">ValidaFacil</a>
            <a href="https://cores.itbooster.com.br" target="_blank" rel="noopener" className="text-xs text-gray-400 hover:text-gray-600 transition-colors">CoresFacil</a>
            <a href="https://jogos.itbooster.com.br" target="_blank" rel="noopener" className="text-xs text-gray-400 hover:text-gray-600 transition-colors">JogosFacil</a>
            <a href="https://desconto.itbooster.com.br" target="_blank" rel="noopener" className="text-xs text-gray-400 hover:text-gray-600 transition-colors">DescontoFacil</a>
            <a href="https://mapa.itbooster.com.br" target="_blank" rel="noopener" className="text-xs text-gray-400 hover:text-gray-600 transition-colors">MapaFacil</a>
            <a href="https://timer.itbooster.com.br" target="_blank" rel="noopener" className="text-xs text-gray-400 hover:text-gray-600 transition-colors">TimerFacil</a>
            <a href="https://audio.itbooster.com.br" target="_blank" rel="noopener" className="text-xs text-gray-400 hover:text-gray-600 transition-colors">AudioFacil</a>
            <a href="https://curriculo.itbooster.com.br" target="_blank" rel="noopener" className="text-xs text-gray-400 hover:text-gray-600 transition-colors">CurriculoFacil</a>
            <a href="https://gerador.itbooster.com.br" target="_blank" rel="noopener" className="text-xs text-gray-400 hover:text-gray-600 transition-colors">GeradorFacil</a>
            <a href="https://nota.itbooster.com.br" target="_blank" rel="noopener" className="text-xs text-gray-400 hover:text-gray-600 transition-colors">NotaFacil</a>
            <a href="https://imagem.itbooster.com.br" target="_blank" rel="noopener" className="text-xs text-gray-400 hover:text-gray-600 transition-colors">ImagemFacil</a>
            <a href="https://legenda.itbooster.com.br" target="_blank" rel="noopener" className="text-xs text-gray-400 hover:text-gray-600 transition-colors">LegendaFacil</a>
          </div>
        </div>
        <p className="text-center text-xs text-gray-400 mt-8">&copy; {new Date().getFullYear()} SorteioFacil - Ferramentas de sorteio gratuitas e online.</p>
      </div>
    </footer>
  )
}
