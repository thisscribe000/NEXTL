'use client'

import { StoreProvider } from '@/app/store-provider'
import Link from 'next/link'

export default function CheckoutSuccessPage() {
  return (
    <StoreProvider>
      <div className="max-w-7xl mx-auto px-4 py-16 text-center">
        <h1 className="text-3xl font-serif mb-4">Order Placed Successfully!</h1>
        <p className="text-gray-600 mb-8">
          Thank you for your order. We will contact you shortly to confirm delivery.
        </p>
        <Link href="/products" className="px-6 py-3 bg-amber-700 text-white rounded hover:bg-amber-800">
          Continue Shopping
        </Link>
      </div>
    </StoreProvider>
  )
}