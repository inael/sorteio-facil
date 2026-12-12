import Link from 'next/link'
type Item = { label: string; href?: string }
export default function Breadcrumbs({ items }: { items: Item[] }) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, i) => ({
      '@type': 'ListItem', position: i + 1,
      name: item.label,
      ...(item.href ? { item: 'https://sorteio.itbooster.com.br' + item.href } : {}),
    })),
  }
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <nav className="text-sm text-gray-400 mb-4" aria-label="Breadcrumb">
        {items.map((item, i) => (
          <span key={i}>
            {i > 0 && <span className="mx-1">/</span>}
            {item.href ? <Link href={item.href} className="hover:text-primary-600">{item.label}</Link> : <span>{item.label}</span>}
          </span>
        ))}
      </nav>
    </>
  )
}
