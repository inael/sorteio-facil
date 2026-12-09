'use client'
import { useState } from 'react'

const diceTypes = [4, 6, 8, 10, 12, 20]

export default function DadoClient() {
  const [sides, setSides] = useState(6)
  const [qty, setQty] = useState(1)
  const [results, setResults] = useState<number[]>([])
  const [rolling, setRolling] = useState(false)
  const [display, setDisplay] = useState('?')

  const roll = () => {
    if (rolling) return
    setRolling(true)
    setResults([])
    let count = 0
    const iv = setInterval(() => {
      const arr = new Uint32Array(1)
      crypto.getRandomValues(arr)
      setDisplay(String(1 + (arr[0] % sides)))
      count++
      if (count > 12) {
        clearInterval(iv)
        const rolls: number[] = []
        for (let i = 0; i < qty; i++) {
          const r = new Uint32Array(1)
          crypto.getRandomValues(r)
          rolls.push(1 + (r[0] % sides))
        }
        setResults(rolls)
        setDisplay(String(rolls[0]))
        setRolling(false)
      }
    }, 80)
  }

  const total = results.reduce((a, b) => a + b, 0)

  return (
    <div className="space-y-6">
      <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm">
        <div className="flex flex-wrap gap-2 mb-4">
          {diceTypes.map(d => (
            <button key={d} onClick={() => setSides(d)} className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${sides === d ? 'bg-primary-600 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}>D{d}</button>
          ))}
        </div>
        <div className="flex items-center gap-4 mb-4">
          <label className="text-sm text-gray-600">Quantidade: <input type="number" min={1} max={10} value={qty} onChange={e => setQty(Number(e.target.value))} className="w-16 border rounded px-2 py-1 ml-1 text-sm" /></label>
        </div>
        <button onClick={roll} disabled={rolling} className="w-full bg-primary-600 text-white py-3 rounded-lg font-semibold hover:bg-primary-700 disabled:opacity-50">{rolling ? 'Rolando...' : 'Rolar Dado'}</button>
      </div>
      <div className="text-center py-8 bg-white rounded-xl border border-gray-100 shadow-sm">
        <div className="text-6xl font-bold text-primary-600 mb-2">{display}</div>
        <div className="text-sm text-gray-400">D{sides}</div>
      </div>
      {results.length > 1 && (
        <div className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm">
          <h3 className="font-bold text-gray-800 mb-2">Resultados ({qty}D{sides}):</h3>
          <div className="flex flex-wrap gap-2 mb-2">{results.map((r, i) => <span key={i} className="bg-primary-100 text-primary-700 px-3 py-1 rounded-full text-sm font-medium">{r}</span>)}</div>
          <p className="text-sm text-gray-600 font-medium">Soma total: <span className="text-primary-600 font-bold">{total}</span></p>
        </div>
      )}
    </div>
  )
}
