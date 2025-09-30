'use client'

import { useState, useEffect } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { Progress } from '@/components/ui/progress'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { 
  Plus, 
  TrendingUp, 
  TrendingDown, 
  DollarSign, 
  Rocket,
  Activity,
  Target,
  Award,
  Star,
  Sparkles,
  ArrowUpRight,
  ArrowDownRight,
  PieChart,
  BarChart3,
  Clock,
  Zap,
  Gem
} from 'lucide-react'
import { PortfolioChart, AssetDistribution, PriceChart } from '@/components/charts'

interface Investment {
  id: string
  asset: {
    id: string
    name: string
    symbol: string
    price: number
    change24h: number
    apy: number
    category: string
  }
  amount: number
  purchasePrice: number
  currentValue: number
  status: string
  createdAt: string
}

interface Asset {
  id: string
  name: string
  symbol: string
  price: number
  apy: number
  category: string
}

interface Transaction {
  id: string
  type: 'buy' | 'sell'
  asset: string
  amount: number
  price: number
  timestamp: string
  status: string
}

export default function InvestmentsPage() {
  const [investments, setInvestments] = useState<Investment[]>([])
  const [assets, setAssets] = useState<Asset[]>([])
  const [transactions, setTransactions] = useState<Transaction[]>([])
  const [loading, setLoading] = useState(true)
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [selectedAsset, setSelectedAsset] = useState('')
  const [investmentAmount, setInvestmentAmount] = useState('')

  useEffect(() => {
    const fetchData = async () => {
      try {
        // Mock user ID - in real app, this would come from authentication
        const userId = 'user-1'
        
        const [investmentsResponse, assetsResponse] = await Promise.all([
          fetch(`/api/investments?userId=${userId}`),
          fetch('/api/assets')
        ])

        const investmentsData = await investmentsResponse.json()
        const assetsData = await assetsResponse.json()

        // Mock transactions data
        const mockTransactions: Transaction[] = [
          {
            id: '1',
            type: 'buy',
            asset: 'RET',
            amount: 10,
            price: 1250,
            timestamp: '2024-01-15T10:30:00Z',
            status: 'completed'
          },
          {
            id: '2',
            type: 'buy',
            asset: 'GLD',
            amount: 5,
            price: 1850,
            timestamp: '2024-01-10T14:20:00Z',
            status: 'completed'
          },
          {
            id: '3',
            type: 'sell',
            asset: 'TST',
            amount: 2,
            price: 450,
            timestamp: '2024-01-05T09:15:00Z',
            status: 'completed'
          }
        ]

        setInvestments(investmentsData)
        setAssets(assetsData)
        setTransactions(mockTransactions)
        setLoading(false)
      } catch (error) {
        console.error('Error fetching data:', error)
        setLoading(false)
      }
    }

    fetchData()
  }, [])

  const handleInvest = async () => {
    if (!selectedAsset || !investmentAmount) return

    try {
      const userId = 'user-1' // Mock user ID
      
      const response = await fetch('/api/investments', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          userId,
          assetId: selectedAsset,
          amount: parseFloat(investmentAmount)
        })
      })

      if (response.ok) {
        // Refresh investments
        const investmentsResponse = await fetch(`/api/investments?userId=${userId}`)
        const investmentsData = await investmentsResponse.json()
        setInvestments(investmentsData)
        
        setIsDialogOpen(false)
        setSelectedAsset('')
        setInvestmentAmount('')
      }
    } catch (error) {
      console.error('Error creating investment:', error)
    }
  }

  const formatNumber = (num: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(num)
  }

  const formatAPY = (apy: number) => {
    return `${apy.toFixed(1)}%`
  }

  const calculateProfit = (investment: Investment) => {
    const profit = investment.currentValue - (investment.amount * investment.purchasePrice)
    const profitPercentage = ((investment.currentValue - (investment.amount * investment.purchasePrice)) / (investment.amount * investment.purchasePrice)) * 100
    return { profit, profitPercentage }
  }

  // Mock data for charts
  const portfolioData = [
    { name: 'Jan', value: 45000 },
    { name: 'Feb', value: 52000 },
    { name: 'Mar', value: 48000 },
    { name: 'Apr', value: 61000 },
    { name: 'May', value: 58000 },
    { name: 'Jun', value: 67000 },
    { name: 'Jul', value: 72000 }
  ]

  const assetDistributionData = investments.map(inv => ({
    name: inv.asset.symbol,
    value: inv.currentValue,
    color: ['#8884d8', '#82ca9d', '#ffc658'][investments.indexOf(inv) % 3]
  }))

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-muted-foreground">در حال بارگذاری سرمایه‌گذاری‌ها...</p>
        </div>
      </div>
    )
  }

  const totalPortfolioValue = investments.reduce((sum, inv) => sum + inv.currentValue, 0)
  const totalProfit = investments.reduce((sum, inv) => {
    const { profit } = calculateProfit(inv)
    return sum + profit
  }, 0)
  const totalInvested = investments.reduce((sum, inv) => sum + (inv.amount * inv.purchasePrice), 0)

  return (
    <div className="container mx-auto p-4 max-w-7xl space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-4xl font-bold bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
            سرمایه‌گذاری‌های من
          </h1>
          <p className="text-muted-foreground text-lg">مدیریت و رصد دارایی‌های دیجیتال شما</p>
        </div>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button className="bg-gradient-to-r from-primary to-primary/60 hover:from-primary/80 hover:to-primary/40">
              <Plus className="h-4 w-4 mr-2" />
              سرمایه‌گذاری جدید
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                <Rocket className="h-5 w-5" />
                سرمایه‌گذاری جدید
              </DialogTitle>
              <DialogDescription>
                دارایی مورد نظر خود را برای سرمایه‌گذاری انتخاب کنید
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <div>
                <Label htmlFor="asset">دارایی</Label>
                <Select value={selectedAsset} onValueChange={setSelectedAsset}>
                  <SelectTrigger>
                    <SelectValue placeholder="دارایی را انتخاب کنید" />
                  </SelectTrigger>
                  <SelectContent>
                    {assets.map((asset) => (
                      <SelectItem key={asset.id} value={asset.id}>
                        <div className="flex items-center justify-between w-full">
                          <span>{asset.name} ({asset.symbol})</span>
                          <Badge variant="outline" className="ml-2">
                            APY: {formatAPY(asset.apy)}
                          </Badge>
                        </div>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label htmlFor="amount">مبلغ سرمایه‌گذاری (USD)</Label>
                <Input
                  id="amount"
                  type="number"
                  value={investmentAmount}
                  onChange={(e) => setInvestmentAmount(e.target.value)}
                  placeholder="1000"
                  className="text-lg"
                />
              </div>
              <Button onClick={handleInvest} className="w-full bg-gradient-to-r from-primary to-primary/60">
                <Sparkles className="h-4 w-4 mr-2" />
                تأیید سرمایه‌گذاری
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Portfolio Summary */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="border-0 bg-gradient-to-br from-green-50 to-green-100 dark:from-green-950 dark:to-green-900">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-green-700 dark:text-green-300">ارزش کل پورتفولیو</CardTitle>
            <DollarSign className="h-4 w-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-700 dark:text-green-300">{formatNumber(totalPortfolioValue)}</div>
            <div className="flex items-center gap-1 text-xs text-green-600">
              <ArrowUpRight className="h-3 w-3" />
              <span>{((totalPortfolioValue / totalInvested - 1) * 100).toFixed(1)}% بازگشت</span>
            </div>
          </CardContent>
        </Card>

        <Card className="border-0 bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-950 dark:to-blue-900">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-blue-700 dark:text-blue-300">سود/زیان کل</CardTitle>
            {totalProfit >= 0 ? <TrendingUp className="h-4 w-4 text-blue-600" /> : <TrendingDown className="h-4 w-4 text-blue-600" />}
          </CardHeader>
          <CardContent>
            <div className={`text-2xl font-bold ${totalProfit >= 0 ? 'text-green-700 dark:text-green-300' : 'text-red-700 dark:text-red-300'}`}>
              {formatNumber(totalProfit)}
            </div>
            <div className="flex items-center gap-1 text-xs">
              {totalProfit >= 0 ? (
                <ArrowUpRight className="h-3 w-3 text-green-600" />
              ) : (
                <ArrowDownRight className="h-3 w-3 text-red-600" />
              )}
              <span className={totalProfit >= 0 ? 'text-green-600' : 'text-red-600'}>
                {((totalProfit / totalInvested) * 100).toFixed(2)}%
              </span>
            </div>
          </CardContent>
        </Card>

        <Card className="border-0 bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-950 dark:to-purple-900">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-purple-700 dark:text-purple-300">تعداد دارایی‌ها</CardTitle>
            <PieChart className="h-4 w-4 text-purple-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-purple-700 dark:text-purple-300">{investments.length}</div>
            <div className="flex items-center gap-1 text-xs text-purple-600">
              <Star className="h-3 w-3" />
              <span>{investments.filter(i => i.status === 'active').length} فعال</span>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <PortfolioChart data={portfolioData} />
        <AssetDistribution data={assetDistributionData} />
      </div>

      {/* Main Content */}
      <Tabs defaultValue="investments" className="space-y-6">
        <TabsList className="grid w-full grid-cols-2 h-12">
          <TabsTrigger value="investments" className="flex items-center gap-2">
            <Activity className="h-4 w-4" />
            سرمایه‌گذاری‌ها
          </TabsTrigger>
          <TabsTrigger value="transactions" className="flex items-center gap-2">
            <BarChart3 className="h-4 w-4" />
            تراکنش‌ها
          </TabsTrigger>
        </TabsList>

        <TabsContent value="investments" className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-bold">دارایی‌های شما</h2>
            <div className="flex items-center gap-2">
              <Badge variant="secondary">ارزش کل: {formatNumber(totalPortfolioValue)}</Badge>
              <Badge variant="outline">سود: {formatNumber(totalProfit)}</Badge>
            </div>
          </div>

          {investments.length === 0 ? (
            <Card className="border-0 bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-950 dark:to-gray-900">
              <CardContent className="flex flex-col items-center justify-center py-12">
                <DollarSign className="h-16 w-16 text-muted-foreground mb-4" />
                <h3 className="text-xl font-semibold mb-2">هنوز سرمایه‌گذاری انجام نشده</h3>
                <p className="text-muted-foreground mb-6 text-center max-w-md">
                  برای شروع سرمایه‌گذاری در دارایی‌های دیجیتال، روی دکمه زیر کلیک کنید
                </p>
                <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
                  <DialogTrigger asChild>
                    <Button className="bg-gradient-to-r from-primary to-primary/60 hover:from-primary/80 hover:to-primary/40">
                      <Rocket className="h-4 w-4 mr-2" />
                      شروع سرمایه‌گذاری
                    </Button>
                  </DialogTrigger>
                </Dialog>
              </CardContent>
            </Card>
          ) : (
            <div className="grid gap-6">
              {investments.map((investment) => {
                const { profit, profitPercentage } = calculateProfit(investment)
                return (
                  <Card key={investment.id} className="group hover:shadow-xl transition-all duration-300 border-0 bg-gradient-to-br from-background to-muted/30">
                    <CardHeader>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-4">
                          <div className="w-12 h-12 bg-gradient-to-br from-primary to-primary/60 rounded-xl flex items-center justify-center">
                            <span className="text-white font-bold text-lg">{investment.asset.symbol.charAt(0)}</span>
                          </div>
                          <div>
                            <CardTitle className="text-lg font-bold flex items-center gap-2">
                              {investment.asset.name}
                              <Badge variant="outline">{investment.asset.symbol}</Badge>
                              <Badge variant="secondary">{investment.asset.category}</Badge>
                            </CardTitle>
                            <CardDescription className="flex items-center gap-2">
                              <Clock className="h-4 w-4" />
                              خریداری شده در {new Date(investment.createdAt).toLocaleDateString('fa-IR')}
                            </CardDescription>
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="text-2xl font-bold">{formatNumber(investment.currentValue)}</div>
                          <div className={`flex items-center gap-1 ${profit >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                            {profit >= 0 ? <TrendingUp className="h-4 w-4" /> : <TrendingDown className="h-4 w-4" />}
                            <span className="font-semibold">{profit >= 0 ? '+' : ''}{formatNumber(profit)} ({profitPercentage.toFixed(2)}%)</span>
                          </div>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                        <div className="space-y-1">
                          <p className="text-sm text-muted-foreground">تعداد</p>
                          <p className="text-lg font-semibold">{investment.amount.toFixed(4)}</p>
                        </div>
                        <div className="space-y-1">
                          <p className="text-sm text-muted-foreground">قیمت خرید</p>
                          <p className="text-lg font-semibold">{formatNumber(investment.purchasePrice)}</p>
                        </div>
                        <div className="space-y-1">
                          <p className="text-sm text-muted-foreground">قیمت فعلی</p>
                          <p className="text-lg font-semibold">{formatNumber(investment.asset.price)}</p>
                        </div>
                        <div className="space-y-1">
                          <p className="text-sm text-muted-foreground">بازده سالانه</p>
                          <p className="text-lg font-semibold text-green-600">{formatAPY(investment.asset.apy)}</p>
                        </div>
                      </div>
                      <div className="mt-4 flex gap-2">
                        <Button className="flex-1" size="sm">
                          <Target className="h-4 w-4 mr-2" />
                          خرید بیشتر
                        </Button>
                        <Button variant="outline" className="flex-1" size="sm">
                          <Activity className="h-4 w-4 mr-2" />
                          تحلیل
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                )
              })}
            </div>
          )}
        </TabsContent>

        <TabsContent value="transactions" className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-bold">تاریخچه تراکنش‌ها</h2>
            <div className="flex items-center gap-2">
              <Badge variant="secondary">کل تراکنش‌ها: {transactions.length}</Badge>
            </div>
          </div>

          <div className="space-y-4">
            {transactions.map((transaction) => (
              <Card key={transaction.id} className="hover:shadow-lg transition-all duration-300">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                        transaction.type === 'buy' ? 'bg-green-100 text-green-600' : 'bg-red-100 text-red-600'
                      }`}>
                        {transaction.type === 'buy' ? (
                          <ArrowUpRight className="h-5 w-5" />
                        ) : (
                          <ArrowDownRight className="h-5 w-5" />
                        )}
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <h3 className="font-semibold">
                            {transaction.type === 'buy' ? 'خرید' : 'فروش'} {transaction.asset}
                          </h3>
                          <Badge variant={transaction.type === 'buy' ? 'default' : 'secondary'}>
                            {transaction.type === 'buy' ? 'خرید' : 'فروش'}
                          </Badge>
                        </div>
                        <p className="text-sm text-muted-foreground">
                          {new Date(transaction.timestamp).toLocaleString('fa-IR')}
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-lg font-semibold">{formatNumber(transaction.amount * transaction.price)}</div>
                      <div className="text-sm text-muted-foreground">
                        {transaction.amount} @ {formatNumber(transaction.price)}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}