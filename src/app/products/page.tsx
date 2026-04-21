import { prisma } from '@/lib/prisma'
import { StoreProvider } from '../store-provider'
import ProductList from '@/components/product-list'

export default async function ProductsPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string; sort?: string }>
}) {
  const params = await searchParams
  const category = params.category
  const sort = params.sort

  const where = category && category !== 'All' ? { category } : {}
  
  let orderBy: any = { createdAt: 'desc' }
  if (sort === 'price-asc') orderBy = { price: 'asc' }
  if (sort === 'price-desc') orderBy = { price: 'desc' }

  const products = await prisma.product.findMany({
    where,
    orderBy,
  })

  return (
    <StoreProvider>
      <ProductList products={products} />
    </StoreProvider>
  )
}