import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { name, phone, email, address, items, total } = body

    const order = await prisma.order.create({
      data: {
        customerName: name,
        customerPhone: phone,
        customerEmail: email || '',
        address,
        items,
        total,
      },
    })

    return NextResponse.json(order)
  } catch (error) {
    console.error('Order error:', error)
    return NextResponse.json({ error: 'Failed to create order' }, { status: 500 })
  }
}

export async function GET() {
  const orders = await prisma.order.findMany({
    orderBy: { createdAt: 'desc' },
  })
  return NextResponse.json(orders)
}