'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'

const categories = ['Necklaces', 'Earrings', 'Bracelets', 'Bags', 'Watches', 'Scarves', 'Rings', 'Brooches']

interface Product {
  id: string
  name: string
  description: string | null
  price: number
  compareAtPrice: number | null
  category: string
  images: string
  inStock: boolean
  featured: boolean
}

export default function EditProductPage({ params }: { params: Promise<{ id: string }> }) {
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  const [product, setProduct] = useState<Product | null>(null)
  const [productId, setProductId] = useState('')

  useEffect(() => {
    params.then(p => {
      setProductId(p.id)
      fetch(`/api/products/${p.id}`)
        .then(res => res.json())
        .then(data => setProduct(data))
    })
  }, [params])

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setLoading(true)

    const formData = new FormData(e.currentTarget)
    
    try {
      const res = await fetch(`/api/products/${productId}`, {
        method: 'PUT',
        body: formData,
      })
      
      if (res.ok) {
        router.push('/admin/products')
      } else {
        alert('Failed to update product')
      }
    } catch {
      alert('Failed to update product')
    } finally {
      setLoading(false)
    }
  }

  if (!product) return <div>Loading...</div>

  const images = JSON.parse(product.images || '[]')

  return (
    <div>
      <h1 className="text-2xl font-serif mb-8">Edit Product</h1>
      
      <form onSubmit={handleSubmit} className="max-w-2xl space-y-6">
        <div>
          <label className="block text-sm font-medium mb-2">Name *</label>
          <input
            name="name"
            defaultValue={product.name}
            required
            className="w-full px-3 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-amber-600"
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-2">Description</label>
          <textarea
            name="description"
            defaultValue={product.description || ''}
            rows={4}
            className="w-full px-3 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-amber-600"
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium mb-2">Price *</label>
            <input
              name="price"
              type="number"
              step="0.01"
              min="0"
              defaultValue={product.price}
              required
              className="w-full px-3 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-amber-600"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-2">Compare at Price</label>
            <input
              name="compareAtPrice"
              type="number"
              step="0.01"
              min="0"
              defaultValue={product.compareAtPrice || ''}
              className="w-full px-3 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-amber-600"
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium mb-2">Category *</label>
          <select
            name="category"
            defaultValue={product.category}
            required
            className="w-full px-3 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-amber-600"
          >
            {categories.map((cat) => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium mb-2">Current Images</label>
          <div className="flex gap-2 mb-2">
            {images.map((img: string, i: number) => (
              <img key={i} src={img} alt="" className="w-20 h-20 object-cover rounded" />
            ))}
          </div>
          <label className="block text-sm font-medium mb-2">Add More Images</label>
          <input
            name="images"
            type="file"
            multiple
            accept="image/*"
            className="w-full border rounded p-2"
          />
        </div>

        <div className="flex gap-6">
          <label className="flex items-center gap-2">
            <input 
              name="inStock" 
              type="checkbox" 
              defaultChecked={product.inStock} 
            />
            <span>In Stock</span>
          </label>
          <label className="flex items-center gap-2">
            <input 
              name="featured" 
              type="checkbox" 
              defaultChecked={product.featured} 
            />
            <span>Featured</span>
          </label>
        </div>

        <div className="flex gap-4">
          <button
            type="submit"
            disabled={loading}
            className="px-6 py-2 bg-amber-700 text-white rounded hover:bg-amber-800 disabled:opacity-50"
          >
            {loading ? 'Saving...' : 'Save Changes'}
          </button>
          <button
            type="button"
            onClick={() => router.back()}
            className="px-6 py-2 border rounded hover:bg-gray-50"
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  )
}