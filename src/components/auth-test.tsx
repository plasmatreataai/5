'use client'

import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { CheckCircle, XCircle, AlertCircle, Loader2 } from 'lucide-react'

interface TestResult {
  name: string
  status: 'pending' | 'loading' | 'success' | 'error'
  message: string
  details?: any
}

export default function AuthTest() {
  const [tests, setTests] = useState<TestResult[]>([
    {
      name: 'API Health Check',
      status: 'pending',
      message: 'Testing API availability...'
    },
    {
      name: 'Database Connection',
      status: 'pending',
      message: 'Testing database connectivity...'
    },
    {
      name: 'Authentication API',
      status: 'pending',
      message: 'Testing authentication endpoints...'
    },
    {
      name: 'Blockchain API',
      status: 'pending',
      message: 'Testing blockchain integration...'
    },
    {
      name: 'Wallet Connection',
      status: 'pending',
      message: 'Testing wallet connection functionality...'
    }
  ])

  const [isRunning, setIsRunning] = useState(false)

  const updateTest = (index: number, status: TestResult['status'], message: string, details?: any) => {
    setTests(prev => prev.map((test, i) => 
      i === index ? { ...test, status, message, details } : test
    ))
  }

  const runTests = async () => {
    setIsRunning(true)
    
    // Reset all tests
    setTests(prev => prev.map(test => ({ ...test, status: 'pending' })))

    // Test 1: API Health Check
    updateTest(0, 'loading', 'Testing API availability...')
    try {
      const response = await fetch('/api/health')
      if (response.ok) {
        const data = await response.json()
        updateTest(0, 'success', 'API is healthy', data)
      } else {
        updateTest(0, 'error', 'API health check failed')
      }
    } catch (error) {
      updateTest(0, 'error', `API health check failed: ${error}`)
    }

    // Test 2: Database Connection
    updateTest(1, 'loading', 'Testing database connectivity...')
    try {
      const response = await fetch('/api/assets')
      if (response.ok) {
        const data = await response.json()
        updateTest(1, 'success', 'Database connection successful', { assetsCount: data.length })
      } else {
        updateTest(1, 'error', 'Database connection failed')
      }
    } catch (error) {
      updateTest(1, 'error', `Database connection failed: ${error}`)
    }

    // Test 3: Authentication API
    updateTest(2, 'loading', 'Testing authentication endpoints...')
    try {
      const response = await fetch('/api/auth', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          walletAddress: '0x1234567890123456789012345678901234567890',
          signature: '0x1234567890',
          message: 'test message'
        })
      })
      
      if (response.ok) {
        const data = await response.json()
        updateTest(2, 'success', 'Authentication API working', data)
      } else {
        const errorData = await response.json()
        updateTest(2, 'error', `Authentication API error: ${errorData.error}`)
      }
    } catch (error) {
      updateTest(2, 'error', `Authentication API failed: ${error}`)
    }

    // Test 4: Blockchain API
    updateTest(3, 'loading', 'Testing blockchain integration...')
    try {
      const response = await fetch('/api/blockchain?action=networks')
      if (response.ok) {
        const data = await response.json()
        updateTest(3, 'success', 'Blockchain API working', data)
      } else {
        updateTest(3, 'error', 'Blockchain API failed')
      }
    } catch (error) {
      updateTest(3, 'error', `Blockchain API failed: ${error}`)
    }

    // Test 5: Wallet Connection
    updateTest(4, 'loading', 'Testing wallet connection functionality...')
    try {
      if (typeof window !== 'undefined' && window.ethereum) {
        updateTest(4, 'success', 'MetaMask is available', { 
          isMetaMask: window.ethereum.isMetaMask,
          version: 'MetaMask detected'
        })
      } else {
        updateTest(4, 'error', 'MetaMask not found in browser')
      }
    } catch (error) {
      updateTest(4, 'error', `Wallet connection test failed: ${error}`)
    }

    setIsRunning(false)
  }

  const getStatusIcon = (status: TestResult['status']) => {
    switch (status) {
      case 'loading':
        return <Loader2 className="h-5 w-5 animate-spin text-blue-600" />
      case 'success':
        return <CheckCircle className="h-5 w-5 text-green-600" />
      case 'error':
        return <XCircle className="h-5 w-5 text-red-600" />
      default:
        return <AlertCircle className="h-5 w-5 text-gray-400" />
    }
  }

  const getStatusBadge = (status: TestResult['status']) => {
    switch (status) {
      case 'loading':
        return <Badge variant="secondary">Testing...</Badge>
      case 'success':
        return <Badge className="bg-green-600">Success</Badge>
      case 'error':
        return <Badge variant="destructive">Failed</Badge>
      default:
        return <Badge variant="outline">Pending</Badge>
    }
  }

  return (
    <div className="container mx-auto p-4 max-w-4xl">
      <Card>
        <CardHeader>
          <CardTitle>Authentication & Blockchain Integration Test</CardTitle>
          <CardDescription>
            Comprehensive test of authentication and blockchain functionality
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-lg font-semibold">System Diagnostics</h3>
              <p className="text-sm text-muted-foreground">
                Test all critical components of the DeFi platform
              </p>
            </div>
            <Button 
              onClick={runTests} 
              disabled={isRunning}
              className="flex items-center gap-2"
            >
              {isRunning ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Testing...
                </>
              ) : (
                'Run Tests'
              )}
            </Button>
          </div>

          <div className="space-y-4">
            {tests.map((test, index) => (
              <Card key={test.name} className="border-l-4 border-l-transparent">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      {getStatusIcon(test.status)}
                      <div>
                        <h4 className="font-semibold">{test.name}</h4>
                        <p className="text-sm text-muted-foreground">{test.message}</p>
                        {test.details && (
                          <details className="mt-2">
                            <summary className="text-xs text-blue-600 cursor-pointer">View details</summary>
                            <pre className="text-xs bg-muted p-2 rounded mt-1 overflow-x-auto">
                              {JSON.stringify(test.details, null, 2)}
                            </pre>
                          </details>
                        )}
                      </div>
                    </div>
                    {getStatusBadge(test.status)}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <h4 className="font-semibold text-blue-900 mb-2">Test Results Summary</h4>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
              <div className="text-center">
                <div className="text-2xl font-bold text-blue-600">
                  {tests.filter(t => t.status === 'success').length}
                </div>
                <div className="text-blue-700">Passed</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-red-600">
                  {tests.filter(t => t.status === 'error').length}
                </div>
                <div className="text-red-700">Failed</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-gray-600">
                  {tests.filter(t => t.status === 'pending').length}
                </div>
                <div className="text-gray-700">Pending</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-blue-600">
                  {Math.round((tests.filter(t => t.status === 'success').length / tests.length) * 100)}%
                </div>
                <div className="text-blue-700">Success Rate</div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}