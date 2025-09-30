import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'

export async function GET() {
  try {
    const assets = await db.asset.findMany({
      orderBy: { updatedAt: 'desc' }
    })

    return NextResponse.json(assets)
  } catch (error) {
    console.error('Error fetching assets:', error)
    return NextResponse.json(
      { error: 'Failed to fetch assets' },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { name, symbol, description, price, category, apy } = body

    const asset = await db.asset.create({
      data: {
        name,
        symbol,
        description,
        price: parseFloat(price),
        change24h: 0,
        totalSupply: 1000000,
        totalValue: parseFloat(price) * 1000000,
        apy: parseFloat(apy),
        category
      }
    })

    return NextResponse.json(asset, { status: 201 })
  } catch (error) {
    console.error('Error creating asset:', error)
    return NextResponse.json(
      { error: 'Failed to create asset' },
      { status: 500 }
    )
  }
}