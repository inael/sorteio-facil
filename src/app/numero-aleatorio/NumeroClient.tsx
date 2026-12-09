'use client'
import { useState } from 'react'

export default function NumeroClient() {
  const [min, setMin] = useState(1)
  const [max, setMax] = useState(100)
  const [qty, setQty] = useState(1)
  const [unique, setUnique] = useState(true)
  const [results, setResults] = useState<number[]>([])
  const [animating, setAnimating] = useState(false)
  const [display, setDisplay] = useState('?')

  const gerar = () => {
    if (min >= max) return
    if (unique && qty > (max - min + 1)) return
    setAnimating(true)
    let count = 0
    const iv = setInterval(() => {
      const arr = new Uint32Array(1)
      crypto.getRandomValues(arr)
      setDisplay(String(min + (arr[0] % (max - min + 1))))
      count++
      if (count > 15) {
        clearInterval(iv)
        const nums: number[] = []
        const pool = unique ? new Set<number>() : null
        for (let i = 0; i < qty; i++) {
          let n: number
          do {
            const r = new Uint32Array(1)
            crypto.getRandomValues(r)
            n = min + (r[0] % (max - min + 1))
          } while (pool && pool.has(n))
          nums.push(n)
          pool?.add(n)
        }
        setResults(nums)
        setDisplay(String(nums[0]))
        setAnimating(false)
      }
    }, 60)
  }

  return (
    <div className="space-y-6">
      <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
          <div><label className="text-xs text-gray-500">Minimo</label><input type="number" value={min} onChange={e => setMin(Number(e.target.value))} className="w-full border rounded-lg px-3 py-2 text-sm" /></div>
          <div><label className="text-xs text-gray-500">Maximo</label><input type="number" value={max} onChange={e => setMax(Number(e.target.value))} className="w-full border rounded-lg px-3 py-2 text-sm" /></div>
          <div><label className="text-xs text-gray-500">Quantidade</label><input type="number" min={1} max={100} value={qty} onChange={e => setQty(Number(e.target.value))} className="w-full border rounded-lg px-3 py-2 text-sm" /></div>
          <div className="flex items-end"><label className="flex items-center gap-2 text-sm text-gray-600"><input type="checkbox" checked={unique} onChange={e => setUnique(e.target.checked)} /> Sem repetir</label></div>
        </div>
        <button onClick={gerar} disabled={animating} className="w-full bg-primary-600 text-white py-3 rounded-lg font-semibold hover:bg-primary-700 disabled:opacity-50">{animating ? 'Gerando...' : 'Gerar'}</button>
      </div>
      <div className="text-center text-5xl font-bold text-primary-600 py-8 bg-white rounded-xl border border-gray-100 shadow-sm">{display}</div>
      {results.length > 1 && (
        <div className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm">
          <h3 className="font-bold text-gray-800 mb-2">Todos os numeros:</h3>
          <div className="flex flex-wrap gap-2">{results.map((n, i) => <span key={i} className="bg-primary-100 text-primary-700 px-3 py-1 rounded-full text-sm font-medium">{n}</span>)}</div>
        </div>
      )}
    </div>
  )
}
