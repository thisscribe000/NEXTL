'use client'

import { useState, useMemo } from 'react'
import { useCart } from '@/lib/cart'
import { StoreProvider } from '@/app/store-provider'
import { useRouter } from 'next/navigation'

export default function CheckoutPage() {
  const items = useCart(s => s.items)
  const clear = useCart(s => s.clear)
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  const [form, setForm] = useState({
    name: '',
    phone: '',
    email: '',
    address: '',
  })

  const totalValue = useMemo(() => {
    return items.reduce((sum, item) => sum + item.price * item.quantity, 0)
  }, [items])

  if (items.length === 0) {
    return (
      <StoreProvider>
        <div className="max-w-7xl mx-auto px-4 py-16 text-center">
          <h1 className="text-3xl font-serif mb-4">Your Cart is Empty</h1>
        </div>
      </StoreProvider>
    )
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    const order = {
      ...form,
      items: JSON.stringify(items),
      total: totalValue,
    }

    const res = await fetch('/api/orders', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(order),
    })

    if (res.ok) {
      clear()
      router.push('/checkout/success')
    }
    setLoading(false)
  }

  return (
    <StoreProvider>
      <div className="max-w-7xl mx-auto px-4 py-8">
        <h1 className="text-3xl font-serif mb-8">Checkout</h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-1">Full Name</label>
                <input
                  type="text"
                  required
                  value={form.name}
                  onChange={e => setForm({ ...form, name: e.target.value })}
                  className="w-full border rounded px-3 py-2"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Phone Number</label>
                <input
                  type="tel"
                  required
                  value={form.phone}
                  onChange={e => setForm({ ...form, phone: e.target.value })}
                  className="w-full border rounded px-3 py-2"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Email (optional)</label>
                <input
                  type="email"
                  value={form.email}
                  onChange={e => setForm({ ...form, email: e.target.value })}
                  className="w-full border rounded px-3 py-2"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Delivery Address</label>
                <textarea
                  required
                  value={form.address}
                  onChange={e => setForm({ ...form, address: e.target.value })}
                  className="w-full border rounded px-3 py-2"
                  rows={3}
                />
              </div>
              <button
                type="submit"
                disabled={loading}
                className="w-full py-3 bg-amber-700 text-white rounded hover:bg-amber-800 disabled:opacity-50"
              >
                {loading ? 'Processing...' : `Place Order - $${totalValue.toFixed(2)}`}
              </button>
            </form>
          </div>

          <div className="bg-gray-50 p-6 rounded-lg h-fit">
            <h2 className="text-xl font-serif mb-4">Order Summary</h2>
            {items.map(item => (
              <div key={item.id} className="flex justify-between py-2">
                <span className="text-gray-600">{item.name} x {item.quantity}</span>
                <span>${(item.price * item.quantity).toFixed(2)}</span>
              </div>
            ))}
            <div className="border-t pt-4 mt-4 flex justify-between font-semibold">
              <span>Total</span>
              <span>${totalValue.toFixed(2)}</span>
            </div>
          </div>
        </div>
      </div>
    </StoreProvider>
  )
}