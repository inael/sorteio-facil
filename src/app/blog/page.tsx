import type { Metadata } from 'next'
import Link from 'next/link'
import Breadcrumbs from '@/components/Breadcrumbs'
import MultiAd from '@/components/MultiAd'
export const metadata: Metadata = { title: 'Blog - Dicas de Sorteios e Jogos | SorteioFacil', description: 'Artigos sobre sorteios, amigo secreto, jogos de tabuleiro e RPG.' }
const posts = [
  { slug: 'como-fazer-sorteio-instagram-justo', title: 'Como Fazer Sorteio no Instagram Justo e Transparente', desc: 'Passo a passo para fazer sorteios no Instagram de forma justa, dentro das regras e com ferramenta gratuita.' },
  { slug: 'sorteio-amigo-secreto-online-gratis', title: 'Amigo Secreto Online Gratis: Como Fazer o Sorteio pela Internet', desc: 'Faca seu amigo secreto online gratis. Sorteio automatico, sem app, funciona no celular.' },
  { slug: 'como-organizar-amigo-secreto', title: 'Como Organizar um Amigo Secreto Perfeito', desc: 'Guia completo para organizar amigo secreto em familia, empresa ou amigos.' },
  { slug: 'jogos-sorteio-sala-aula', title: '10 Jogos de Sorteio para Sala de Aula', desc: 'Ideias criativas usando sorteios para engajar alunos em atividades.' },
  { slug: 'dados-rpg-guia-iniciante', title: 'Dados de RPG: Guia para Iniciantes', desc: 'Entenda os dados D4 a D20 e quando usar cada um em jogos de RPG.' },
]
export default function Blog() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <Breadcrumbs items={[{ label: 'Inicio', href: '/' }, { label: 'Blog' }]} />
      <h1 className="text-3xl font-bold text-gray-800 mb-6">Blog</h1>
      <div className="space-y-6">
        {posts.map(p => (
          <Link key={p.slug} href={`/blog/${p.slug}`} className="block bg-white p-6 rounded-xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
            <h2 className="text-xl font-bold text-gray-800 mb-2">{p.title}</h2>
            <p className="text-gray-500 text-sm">{p.desc}</p>
            <span className="text-primary-600 text-sm font-medium mt-2 inline-block">Ler artigo &rarr;</span>
          </Link>
        ))}
      </div>
      <MultiAd className="my-8" />
    </div>
  )
}
