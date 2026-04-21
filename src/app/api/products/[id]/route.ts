import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { writeFile, mkdir, unlink } from 'fs/promises'
import { join } from 'path'

export async function GET(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params
  const product = await prisma.product.findUnique({ where: { id } })
  if (!product) {
    return NextResponse.json({ error: 'Product not found' }, { status: 404 })
  }
  return NextResponse.json(product)
}

export async function PUT(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const session = await getServerSession(authOptions)
  if (!session) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const { id } = await params
  const formData = await req.formData()
  
  const existing = await prisma.product.findUnique({ where: { id } })
  if (!existing) {
    return NextResponse.json({ error: 'Product not found' }, { status: 404 })
  }

  const name = formData.get('name') as string
  const description = formData.get('description') as string
  const price = parseFloat(formData.get('price') as string)
  const compareAtPrice = formData.get('compareAtPrice') 
    ? parseFloat(formData.get('compareAtPrice') as string) 
    : null
  const category = formData.get('category') as string
  const inStock = formData.get('inStock') === 'true'
  const featured = formData.get('featured') === 'true'
  
  const newImages: string[] = []
  const existingImages = JSON.parse(existing.images || '[]')
  const imageFiles = formData.getAll('images') as File[]
  
  for (const file of imageFiles) {
    if (file && file.size > 0) {
      const bytes = await file.arrayBuffer()
      const buffer = Buffer.from(bytes)
      
      const uploadDir = join(process.cwd(), 'public', 'uploads')
      await mkdir(uploadDir, { recursive: true })
      
      const filename = `${Date.now()}-${file.name}`
      const filepath = join(uploadDir, filename)
      await writeFile(filepath, buffer)
      
      newImages.push(`/uploads/${filename}`)
    }
  }

  const images = newImages.length > 0 
    ? JSON.stringify([...existingImages, ...newImages])
    : existing.images

  const product = await prisma.product.update({
    where: { id },
    data: {
      name,
      description,
      price,
      compareAtPrice,
      category,
      images,
      inStock,
      featured,
    },
  })

  return NextResponse.json(product)
}

export async function DELETE(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const session = await getServerSession(authOptions)
  if (!session) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const { id } = await params
  await prisma.product.delete({ where: { id } })
  return NextResponse.json({ success: true })
}