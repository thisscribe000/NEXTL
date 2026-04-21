'use client'

import { useRouter, useSearchParams } from 'next/navigation'

export function ProductSort() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const sort = searchParams.get('sort') || ''

  const handleChange = (value: string) => {
    const current = new URLSearchParams(Array.from(searchParams.entries()))
    if (value) {
      current.set('sort', value)
    } else {
      current.delete('sort')
    }
    router.push(`/products?${current.toString()}`)
  }

  return (
    <div className="flex justify-end mb-8">
      <select
        className="border rounded px-3 py-2"
        value={sort}
        onChange={(e) => handleChange(e.target.value)}
      >
        <option value="">Newest</option>
        <option value="price-asc">Price: Low to High</option>
        <option value="price-desc">Price: High to Low</option>
      </select>
    </div>
  )
}