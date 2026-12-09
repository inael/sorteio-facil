'use client'
import { useState, useRef, useCallback, useEffect } from 'react'

const COLORS = ['#f43f5e','#8b5cf6','#3b82f6','#10b981','#f59e0b','#ec4899','#06b6d4','#ef4444','#84cc16','#6366f1']

export default function RoletaClient() {
  const [options, setOptions] = useState(['Opcao 1', 'Opcao 2', 'Opcao 3', 'Opcao 4'])
  const [spinning, setSpinning] = useState(false)
  const [result, setResult] = useState('')
  const [rotation, setRotation] = useState(0)
  const canvasRef = useRef<HTMLCanvasElement>(null)

  const drawWheel = useCallback((rot: number) => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return
    const size = 300
    canvas.width = size * 2
    canvas.height = size * 2
    ctx.clearRect(0, 0, size * 2, size * 2)
    const cx = size, cy = size, r = size - 10
    const slice = (2 * Math.PI) / options.length
    ctx.save()
    ctx.translate(cx, cy)
    ctx.rotate((rot * Math.PI) / 180)
    ctx.translate(-cx, -cy)
    options.forEach((opt, i) => {
      const start = i * slice
      const end = start + slice
      ctx.beginPath()
      ctx.moveTo(cx, cy)
      ctx.arc(cx, cy, r, start, end)
      ctx.closePath()
      ctx.fillStyle = COLORS[i % COLORS.length]
      ctx.fill()
      ctx.save()
      ctx.translate(cx, cy)
      ctx.rotate(start + slice / 2)
      ctx.fillStyle = '#fff'
      ctx.font = 'bold 14px sans-serif'
      ctx.textAlign = 'center'
      ctx.fillText(opt.length > 12 ? opt.slice(0, 12) + '..' : opt, r * 0.6, 5)
      ctx.restore()
    })
    ctx.restore()
    // pointer
    ctx.beginPath()
    ctx.moveTo(cx + r + 5, cy)
    ctx.lineTo(cx + r - 20, cy - 12)
    ctx.lineTo(cx + r - 20, cy + 12)
    ctx.closePath()
    ctx.fillStyle = '#1f2937'
    ctx.fill()
  }, [options])

  const spin = () => {
    if (options.length < 2 || spinning) return
    setSpinning(true)
    setResult('')
    const arr = new Uint32Array(1)
    crypto.getRandomValues(arr)
    const extra = 1800 + (arr[0] % 360)
    const target = rotation + extra
    let current = rotation
    const start = performance.now()
    const duration = 3000
    const animate = (now: number) => {
      const elapsed = now - start
      const progress = Math.min(elapsed / duration, 1)
      const ease = 1 - Math.pow(1 - progress, 3)
      current = rotation + (target - rotation) * ease
      drawWheel(current)
      if (progress < 1) {
        requestAnimationFrame(animate)
      } else {
        setRotation(target % 360)
        const slice = 360 / options.length
        const normalized = (360 - (target % 360)) % 360
        const idx = Math.floor(normalized / slice) % options.length
        setResult(options[idx])
        setSpinning(false)
      }
    }
    requestAnimationFrame(animate)
  }

  const addOpt = () => setOptions([...options, `Opcao ${options.length + 1}`])
  const updateOpt = (i: number, v: string) => { const o = [...options]; o[i] = v; setOptions(o) }
  const removeOpt = (i: number) => { if (options.length > 2) setOptions(options.filter((_, idx) => idx !== i)) }

  useEffect(() => { drawWheel(rotation) }, [options, rotation, drawWheel])
  
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm space-y-2">
          {options.map((o, i) => (
            <div key={i} className="flex gap-2">
              <span className="w-4 h-4 rounded-full mt-2 shrink-0" style={{ backgroundColor: COLORS[i % COLORS.length] }} />
              <input type="text" value={o} onChange={e => updateOpt(i, e.target.value)} className="flex-1 border rounded px-2 py-1 text-sm" />
              {options.length > 2 && <button onClick={() => removeOpt(i)} className="text-red-400 text-xs">X</button>}
            </div>
          ))}
          <button onClick={addOpt} className="text-sm text-primary-600 hover:text-primary-700">+ Adicionar</button>
        </div>
        <div className="flex flex-col items-center">
          <canvas ref={canvasRef} className="max-w-full" style={{ width: 300, height: 300 }} />
          <button onClick={spin} disabled={spinning} className="mt-4 bg-primary-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-primary-700 disabled:opacity-50">{spinning ? 'Girando...' : 'Girar!'}</button>
        </div>
      </div>
      {result && <div className="text-center text-2xl font-bold text-primary-600 py-4 bg-white rounded-xl border border-gray-100 shadow-sm">Resultado: {result}</div>}
    </div>
  )
}
