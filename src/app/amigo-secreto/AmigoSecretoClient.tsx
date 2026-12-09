'use client'
import { useState } from 'react'

export default function AmigoSecretoClient() {
  const [names, setNames] = useState<string[]>(['', '', ''])
  const [pairs, setPairs] = useState<Map<string, string>>(new Map())
  const [revealed, setRevealed] = useState<Set<string>>(new Set())

  const addName = () => setNames([...names, ''])
  const updateName = (i: number, v: string) => { const n = [...names]; n[i] = v; setNames(n) }
  const removeName = (i: number) => { if (names.length > 3) setNames(names.filter((_, idx) => idx !== i)) }

  const sortear = () => {
    const valid = names.map(n => n.trim()).filter(Boolean)
    if (valid.length < 3) return
    const shuffled = [...valid]
    for (let i = shuffled.length - 1; i > 0; i--) {
      const arr = new Uint32Array(1)
      crypto.getRandomValues(arr)
      const j = arr[0] % (i + 1)
      ;[shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]]
    }
    const p = new Map<string, string>()
    for (let i = 0; i < shuffled.length; i++) {
      p.set(shuffled[i], shuffled[(i + 1) % shuffled.length])
    }
    setPairs(p)
    setRevealed(new Set())
  }

  const reveal = (name: string) => setRevealed(new Set([...revealed, name]))

  return (
    <div className="space-y-6">
      <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm space-y-3">
        {names.map((n, i) => (
          <div key={i} className="flex gap-2">
            <input type="text" value={n} onChange={e => updateName(i, e.target.value)} placeholder={`Participante ${i + 1}`} className="flex-1 border rounded-lg px-3 py-2 text-sm" />
            {names.length > 3 && <button onClick={() => removeName(i)} className="text-red-400 hover:text-red-600 px-2">X</button>}
          </div>
        ))}
        <div className="flex gap-3">
          <button onClick={addName} className="text-sm text-primary-600 hover:text-primary-700 font-medium">+ Adicionar</button>
          <button onClick={sortear} disabled={names.filter(n => n.trim()).length < 3} className="flex-1 bg-primary-600 text-white py-2 rounded-lg font-semibold hover:bg-primary-700 disabled:opacity-50">Sortear Amigo Secreto</button>
        </div>
      </div>
      {pairs.size > 0 && (
        <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm">
          <h3 className="font-bold text-gray-800 mb-4">Clique no seu nome para revelar:</h3>
          <div className="space-y-2">
            {Array.from(pairs.entries()).map(([giver, receiver]) => (
              <div key={giver} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <span className="font-medium text-gray-700">{giver}</span>
                {revealed.has(giver) ? (
                  <span className="text-primary-600 font-bold">Tirou: {receiver}</span>
                ) : (
                  <button onClick={() => reveal(giver)} className="bg-primary-100 text-primary-700 px-3 py-1 rounded text-sm hover:bg-primary-200">Revelar</button>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
