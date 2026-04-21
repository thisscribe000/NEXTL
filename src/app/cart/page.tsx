'use client'

import { useCart } from '@/lib/cart'
import { StoreProvider } from '@/app/store-provider'
import Link from 'next/link'
import { useMemo } from 'react'

export default function CartPage() {
  const items = useCart(s => s.items)
  const updateQuantity = useCart(s => s.updateQuantity)
  const removeItem = useCart(s => s.removeItem)

  const total = useMemo(() => {
    return items.reduce((sum, item) => sum + item.price * item.quantity, 0)
  }, [items])

  if (items.length === 0) {
    return (
      <StoreProvider>
        <div className="max-w-7xl mx-auto px-4 py-16 text-center">
          <h1 className="text-3xl font-serif mb-4">Your Cart is Empty</h1>
          <p className="text-gray-500 mb-8">Add some products to get started!</p>
          <Link href="/products" className="px-6 py-3 bg-amber-700 text-white rounded hover:bg-amber-800">
            Continue Shopping
          </Link>
        </div>
      </StoreProvider>
    )
  }

  return (
    <StoreProvider>
      <div className="max-w-7xl mx-auto px-4 py-8">
        <h1 className="text-3xl font-serif mb-8">Shopping Cart</h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            {items.map((item) => (
              <div key={item.id} className="flex gap-4 py-4 border-b">
                <div className="w-24 h-24 bg-gray-100 rounded overflow-hidden flex-shrink-0">
                  {item.image ? (
                    <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-gray-400 text-sm">
                      No Image
                    </div>
                  )}
                </div>
                <div className="flex-1">
                  <h3 className="font-medium">{item.name}</h3>
                  <p className="text-amber-700">${item.price.toFixed(2)}</p>
                  <div className="flex items-center gap-4 mt-2">
                    <div className="flex items-center border rounded">
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        className="px-3 py-1 hover:bg-gray-50"
                      >
                        -
                      </button>
                      <span className="px-4 py-1">{item.quantity}</span>
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        className="px-3 py-1 hover:bg-gray-50"
                      >
                        +
                      </button>
                    </div>
                    <button
                      onClick={() => removeItem(item.id)}
                      className="text-red-600 hover:underline text-sm"
                    >
                      Remove
                    </button>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-medium">${(item.price * item.quantity).toFixed(2)}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="bg-gray-50 p-6 rounded-lg h-fit">
            <h2 className="text-xl font-serif mb-4">Order Summary</h2>
            <div className="flex justify-between mb-2">
              <span>Subtotal</span>
              <span>${total.toFixed(2)}</span>
            </div>
            <div className="flex justify-between mb-4">
              <span>Shipping</span>
              <span>Free</span>
            </div>
            <div className="border-t pt-4 flex justify-between mb-6">
              <span className="font-semibold">Total</span>
              <span className="font-semibold text-xl">${total.toFixed(2)}</span>
            </div>
            <Link
              href="/checkout"
              className="block w-full py-3 bg-amber-700 text-white text-center rounded hover:bg-amber-800"
            >
              Proceed to Checkout
            </Link>
          </div>
        </div>
      </div>
    </StoreProvider>
  )
}