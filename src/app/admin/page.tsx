import { prisma } from '@/lib/prisma'

export default async function AdminDashboard() {
  const [productsCount, ordersCount, lowStockCount] = await Promise.all([
    prisma.product.count(),
    prisma.order.count(),
    prisma.product.count({ where: { inStock: false } }),
  ])

  const recentOrders = await prisma.order.findMany({
    take: 5,
    orderBy: { createdAt: 'desc' },
  })

  return (
    <div>
      <h1 className="text-2xl font-serif mb-8">Dashboard</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div className="bg-white p-6 rounded shadow">
          <p className="text-gray-500 text-sm">Total Products</p>
          <p className="text-3xl font-bold">{productsCount}</p>
        </div>
        <div className="bg-white p-6 rounded shadow">
          <p className="text-gray-500 text-sm">Total Orders</p>
          <p className="text-3xl font-bold">{ordersCount}</p>
        </div>
        <div className="bg-white p-6 rounded shadow">
          <p className="text-gray-500 text-sm">Low Stock Items</p>
          <p className="text-3xl font-bold">{lowStockCount}</p>
        </div>
        <div className="bg-white p-6 rounded shadow">
          <p className="text-gray-500 text-sm">Featured Products</p>
          <p className="text-3xl font-bold">
            {await prisma.product.count({ where: { featured: true } })}
          </p>
        </div>
      </div>

      <div className="bg-white p-6 rounded shadow">
        <h2 className="text-lg font-semibold mb-4">Recent Orders</h2>
        {recentOrders.length === 0 ? (
          <p className="text-gray-500">No orders yet</p>
        ) : (
          <table className="w-full">
            <thead>
              <tr className="border-b">
                <th className="text-left py-2">Order ID</th>
                <th className="text-left py-2">Customer</th>
                <th className="text-left py-2">Total</th>
                <th className="text-left py-2">Status</th>
                <th className="text-left py-2">Date</th>
              </tr>
            </thead>
            <tbody>
              {recentOrders.map((order) => (
                <tr key={order.id} className="border-b">
                  <td className="py-2 text-sm">{order.id.slice(0, 8)}</td>
                  <td className="py-2">{order.customerName}</td>
                  <td className="py-2">${order.total.toFixed(2)}</td>
                  <td className="py-2">
                    <span className="px-2 py-1 bg-yellow-100 text-yellow-800 rounded text-sm">
                      {order.status}
                    </span>
                  </td>
                  <td className="py-2 text-sm">
                    {new Date(order.createdAt).toLocaleDateString()}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  )
}