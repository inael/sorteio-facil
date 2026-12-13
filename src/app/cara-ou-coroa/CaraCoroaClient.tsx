'use client'
import { useState } from 'react'

export default function CaraCoroaClient() {
  const [result, setResult] = useState<'cara' | 'coroa' | null>(null)
  const [flipping, setFlipping] = useState(false)
  const [history, setHistory] = useState<string[]>([])

  const flip = () => {
    if (flipping) return
    setFlipping(true)
    setResult(null)
    setTimeout(() => {
      const arr = new Uint32Array(1)
      crypto.getRandomValues(arr)
      const r = arr[0] % 2 === 0 ? 'cara' : 'coroa'
      setResult(r)
      setHistory(h => [r, ...h].slice(0, 20))
      setFlipping(false)
    }, 1200)
  }

  const caras = history.filter(h => h === 'cara').length
  const coroas = history.filter(h => h === 'coroa').length

  return (
    <div className="space-y-6">
      <div className="flex flex-col items-center bg-white p-8 rounded-xl border border-gray-100 shadow-sm">
        <button onClick={flip} disabled={flipping} className="relative w-40 h-40 rounded-full cursor-pointer focus:outline-none" style={{ perspective: '400px' }}>
          <div className={`w-full h-full rounded-full flex items-center justify-center text-white font-bold text-2xl transition-transform duration-1000 ${flipping ? 'animate-spin' : ''}`} style={{ backgroundColor: result === 'coroa' ? '#d946ef' : '#9333ea', transformStyle: 'preserve-3d' }}>
            {flipping ? '...' : result ? (result === 'cara' ? 'CARA' : 'COROA') : 'JOGAR'}
          </div>
        </button>
        {result && <p className="mt-4 text-xl font-bold text-gray-800">Resultado: <span className="text-primary-600">{result.toUpperCase()}</span></p>}
        <p className="text-sm text-gray-400 mt-2">Clique na moeda para jogar</p>
      </div>
      {history.length > 0 && (
        <div className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm">
          <div className="flex justify-between items-center mb-3">
            <h3 className="font-bold text-gray-800">Historico ({history.length} jogadas)</h3>
            <div className="text-sm text-gray-500">Cara: {caras} | Coroa: {coroas}</div>
          </div>
          <div className="flex flex-wrap gap-1">
            {history.map((h, i) => (
              <span key={i} className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold text-white ${h === 'cara' ? 'bg-purple-600' : 'bg-fuchsia-500'}`}>{h === 'cara' ? 'C' : 'K'}</span>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
