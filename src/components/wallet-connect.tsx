'use client'

import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Gem, Copy, ExternalLink, CheckCircle, AlertCircle } from 'lucide-react'

interface WalletState {
  isConnected: boolean
  address: string | null
  balance: string | null
  network: string | null
}

interface User {
  id: string
  walletAddress: string
  name: string
  email: string
}

export default function WalletConnect() {
  const [walletState, setWalletState] = useState<WalletState>({
    isConnected: false,
    address: null,
    balance: null,
    network: null
  })
  
  const [user, setUser] = useState<User | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [isDialogOpen, setIsDialogOpen] = useState(false)

  useEffect(() => {
    // Check if user is already connected
    const savedToken = localStorage.getItem('authToken')
    if (savedToken) {
      verifyToken(savedToken)
    }
  }, [])

  const verifyToken = async (token: string) => {
    try {
      const response = await fetch('/api/auth', {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      })

      if (response.ok) {
        const data = await response.json()
        setUser(data.user)
        setWalletState(prev => ({
          ...prev,
          isConnected: true,
          address: data.user.walletAddress
        }))
        
        // Fetch balance
        await fetchBalance(data.user.walletAddress)
      } else {
        localStorage.removeItem('authToken')
      }
    } catch (error) {
      console.error('Token verification error:', error)
      localStorage.removeItem('authToken')
    }
  }

  const fetchBalance = async (address: string) => {
    try {
      const response = await fetch(`/api/blockchain?action=balance&address=${address}`)
      if (response.ok) {
        const data = await response.json()
        setWalletState(prev => ({
          ...prev,
          balance: data.balance,
          network: data.network
        }))
      }
    } catch (error) {
      console.error('Balance fetch error:', error)
    }
  }

  const connectWallet = async () => {
    setIsLoading(true)
    setError(null)

    try {
      // Check if MetaMask is installed
      if (typeof window !== 'undefined' && window.ethereum) {
        // Request account access
        const accounts = await window.ethereum.request({ method: 'eth_requestAccounts' })
        const address = accounts[0]

        // Create message for signing
        const message = `Sign this message to authenticate with DeFi Platform: ${Date.now()}`
        
        // Request signature
        const signature = await window.ethereum.request({
          method: 'personal_sign',
          params: [message, address]
        })

        // Send authentication request
        const response = await fetch('/api/auth', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({
            walletAddress: address,
            signature,
            message
          })
        })

        if (response.ok) {
          const data = await response.json()
          setUser(data.user)
          localStorage.setItem('authToken', data.sessionToken)
          
          setWalletState({
            isConnected: true,
            address: address,
            balance: null,
            network: null
          })

          // Fetch balance
          await fetchBalance(address)
          
          setIsDialogOpen(false)
        } else {
          const errorData = await response.json()
          setError(errorData.error || 'Authentication failed')
        }
      } else {
        setError('MetaMask is not installed. Please install MetaMask to connect your wallet.')
      }
    } catch (error) {
      console.error('Wallet connection error:', error)
      setError('Failed to connect wallet. Please try again.')
    } finally {
      setIsLoading(false)
    }
  }

  const disconnectWallet = () => {
    setUser(null)
    setWalletState({
      isConnected: false,
      address: null,
      balance: null,
      network: null
    })
    localStorage.removeItem('authToken')
  }

  const copyAddress = () => {
    if (walletState.address) {
      navigator.clipboard.writeText(walletState.address)
    }
  }

  const formatAddress = (address: string) => {
    return `${address.slice(0, 6)}...${address.slice(-4)}`
  }

  const formatBalance = (balance: string) => {
    if (!balance) return '0 ETH'
    const ethBalance = parseInt(balance) / 1e18
    return `${ethBalance.toFixed(4)} ETH`
  }

  if (walletState.isConnected && user) {
    return (
      <div className="flex items-center gap-4">
        <Card className="bg-gradient-to-r from-primary/10 to-primary/5 border-primary/20">
          <CardContent className="p-3">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
                <Gem className="h-4 w-4 text-primary-foreground" />
              </div>
              <div className="text-sm">
                <div className="font-semibold text-primary">{user.name}</div>
                <div className="text-xs text-muted-foreground">
                  {walletState.balance ? formatBalance(walletState.balance) : 'Loading...'}
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Dialog>
          <DialogTrigger asChild>
            <Button variant="outline" size="sm">
              <Gem className="h-4 w-4 ml-2" />
              {formatAddress(walletState.address!)}
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-md">
            <DialogHeader>
              <DialogTitle>Wallet Information</DialogTitle>
              <DialogDescription>
                Your connected wallet details
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-3 bg-muted rounded-lg">
                <div>
                  <div className="font-semibold">Address</div>
                  <div className="text-sm text-muted-foreground">{walletState.address}</div>
                </div>
                <Button variant="ghost" size="sm" onClick={copyAddress}>
                  <Copy className="h-4 w-4" />
                </Button>
              </div>
              
              <div className="flex items-center justify-between p-3 bg-muted rounded-lg">
                <div>
                  <div className="font-semibold">Balance</div>
                  <div className="text-sm text-muted-foreground">
                    {walletState.balance ? formatBalance(walletState.balance) : 'Loading...'}
                  </div>
                </div>
                <Badge variant="secondary">
                  {walletState.network || 'Ethereum'}
                </Badge>
              </div>
              
              <div className="flex items-center justify-between p-3 bg-muted rounded-lg">
                <div>
                  <div className="font-semibold">Status</div>
                  <div className="text-sm text-muted-foreground">Connected</div>
                </div>
                <CheckCircle className="h-5 w-5 text-green-600" />
              </div>
              
              <div className="flex gap-2">
                <Button variant="outline" className="flex-1" asChild>
                  <a href={`https://etherscan.io/address/${walletState.address}`} target="_blank" rel="noopener noreferrer">
                    <ExternalLink className="h-4 w-4 mr-2" />
                    View on Etherscan
                  </a>
                </Button>
                <Button variant="destructive" onClick={disconnectWallet}>
                  Disconnect
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>
    )
  }

  return (
    <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
      <DialogTrigger asChild>
        <Button variant="outline" size="sm">
          <Gem className="h-4 w-4 ml-2" />
          اتصال کیف پول
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Connect Wallet</DialogTitle>
          <DialogDescription>
            Connect your wallet to access DeFi features
          </DialogDescription>
        </DialogHeader>
        <div className="space-y-4">
          {error && (
            <div className="flex items-center gap-2 p-3 bg-red-50 border border-red-200 rounded-lg">
              <AlertCircle className="h-5 w-5 text-red-600" />
              <div className="text-sm text-red-800">{error}</div>
            </div>
          )}
          
          <Card className="cursor-pointer hover:shadow-md transition-shadow" onClick={connectWallet}>
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-orange-500 rounded-full flex items-center justify-center">
                  <Gem className="h-6 w-6 text-white" />
                </div>
                <div className="flex-1">
                  <div className="font-semibold">MetaMask</div>
                  <div className="text-sm text-muted-foreground">Connect with MetaMask wallet</div>
                </div>
                {isLoading && (
                  <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-primary"></div>
                )}
              </div>
            </CardContent>
          </Card>
          
          <div className="text-xs text-muted-foreground text-center">
            By connecting your wallet, you agree to our Terms of Service and Privacy Policy
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}