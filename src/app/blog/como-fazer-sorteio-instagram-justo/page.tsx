import type { Metadata } from 'next'
import Breadcrumbs from '@/components/Breadcrumbs'
import MultiAd from '@/components/MultiAd'

export const metadata: Metadata = {
  title: 'Como Fazer Sorteio no Instagram Justo e Transparente',
  description:
    'Aprenda a fazer sorteios no Instagram de forma justa, transparente e dentro das regras. Passo a passo completo com dicas para evitar fraudes.',
  keywords: [
    'sorteio instagram',
    'como fazer sorteio no instagram',
    'sorteio justo instagram',
    'regras sorteio instagram',
    'sorteio transparente',
  ],
}

export default function Post() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      <Breadcrumbs
        items={[
          { label: 'Inicio', href: '/' },
          { label: 'Blog', href: '/blog' },
          { label: 'Sorteio Instagram' },
        ]}
      />
      <article className="prose prose-sm max-w-none">
        <h1>Como Fazer Sorteio no Instagram Justo e Transparente</h1>
        <p className="text-gray-500 text-sm">
          Dezembro de 2026 | 7 min de leitura
        </p>

        <p>
          Sorteios no Instagram sao uma das formas mais populares de aumentar o
          engajamento e ganhar seguidores. Mas como garantir que o sorteio seja
          justo, transparente e dentro das regras da plataforma? Neste guia
          completo, voce vai aprender o passo a passo para fazer um sorteio no
          Instagram que inspire confianca nos participantes.
        </p>

        <MultiAd className="my-6" />

        <h2>1. Defina as regras com clareza</h2>
        <p>
          Antes de publicar o sorteio, tenha as regras definidas por escrito.
          Inclua: o que sera sorteado, quem pode participar (idade minima,
          regiao), como participar (curtir, seguir, marcar amigos), data limite
          para participacao e data do sorteio. Regras claras evitam disputas e
          demonstram profissionalismo.
        </p>

        <h2>2. Siga as diretrizes do Instagram</h2>
        <p>
          O Instagram exige que todo sorteio inclua: reconhecimento de que a
          promocao nao e patrocinada, administrada ou associada ao Instagram;
          termos de elegibilidade (idade e regiao); e as regras oficiais.
          Adicione uma frase como &quot;Esta promocao nao possui qualquer relacao
          com o Instagram&quot; na descricao do post.
        </p>

        <h2>3. Use uma ferramenta de sorteio imparcial</h2>
        <p>
          Nunca faca o sorteio &quot;no olho&quot; ou escolhendo manualmente. Use
          uma ferramenta digital que garanta aleatoriedade real. Nosso{' '}
          <a href="/sorteio-nomes">Sorteio de Nomes</a> permite que voce cole a
          lista de participantes e faca o sorteio com um clique, de forma
          totalmente aleatoria e transparente. Voce pode ate gravar a tela
          durante o sorteio para publicar como prova.
        </p>

        <h2>4. Como coletar os participantes</h2>
        <p>
          A forma mais comum e pedir que as pessoas comentem no post. Para
          coletar os nomes, voce pode: copiar manualmente os comentarios (para
          sorteios pequenos), usar ferramentas que exportam comentarios do
          Instagram, ou pedir que os participantes preencham um formulario
          externo (menos comum, mas mais organizado).
        </p>
        <p>
          Se o sorteio pede para &quot;marcar amigos&quot;, conte cada comentario
          como uma participacao. Se permite multiplos comentarios, defina se cada
          comentario e uma entrada extra ou se vale apenas um por pessoa.
        </p>

        <h2>5. Grave o momento do sorteio</h2>
        <p>
          Transparencia e tudo. Grave a tela do celular ou computador mostrando
          a ferramenta de sorteio, a lista de participantes e o resultado. Poste
          o video nos Stories ou no Reels. Isso mostra que o sorteio foi
          honesto e aumenta a confianca para sorteios futuros.
        </p>

        <h2>6. Anuncie o vencedor publicamente</h2>
        <p>
          Publique o resultado no feed ou nos Stories, marcando o vencedor. De
          um prazo para o ganhador responder (geralmente 24 a 48 horas). Se nao
          responder, faca um novo sorteio entre os demais participantes. Deixe
          isso claro nas regras desde o inicio.
        </p>

        <h2>7. Erros comuns em sorteios do Instagram</h2>
        <ul>
          <li>
            <strong>Nao definir regras claras</strong> - gera reclamacoes e
            desconfianca
          </li>
          <li>
            <strong>Escolher o vencedor manualmente</strong> - aparenta
            favoritismo
          </li>
          <li>
            <strong>Nao incluir o disclaimer do Instagram</strong> - pode
            resultar em remocao do post
          </li>
          <li>
            <strong>Pedir compartilhamento como requisito</strong> - viola as
            diretrizes do Instagram (compartilhar nos Stories nao e obrigatorio)
          </li>
          <li>
            <strong>Nao dar prazo para o vencedor responder</strong> - o sorteio
            fica em aberto indefinidamente
          </li>
        </ul>

        <h2>8. Modelo de texto para sorteio</h2>
        <p>Copie e adapte este modelo para o seu post:</p>
        <blockquote>
          SORTEIO! Estamos sorteando [premio]! Para participar: 1) Siga nosso
          perfil 2) Curta este post 3) Marque 2 amigos nos comentarios. Sorteio
          dia [data] ao vivo nos Stories usando sorteio.itbooster.com.br. O ganhador
          tera 48h para responder. Esta promocao nao possui qualquer relacao com
          o Instagram.
        </blockquote>

        <MultiAd className="my-6" />

        <h2>Faca seu sorteio agora</h2>
        <p>
          Use nosso <a href="/sorteio-nomes">Sorteio de Nomes</a> para garantir
          um resultado justo e aleatorio. E gratuito, funciona no celular e nao
          precisa de cadastro. Voce tambem pode usar o{' '}
          <a href="/numero-aleatorio">Gerador de Numeros Aleatorios</a> se
          preferir sortear por numero.
        </p>

        <div className="mt-8 p-6 bg-primary-50 rounded-xl border border-primary-200">
          <h3 className="text-sm font-semibold text-gray-900 uppercase tracking-wider mb-3">
            Explore outras ferramentas gratuitas
          </h3>
          <div className="flex flex-wrap gap-2">
            <a
              href="https://texto.itbooster.com.br"
              target="_blank"
              rel="noopener noreferrer"
              className="px-3 py-1 bg-white rounded-full border text-sm hover:bg-gray-50"
            >
              Texto Facil
            </a>
            <a
              href="https://imagem.itbooster.com.br"
              target="_blank"
              rel="noopener noreferrer"
              className="px-3 py-1 bg-white rounded-full border text-sm hover:bg-gray-50"
            >
              Imagem Facil
            </a>
            <a
              href="https://gerador.itbooster.com.br"
              target="_blank"
              rel="noopener noreferrer"
              className="px-3 py-1 bg-white rounded-full border text-sm hover:bg-gray-50"
            >
              Gerador Facil
            </a>
            <a
              href="https://timer.itbooster.com.br"
              target="_blank"
              rel="noopener noreferrer"
              className="px-3 py-1 bg-white rounded-full border text-sm hover:bg-gray-50"
            >
              Timer Facil
            </a>
          </div>
        </div>
      </article>
    </div>
  )
}
