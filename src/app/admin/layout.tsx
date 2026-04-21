import { redirect } from 'next/navigation'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import Link from 'next/link'

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const session = await getServerSession(authOptions)
  
  if (!session) redirect('/admin/login')

  return (
    <div className="min-h-screen flex">
      <aside className="w-64 bg-gray-900 text-white min-h-screen">
        <div className="p-6">
          <h1 className="text-xl font-serif">Admin Panel</h1>
        </div>
        <nav className="mt-4">
          <Link href="/admin" className="block px-6 py-2 hover:bg-gray-800">
            Dashboard
          </Link>
          <Link href="/admin/products" className="block px-6 py-2 hover:bg-gray-800">
            Products
          </Link>
          <Link href="/admin/orders" className="block px-6 py-2 hover:bg-gray-800">
            Orders
          </Link>
          <Link href="/admin/settings" className="block px-6 py-2 hover:bg-gray-800">
            Settings
          </Link>
        </nav>
        <div className="absolute bottom-0 w-64 p-6">
          <Link href="/api/auth/signout" className="text-gray-400 hover:text-white">
            Sign Out
          </Link>
        </div>
      </aside>
      <main className="flex-1 p-8 bg-gray-50">
        {children}
      </main>
    </div>
  )
}