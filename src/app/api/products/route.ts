import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { writeFile, mkdir } from 'fs/promises'
import { join } from 'path'

export async function GET() {
  const products = await prisma.product.findMany({
    orderBy: { createdAt: 'desc' },
  })
  return NextResponse.json(products)
}

export async function POST(req: Request) {
  const session = await getServerSession(authOptions)
  if (!session) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  try {
    const formData = await req.formData()
    const name = formData.get('name') as string
    const description = formData.get('description') as string
    const price = parseFloat(formData.get('price') as string)
    const compareAtPrice = formData.get('compareAtPrice') 
      ? parseFloat(formData.get('compareAtPrice') as string) 
      : null
    const category = formData.get('category') as string
    const inStock = formData.get('inStock') === 'true'
    const featured = formData.get('featured') === 'true'
    
    const images: string[] = []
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
        
        images.push(`/uploads/${filename}`)
      }
    }

    const product = await prisma.product.create({
      data: {
        name,
        description,
        price,
        compareAtPrice,
        category,
        images: JSON.stringify(images),
        inStock,
        featured,
      },
    })

    return NextResponse.json(product)
  } catch (error) {
    console.error(error)
    return NextResponse.json({ error: 'Failed to create product' }, { status: 500 })
  }
}