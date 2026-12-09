import type { Metadata } from 'next'
import Breadcrumbs from '@/components/Breadcrumbs'
import MultiAd from '@/components/MultiAd'
export const metadata: Metadata = { title: '10 Jogos de Sorteio para Sala de Aula', description: 'Ideias criativas de jogos usando sorteios para engajar alunos. Funciona em qualquer disciplina.', keywords: ['sorteio sala de aula', 'jogos sorteio professor', 'atividades aleatorias escola'] }
export default function Post() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      <Breadcrumbs items={[{ label: 'Inicio', href: '/' }, { label: 'Blog', href: '/blog' }, { label: 'Sala de Aula' }]} />
      <article className="prose prose-sm max-w-none">
        <h1>10 Jogos de Sorteio para Sala de Aula</h1>
        <p className="text-gray-500 text-sm">Dezembro de 2026 | 7 min de leitura</p>
        <p>Sorteios sao uma forma divertida e justa de engajar alunos em atividades. Eliminam a sensacao de favoritismo e adicionam um elemento de surpresa que mantem a turma atenta. Aqui estao 10 ideias testadas por professores.</p>
        <MultiAd className="my-6" />
        <h2>1. Roleta da vez</h2>
        <p>Coloque os nomes dos alunos no <a href="/sorteio-nomes">Sorteio de Nomes</a> e use para decidir quem responde a proxima pergunta. Elimina o "sempre os mesmos" e incentiva todos a se prepararem.</p>
        <h2>2. Grupos aleatorios</h2>
        <p>Use o sorteio de nomes para formar grupos de trabalho aleatorios. Sortear 2-3 nomes de cada vez e formar grupos sequenciais. Os alunos aprendem a trabalhar com colegas diferentes.</p>
        <h2>3. Desafio do dado</h2>
        <p>Use o <a href="/dado">Dado Online</a> para sortear perguntas numeradas. Cada numero corresponde a uma questao. Se o aluno acertar, ganha pontos iguais ao numero rolado.</p>
        <h2>4. Roleta de temas</h2>
        <p>Monte uma <a href="/roleta">Roleta Online</a> com topicos da materia. O aluno gira e deve falar sobre o tema sorteado por 1 minuto. Otimo para revisar conteudo antes de provas.</p>
        <h2>5. Cara ou coroa de desempate</h2>
        <p>Em competicoes entre times, use o <a href="/cara-ou-coroa">Cara ou Coroa</a> para desempatar. Simples, rapido e justo.</p>
        <MultiAd className="my-6" />
        <h2>6. Bingo de vocabulario</h2>
        <p>Sorteie numeros com o gerador de <a href="/numero-aleatorio">Numero Aleatorio</a>, cada numero corresponde a uma palavra do vocabulario. Alunos marcam na cartela se tiverem a palavra.</p>
        <h2>7. Ordem de apresentacao</h2>
        <p>Sortear a ordem de apresentacoes evita que ninguem queira ir primeiro. Use o Sorteio de Nomes e a ordem sorteada e definitiva.</p>
        <h2>8. Pergunta surpresa</h2>
        <p>No inicio da aula, role um D6. Se sair 6, ha "pergunta surpresa" valendo ponto extra. Mantem os alunos chegando preparados.</p>
        <h2>9. Escolha de atividade</h2>
        <p>Monte uma roleta com opcoes de atividade: quiz, debate, exercicios, video, jogo. O aluno do dia gira e define a dinamica da aula.</p>
        <h2>10. Sorteio de recompensas</h2>
        <p>Alunos que cumpriram tarefas na semana entram num sorteio de nomes. O vencedor ganha um brinde simples (adesivo, ponto extra, escolher o lugar). Reforco positivo funciona.</p>
        <p>Todas as ferramentas funcionam no celular do professor. Sem precisar de app ou cadastro. Acesse <a href="/">SorteioFacil</a> e use na sua proxima aula.</p>
      </article>
    </div>
  )
}
