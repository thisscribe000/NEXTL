'use client'

import Link from 'next/link'
import { useSearchParams } from 'next/navigation'

interface Product {
  id: string
  name: string
  price: number
  category: string
  images: string
}

interface ProductListProps {
  products: Product[]
  category?: string
  sort?: string
}

const categories = ['All', 'Necklaces', 'Earrings', 'Bracelets', 'Bags', 'Watches', 'Scarves', 'Rings', 'Brooches']

export default function ProductList({ products, category: initialCategory, sort: initialSort }: ProductListProps) {
  const searchParams = useSearchParams()
  const category = searchParams.get('category') || initialCategory
  const sort = searchParams.get('sort') || initialSort || ''

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-serif mb-8">All Products</h1>

      <div className="flex flex-wrap gap-4 mb-8">
        {categories.map((cat) => (
          <Link
            key={cat}
            href={`/products${cat === 'All' ? '' : `?category=${cat}`}`}
            className={`px-4 py-2 rounded-full ${
              (cat === 'All' && !category) || category === cat
                ? 'bg-amber-700 text-white'
                : 'bg-gray-100 hover:bg-gray-200'
            }`}
          >
            {cat}
          </Link>
        ))}
      </div>

      <div className="flex justify-end mb-8">
        <select
          className="border rounded px-3 py-2"
          value={sort}
          onChange={(e) => {
            const value = e.target.value
            window.location.href = `/products${value ? `?sort=${value}` : ''}`
          }}
        >
          <option value="">Newest</option>
          <option value="price-asc">Price: Low to High</option>
          <option value="price-desc">Price: High to Low</option>
        </select>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {products.map((product) => {
          const images = JSON.parse(product.images || '[]')
          return (
            <Link
              key={product.id}
              href={`/products/${product.id}`}
              className="group bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-md transition"
            >
              <div className="aspect-square relative bg-gray-100">
                {images[0] ? (
                  <img
                    src={images[0]}
                    alt={product.name}
                    className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition duration-300"
                  />
                ) : (
                  <div className="absolute inset-0 flex items-center justify-center text-gray-400">
                    No Image
                  </div>
                )}
              </div>
              <div className="p-4">
                <p className="text-sm text-gray-500 mb-1">{product.category}</p>
                <h3 className="font-medium mb-1">{product.name}</h3>
                <p className="text-amber-700">
                  ${product.price.toFixed(2)}
                </p>
              </div>
            </Link>
          )
        })}
      </div>

      {products.length === 0 && (
        <p className="text-center text-gray-500 py-16">No products found</p>
      )}
    </div>
  )
}