import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'

export async function GET() {
  try {
    const pools = await db.liquidityPool.findMany({
      include: {
        asset: true
      },
      orderBy: { updatedAt: 'desc' }
    })

    return NextResponse.json(pools)
  } catch (error) {
    console.error('Error fetching pools:', error)
    return NextResponse.json(
      { error: 'Failed to fetch pools' },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { name, assetId, apy } = body

    const pool = await db.liquidityPool.create({
      data: {
        name,
        assetId,
        totalLiquidity: 0,
        volume24h: 0,
        apy: parseFloat(apy),
        tvl: 0
      },
      include: {
        asset: true
      }
    })

    return NextResponse.json(pool, { status: 201 })
  } catch (error) {
    console.error('Error creating pool:', error)
    return NextResponse.json(
      { error: 'Failed to create pool' },
      { status: 500 }
    )
  }
}