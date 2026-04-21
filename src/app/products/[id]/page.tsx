'use client'

import { useState, useEffect, use } from 'react'
import { useCart } from '@/lib/cart'
import { StoreProvider } from '@/app/store-provider'

interface Product {
  id: string
  name: string
  description: string | null
  price: number
  compareAtPrice: number | null
  category: string
  images: string
  inStock: boolean
}

export default function ProductPage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = use(params)
  const [product, setProduct] = useState<Product | null>(null)
  const [selectedImage, setSelectedImage] = useState(0)
  const [quantity, setQuantity] = useState(1)
  const addItem = useCart(s => s.addItem)

  useEffect(() => {
    fetch(`/api/products/${resolvedParams.id}`)
      .then(res => res.json())
      .then(data => setProduct(data))
  }, [resolvedParams.id])

  if (!product) return <StoreProvider><div className="text-center py-16">Loading...</div></StoreProvider>

  const images = JSON.parse(product.images || '[]')

  const handleAddToCart = () => {
    addItem({
      id: product.id,
      name: product.name,
      price: product.price,
      image: images[0] || '',
      quantity,
    })
    alert('Added to cart!')
  }

  return (
    <StoreProvider>
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div>
            <div className="aspect-square bg-gray-100 rounded-lg overflow-hidden mb-4">
              {images[selectedImage] ? (
                <img
                  src={images[selectedImage]}
                  alt={product.name}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-gray-400">
                  No Image
                </div>
              )}
            </div>
            {images.length > 1 && (
              <div className="flex gap-2">
                {images.map((img: string, i: number) => (
                  <button
                    key={i}
                    onClick={() => setSelectedImage(i)}
                    className={`w-20 h-20 rounded overflow-hidden ${
                      selectedImage === i ? 'ring-2 ring-amber-700' : ''
                    }`}
                  >
                    <img src={img} alt="" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          <div>
            <p className="text-gray-500 mb-2">{product.category}</p>
            <h1 className="text-3xl font-serif mb-4">{product.name}</h1>
            <p className="text-2xl text-amber-700 mb-6">
              ${product.price.toFixed(2)}
              {product.compareAtPrice && product.compareAtPrice > product.price && (
                <span className="ml-3 text-lg text-gray-400 line-through">
                  ${product.compareAtPrice.toFixed(2)}
                </span>
              )}
            </p>

            {product.description && (
              <p className="text-gray-600 mb-6">{product.description}</p>
            )}

            <div className="flex items-center gap-4 mb-6">
              <label className="text-gray-600">Quantity:</label>
              <div className="flex items-center border rounded">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="px-3 py-2 hover:bg-gray-50"
                >
                  -
                </button>
                <span className="px-4 py-2">{quantity}</span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="px-3 py-2 hover:bg-gray-50"
                >
                  +
                </button>
              </div>
            </div>

            <button
              onClick={handleAddToCart}
              disabled={!product.inStock}
              className="w-full py-3 bg-amber-700 text-white rounded hover:bg-amber-800 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {product.inStock ? 'Add to Cart' : 'Out of Stock'}
            </button>

            <p className="mt-4 text-sm text-gray-500">
              {product.inStock ? 'In stock and ready to ship' : 'Currently out of stock'}
            </p>
          </div>
        </div>
      </div>
    </StoreProvider>
  )
}