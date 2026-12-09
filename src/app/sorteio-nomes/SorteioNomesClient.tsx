'use client'
import { useState, useRef } from 'react'

export default function SorteioNomesClient() {
  const [text, setText] = useState('')
  const [qty, setQty] = useState(1)
  const [result, setResult] = useState<string[]>([])
  const [spinning, setSpinning] = useState(false)
  const displayRef = useRef<HTMLDivElement>(null)

  const sortear = () => {
    const names = text.split('\n').map(n => n.trim()).filter(Boolean)
    if (names.length < 2) return
    setSpinning(true)
    setResult([])
    const arr = new Uint32Array(1)
    let count = 0
    const interval = setInterval(() => {
      crypto.getRandomValues(arr)
      const idx = arr[0] % names.length
      if (displayRef.current) displayRef.current.textContent = names[idx]
      count++
      if (count > 20) {
        clearInterval(interval)
        const pool = [...names]
        const winners: string[] = []
        for (let i = 0; i < Math.min(qty, pool.length); i++) {
          const r = new Uint32Array(1)
          crypto.getRandomValues(r)
          const wi = r[0] % pool.length
          winners.push(pool.splice(wi, 1)[0])
        }
        setResult(winners)
        setSpinning(false)
        if (displayRef.current) displayRef.current.textContent = winners[0]
      }
    }, 80)
  }

  const names = text.split('\n').map(n => n.trim()).filter(Boolean)

  return (
    <div className="space-y-6">
      <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm">
        <textarea value={text} onChange={e => setText(e.target.value)} placeholder="Cole os nomes aqui (um por linha)" rows={6} className="w-full border rounded-lg px-3 py-2 text-sm resize-y mb-3" />
        <div className="flex items-center gap-4 mb-4">
          <label className="text-sm text-gray-600">Sortear <input type="number" min={1} max={names.length || 1} value={qty} onChange={e => setQty(Number(e.target.value))} className="w-16 border rounded px-2 py-1 mx-1 text-sm" /> nome(s)</label>
          <span className="text-xs text-gray-400">{names.length} nomes na lista</span>
        </div>
        <button onClick={sortear} disabled={names.length < 2 || spinning} className="w-full bg-primary-600 text-white py-3 rounded-lg font-semibold hover:bg-primary-700 disabled:opacity-50 transition-colors">
          {spinning ? 'Sorteando...' : 'Sortear'}
        </button>
      </div>
      <div ref={displayRef} className="text-center text-3xl font-bold text-primary-600 py-6 bg-white rounded-xl border border-gray-100 shadow-sm min-h-[80px] flex items-center justify-center">
        {result.length === 0 ? '?' : ''}
      </div>
      {result.length > 0 && (
        <div className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm">
          <h3 className="font-bold text-gray-800 mb-2">Resultado:</h3>
          <ol className="list-decimal list-inside space-y-1">
            {result.map((r, i) => <li key={i} className="text-primary-700 font-medium">{r}</li>)}
          </ol>
        </div>
      )}
    </div>
  )
}
