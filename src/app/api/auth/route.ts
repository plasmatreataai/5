import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'

export async function POST(request: NextRequest) {
  try {
    const { walletAddress, signature, message } = await request.json()

    if (!walletAddress || !signature || !message) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      )
    }

    // Verify signature (simplified for demo)
    // In production, you would use proper signature verification
    const isValidSignature = true // Replace with actual signature verification

    if (!isValidSignature) {
      return NextResponse.json(
        { error: 'Invalid signature' },
        { status: 401 }
      )
    }

    // Find or create user
    let user = await db.user.findUnique({
      where: { walletAddress }
    })

    if (!user) {
      user = await db.user.create({
        data: {
          walletAddress,
          email: `${walletAddress}@defi.platform`,
          name: `User ${walletAddress.slice(0, 6)}...${walletAddress.slice(-4)}`
        }
      })
    }

    // Create session token (simplified)
    const sessionToken = Buffer.from(`${walletAddress}:${Date.now()}`).toString('base64')

    return NextResponse.json({
      success: true,
      user: {
        id: user.id,
        walletAddress: user.walletAddress,
        name: user.name,
        email: user.email
      },
      sessionToken
    })
  } catch (error) {
    console.error('Authentication error:', error)
    return NextResponse.json(
      { error: 'Authentication failed' },
      { status: 500 }
    )
  }
}

export async function GET(request: NextRequest) {
  try {
    const authHeader = request.headers.get('authorization')
    
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return NextResponse.json(
        { error: 'No token provided' },
        { status: 401 }
      )
    }

    const token = authHeader.substring(7)
    
    // Decode token to get wallet address (simplified)
    const decoded = Buffer.from(token, 'base64').toString('utf-8')
    const [walletAddress] = decoded.split(':')

    if (!walletAddress) {
      return NextResponse.json(
        { error: 'Invalid token' },
        { status: 401 }
      )
    }

    const user = await db.user.findUnique({
      where: { walletAddress }
    })

    if (!user) {
      return NextResponse.json(
        { error: 'User not found' },
        { status: 404 }
      )
    }

    return NextResponse.json({
      success: true,
      user: {
        id: user.id,
        walletAddress: user.walletAddress,
        name: user.name,
        email: user.email
      }
    })
  } catch (error) {
    console.error('Auth verification error:', error)
    return NextResponse.json(
      { error: 'Verification failed' },
      { status: 500 }
    )
  }
}