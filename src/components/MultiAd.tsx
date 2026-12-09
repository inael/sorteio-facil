'use client'
import { useEffect, useRef } from 'react'
declare global { interface Window { adsbygoogle: Record<string, unknown>[] } }
export default function MultiAd({ className = '' }: { className?: string }) {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    try { (window.adsbygoogle = window.adsbygoogle || []).push({}) } catch {}
  }, [])
  return (
    <div ref={ref} className={className}>
      <ins className="adsbygoogle" style={{ display: 'block' }} data-ad-client="ca-pub-6549371812887411" data-ad-slot="1982393284" data-ad-format="auto" data-full-width-responsive="true" />
    </div>
  )
}
