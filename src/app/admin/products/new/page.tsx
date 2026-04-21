'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'

const categories = ['Necklaces', 'Earrings', 'Bracelets', 'Bags', 'Watches', 'Scarves', 'Rings', 'Brooches']

export default function NewProductPage() {
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  const [images, setImages] = useState<File[]>([])

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setLoading(true)

    const formData = new FormData(e.currentTarget)
    
    try {
      const res = await fetch('/api/products', {
        method: 'POST',
        body: formData,
      })
      
      if (res.ok) {
        router.push('/admin/products')
      } else {
        alert('Failed to create product')
      }
    } catch {
      alert('Failed to create product')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div>
      <h1 className="text-2xl font-serif mb-8">Add Product</h1>
      
      <form onSubmit={handleSubmit} className="max-w-2xl space-y-6">
        <div>
          <label className="block text-sm font-medium mb-2">Name *</label>
          <input
            name="name"
            required
            className="w-full px-3 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-amber-600"
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-2">Description</label>
          <textarea
            name="description"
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
              className="w-full px-3 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-amber-600"
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium mb-2">Category *</label>
          <select
            name="category"
            required
            className="w-full px-3 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-amber-600"
          >
            {categories.map((cat) => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium mb-2">Images</label>
          <input
            name="images"
            type="file"
            multiple
            accept="image/*"
            onChange={(e) => setImages(Array.from(e.target.files || []))}
            className="w-full border rounded p-2"
          />
          {images.length > 0 && (
            <div className="flex gap-2 mt-2">
              {images.map((img, i) => (
                <img
                  key={i}
                  src={URL.createObjectURL(img)}
                  alt=""
                  className="w-20 h-20 object-cover rounded"
                />
              ))}
            </div>
          )}
        </div>

        <div className="flex gap-6">
          <label className="flex items-center gap-2">
            <input name="inStock" type="checkbox" defaultChecked />
            <span>In Stock</span>
          </label>
          <label className="flex items-center gap-2">
            <input name="featured" type="checkbox" />
            <span>Featured</span>
          </label>
        </div>

        <div className="flex gap-4">
          <button
            type="submit"
            disabled={loading}
            className="px-6 py-2 bg-amber-700 text-white rounded hover:bg-amber-800 disabled:opacity-50"
          >
            {loading ? 'Creating...' : 'Create Product'}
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