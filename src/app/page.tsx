import { prisma } from '@/lib/prisma'
import Link from 'next/link'
import { StoreProvider } from './store-provider'

const categories = [
  { name: 'Necklaces', image: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=400' },
  { name: 'Earrings', image: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=400' },
  { name: 'Bracelets', image: 'https://images.unsplash.com/photo-1602751584552-8ba43d5f38ff?w=400' },
  { name: 'Bags', image: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=400' },
  { name: 'Watches', image: 'https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=400' },
  { name: 'Scarves', image: 'https://images.unsplash.com/photo-1601924994987-69e26d50dc26?w=400' },
]

async function getProducts() {
  const products = await prisma.product.findMany({
    where: { featured: true },
    take: 8,
    orderBy: { createdAt: 'desc' },
  })
  return products
}

async function getNewArrivals() {
  const products = await prisma.product.findMany({
    take: 10,
    orderBy: { createdAt: 'desc' },
  })
  return products
}

export default async function HomePage() {
  const featuredProducts = await getProducts()
  const newArrivals = await getNewArrivals()

  return (
    <StoreProvider>
      <main>
        <section className="relative h-[70vh] bg-gray-100 flex items-center justify-center">
          <div className="absolute inset-0 bg-gradient-to-r from-gray-900/50 to-gray-900/30" />
          <div className="relative text-center text-white px-4">
            <h1 className="text-5xl md:text-7xl font-serif mb-4">
              Elegant Accessories
            </h1>
            <p className="text-xl mb-8 opacity-90">
              Discover our curated collection of fashion accessories
            </p>
            <Link
              href="/products"
              className="inline-block px-8 py-3 bg-amber-700 text-white rounded hover:bg-amber-800 transition"
            >
              Shop Now
            </Link>
          </div>
        </section>

        <section className="py-16 px-4">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-3xl font-serif text-center mb-12">Shop by Category</h2>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
              {categories.map((cat) => (
                <Link
                  key={cat.name}
                  href={`/products?category=${cat.name}`}
                  className="group relative aspect-square overflow-hidden rounded-lg"
                >
                  <img
                    src={cat.image}
                    alt={cat.name}
                    className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition duration-500"
                  />
                  <div className="absolute inset-0 bg-black/30 group-hover:bg-black/50 transition" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-white font-serif text-lg">{cat.name}</span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {featuredProducts.length > 0 && (
          <section className="py-16 px-4 bg-gray-50">
            <div className="max-w-7xl mx-auto">
              <div className="flex justify-between items-center mb-12">
                <h2 className="text-3xl font-serif">Featured Products</h2>
                <Link href="/products" className="text-amber-700 hover:underline">
                  View All
                </Link>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {featuredProducts.map((product) => {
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
                        <h3 className="font-medium mb-1">{product.name}</h3>
                        <p className="text-amber-700">
                          ${product.price.toFixed(2)}
                          {product.compareAtPrice && product.compareAtPrice > product.price && (
                            <span className="ml-2 text-sm text-gray-400 line-through">
                              ${product.compareAtPrice.toFixed(2)}
                            </span>
                          )}
                        </p>
                      </div>
                    </Link>
                  )
                })}
              </div>
            </div>
          </section>
        )}

        {newArrivals.length > 0 && (
          <section className="py-16 px-4">
            <div className="max-w-7xl mx-auto">
              <h2 className="text-3xl font-serif text-center mb-12">New Arrivals</h2>
              <div className="flex gap-6 overflow-x-auto pb-4">
                {newArrivals.map((product) => {
                  const images = JSON.parse(product.images || '[]')
                  return (
                    <Link
                      key={product.id}
                      href={`/products/${product.id}`}
                      className="flex-shrink-0 w-64 bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-md transition"
                    >
                      <div className="aspect-square relative bg-gray-100">
                        {images[0] ? (
                          <img
                            src={images[0]}
                            alt={product.name}
                            className="absolute inset-0 w-full h-full object-cover"
                          />
                        ) : (
                          <div className="absolute inset-0 flex items-center justify-center text-gray-400">
                            No Image
                          </div>
                        )}
                      </div>
                      <div className="p-4">
                        <h3 className="font-medium mb-1 truncate">{product.name}</h3>
                        <p className="text-amber-700">${product.price.toFixed(2)}</p>
                      </div>
                    </Link>
                  )
                })}
              </div>
            </div>
          </section>
        )}

        <footer className="bg-gray-900 text-white py-12 px-4">
          <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <h3 className="text-xl font-serif mb-4">Fashion Accessories</h3>
              <p className="text-gray-400">
                Your destination for elegant fashion accessories.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Quick Links</h4>
              <ul className="space-y-2 text-gray-400">
                <li><Link href="/products" className="hover:text-white">Shop</Link></li>
                <li><Link href="/cart" className="hover:text-white">Cart</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Contact</h4>
              <p className="text-gray-400">info@fashionstore.com</p>
            </div>
          </div>
          <div className="max-w-7xl mx-auto mt-8 pt-8 border-t border-gray-800 text-center text-gray-400">
            &copy; {new Date().getFullYear()} Fashion Accessories. All rights reserved.
          </div>
        </footer>
      </main>
    </StoreProvider>
  )
}