'use client'

import { useCart } from '@/lib/cart'
import { useMemo } from 'react'

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const items = useCart(s => s.items)
  
  useMemo(() => {
    return items.reduce((sum, item) => sum + item.quantity, 0)
  }, [items])
  
  return <>{children}</>
}