import type { Metadata } from 'next'
import Breadcrumbs from '@/components/Breadcrumbs'
import MultiAd from '@/components/MultiAd'
export const metadata: Metadata = { title: 'Dados de RPG: Guia Completo para Iniciantes', description: 'Entenda os dados D4, D6, D8, D10, D12 e D20. Quando usar cada um em RPG. Historia e curiosidades.', keywords: ['dados rpg', 'd20', 'dados dungeons dragons', 'dado de rpg online'] }
export default function Post() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      <Breadcrumbs items={[{ label: 'Inicio', href: '/' }, { label: 'Blog', href: '/blog' }, { label: 'Dados RPG' }]} />
      <article className="prose prose-sm max-w-none">
        <h1>Dados de RPG: Guia para Iniciantes</h1>
        <p className="text-gray-500 text-sm">Dezembro de 2026 | 9 min de leitura</p>
        <p>Se voce esta comecando no mundo do RPG de mesa, os dados podem parecer confusos. Por que tantos formatos? Quando usar cada um? Neste guia, explicamos tudo sobre os dados poliedricos, do classico D6 ao iconcico D20, com exemplos praticos.</p>
        <MultiAd className="my-6" />
        <h2>Os 7 dados classicos</h2>
        <p>Um conjunto padrao de dados de RPG tem 7 pecas: D4, D6, D8, D10, D10 percentual, D12 e D20. O "D" vem de "dice" (dado em ingles) e o numero indica a quantidade de faces.</p>
        <h3>D4 - Tetraedro</h3>
        <p>Formato de piramide com 4 faces. Usado para dano de armas pequenas (adagas, dardos) e magias fracas. Resultado lido no vertice de cima. E o dado mais desconfortavel de pisar descalco.</p>
        <h3>D6 - Cubo</h3>
        <p>O dado mais conhecido. 6 faces. Usado para dano de espadas, bolas de fogo e muitas mecanicas. Varios jogos pedem "2D6" (rolar 2 dados e somar). O D6 e o dado padrao em jogos de tabuleiro como War.</p>
        <h3>D8 - Octaedro</h3>
        <p>8 faces. Dano de armas medias como espada longa e macaneta. Tambem usado para curar (magias de cura em D&D geralmente curam 1D8 pontos).</p>
        <h3>D10 - Decaedro</h3>
        <p>10 faces (0-9). Dano de armas pesadas. Dois D10 juntos formam a rolagem percentual (00-99 ou 1-100). Usado em sistemas como Call of Cthulhu.</p>
        <h3>D12 - Dodecaedro</h3>
        <p>12 faces. O dado menos usado do conjunto padrao. Dano de machados grandes e algumas magias poderosas. Barbaros em D&D 5e usam D12 para pontos de vida.</p>
        <h3>D20 - Icosaedro</h3>
        <p>20 faces. O dado mais iconico do RPG. Usado para quase todas as rolagens de habilidade, ataque e salvaguarda em D&D. Rolar "nat 20" (resultado natural 20) e sempre um acerto critico - motivo de comemoracao em qualquer mesa.</p>
        <MultiAd className="my-6" />
        <h2>Quando usar cada dado</h2>
        <p>Em D&D 5e (o sistema mais popular), o mestre geralmente pede: "role um D20 e some seu modificador" para ataques e testes de habilidade. Para dano, o tipo de arma ou magia define o dado. Uma adaga faz 1D4, uma espada longa 1D8 e uma bola de fogo 8D6.</p>
        <h2>Dados virtuais vs fisicos</h2>
        <p>Dados fisicos sao parte da experiencia tatil do RPG. Mas dados virtuais sao praticos para sessoes online, jogos rapidos ou quando voce esqueceu o kit. Use nosso <a href="/dado">Dado Online</a> que suporta D4 a D20 com multiplos dados e soma automatica. Gratuito e sem cadastro.</p>
        <h2>Dica para iniciantes</h2>
        <p>Nao precisa comprar todos os dados de uma vez. Um kit basico de 7 dados custa R$15-30. Para comecar, basta um D20 e 2-3 D6. O restante o mestre pode emprestar ou voce pode usar dados virtuais. O importante e se divertir na mesa.</p>
      
        {/* Ferramentas relacionadas */}
        <div className="mt-8 p-6 bg-primary-50 rounded-xl border border-primary-200">
          <h3 className="text-sm font-semibold text-gray-900 uppercase tracking-wider mb-3">Explore outras ferramentas gratuitas</h3>
          <div className="flex flex-wrap gap-2">
            <a href="https://gerador-facil.pages.dev" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-gray-200 text-sm text-primary-600 hover:underline transition-colors">
              GeradorFacil <span className="text-gray-400">- Geradores online</span>
            </a>
            <a href="https://jogos-facil.pages.dev" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-gray-200 text-sm text-primary-600 hover:underline transition-colors">
              JogosFacil <span className="text-gray-400">- Jogos online gratis</span>
            </a>
            <a href="https://calcula-facil-ckd.pages.dev" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-gray-200 text-sm text-primary-600 hover:underline transition-colors">
              CalculaFacil <span className="text-gray-400">- Calculadoras financeiras</span>
            </a>
          </div>
        </div>
      </article>
    </div>
  )
}
