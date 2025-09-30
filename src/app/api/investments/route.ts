import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const userId = searchParams.get('userId')

    if (!userId) {
      return NextResponse.json(
        { error: 'User ID is required' },
        { status: 400 }
      )
    }

    const investments = await db.investment.findMany({
      where: { userId },
      include: {
        asset: true
      },
      orderBy: { createdAt: 'desc' }
    })

    return NextResponse.json(investments)
  } catch (error) {
    console.error('Error fetching investments:', error)
    return NextResponse.json(
      { error: 'Failed to fetch investments' },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { userId, assetId, amount } = body

    // Get asset current price
    const asset = await db.asset.findUnique({
      where: { id: assetId }
    })

    if (!asset) {
      return NextResponse.json(
        { error: 'Asset not found' },
        { status: 404 }
      )
    }

    const purchasePrice = asset.price
    const investmentAmount = parseFloat(amount)

    const investment = await db.investment.create({
      data: {
        userId,
        assetId,
        amount: investmentAmount,
        purchasePrice,
        currentValue: investmentAmount * purchasePrice
      },
      include: {
        asset: true
      }
    })

    return NextResponse.json(investment, { status: 201 })
  } catch (error) {
    console.error('Error creating investment:', error)
    return NextResponse.json(
      { error: 'Failed to create investment' },
      { status: 500 }
    )
  }
}