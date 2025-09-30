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
import { Plus, Clock, DollarSign, TrendingUp, Shield } from 'lucide-react'

interface Loan {
  id: string
  amount: number
  interestRate: number
  collateralValue: number
  status: string
  dueDate: string
  createdAt: string
  collaterals: {
    asset: {
      name: string
      symbol: string
      price: number
    }
    amount: number
    value: number
  }[]
}

interface Asset {
  id: string
  name: string
  symbol: string
  price: number
  category: string
}

export default function LoansPage() {
  const [loans, setLoans] = useState<Loan[]>([])
  const [assets, setAssets] = useState<Asset[]>([])
  const [loading, setLoading] = useState(true)
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [loanAmount, setLoanAmount] = useState('')
  const [selectedCollateral, setSelectedCollateral] = useState('')
  const [collateralAmount, setCollateralAmount] = useState('')

  useEffect(() => {
    const fetchData = async () => {
      try {
        // Mock data for demonstration
        const mockLoans: Loan[] = [
          {
            id: '1',
            amount: 10000,
            interestRate: 8.5,
            collateralValue: 15000,
            status: 'active',
            dueDate: '2024-12-31',
            createdAt: '2024-01-15',
            collaterals: [
              {
                asset: {
                  name: 'Real Estate Token',
                  symbol: 'RET',
                  price: 1250.50
                },
                amount: 12,
                value: 15000
              }
            ]
          }
        ]

        const assetsResponse = await fetch('/api/assets')
        const assetsData = await assetsResponse.json()

        setLoans(mockLoans)
        setAssets(assetsData)
        setLoading(false)
      } catch (error) {
        console.error('Error fetching data:', error)
        setLoading(false)
      }
    }

    fetchData()
  }, [])

  const handleApplyLoan = async () => {
    if (!loanAmount || !selectedCollateral || !collateralAmount) return

    try {
      // Mock loan creation
      const newLoan: Loan = {
        id: Date.now().toString(),
        amount: parseFloat(loanAmount),
        interestRate: 8.5,
        collateralValue: parseFloat(collateralAmount) * assets.find(a => a.id === selectedCollateral)!.price,
        status: 'pending',
        dueDate: new Date(Date.now() + 365 * 24 * 60 * 60 * 1000).toISOString(),
        createdAt: new Date().toISOString(),
        collaterals: [
          {
            asset: assets.find(a => a.id === selectedCollateral)!,
            amount: parseFloat(collateralAmount),
            value: parseFloat(collateralAmount) * assets.find(a => a.id === selectedCollateral)!.price
          }
        ]
      }

      setLoans([...loans, newLoan])
      setIsDialogOpen(false)
      setLoanAmount('')
      setSelectedCollateral('')
      setCollateralAmount('')
    } catch (error) {
      console.error('Error creating loan:', error)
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

  const formatPercentage = (num: number) => {
    return `${num.toFixed(1)}%`
  }

  const getDaysUntilDue = (dueDate: string) => {
    const due = new Date(dueDate)
    const now = new Date()
    const diffTime = due.getTime() - now.getTime()
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))
    return diffDays
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active':
        return 'bg-green-100 text-green-800'
      case 'pending':
        return 'bg-yellow-100 text-yellow-800'
      case 'repaid':
        return 'bg-blue-100 text-blue-800'
      case 'defaulted':
        return 'bg-red-100 text-red-800'
      default:
        return 'bg-gray-100 text-gray-800'
    }
  }

  const getStatusText = (status: string) => {
    switch (status) {
      case 'active':
        return 'فعال'
      case 'pending':
        return 'در انتظار'
      case 'repaid':
        return 'تسویه شده'
      case 'defaulted':
        return 'ناتوان در پرداخت'
      default:
        return status
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-primary"></div>
      </div>
    )
  }

  const totalLoans = loans.reduce((sum, loan) => sum + loan.amount, 0)
  const totalCollateral = loans.reduce((sum, loan) => sum + loan.collateralValue, 0)
  const averageInterestRate = loans.length > 0 
    ? loans.reduce((sum, loan) => sum + loan.interestRate, 0) / loans.length 
    : 0

  return (
    <div className="container mx-auto p-4 max-w-7xl">
      {/* Header */}
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-4xl font-bold mb-2">وام‌های DeFi</h1>
          <p className="text-muted-foreground">وام‌دهی و استقراض با ضمانت دارایی‌های دیجیتال</p>
        </div>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="h-4 w-4 mr-2" />
              درخواست وام جدید
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>درخواست وام جدید</DialogTitle>
              <DialogDescription>
                با ضمانت دارایی‌های دیجیتال خود وام دریافت کنید
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <div>
                <Label htmlFor="amount">مبلغ وام (USD)</Label>
                <Input
                  id="amount"
                  type="number"
                  value={loanAmount}
                  onChange={(e) => setLoanAmount(e.target.value)}
                  placeholder="10000"
                />
              </div>
              <div>
                <Label htmlFor="collateral">دارایی ضمانت</Label>
                <Select value={selectedCollateral} onValueChange={setSelectedCollateral}>
                  <SelectTrigger>
                    <SelectValue placeholder="دارایی ضمانت را انتخاب کنید" />
                  </SelectTrigger>
                  <SelectContent>
                    {assets.map((asset) => (
                      <SelectItem key={asset.id} value={asset.id}>
                        {asset.name} ({asset.symbol}) - {formatNumber(asset.price)}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label htmlFor="collateralAmount">مقدار ضمانت</Label>
                <Input
                  id="collateralAmount"
                  type="number"
                  value={collateralAmount}
                  onChange={(e) => setCollateralAmount(e.target.value)}
                  placeholder="10"
                />
              </div>
              <div className="bg-muted p-4 rounded-lg">
                <p className="text-sm text-muted-foreground">
                  نرخ بهره: <span className="font-semibold">8.5%</span>
                </p>
                <p className="text-sm text-muted-foreground">
                  مدت وام: <span className="font-semibold">12 ماه</span>
                </p>
              </div>
              <Button onClick={handleApplyLoan} className="w-full">
                تأیید درخواست وام
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">مجموع وام‌ها</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{formatNumber(totalLoans)}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">مجموع ضمانت‌ها</CardTitle>
            <Shield className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{formatNumber(totalCollateral)}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">متوسط نرخ بهره</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{formatPercentage(averageInterestRate)}</div>
          </CardContent>
        </Card>
      </div>

      {/* Lending & Borrowing Info */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="h-5 w-5" />
              وام‌دهی
            </CardTitle>
            <CardDescription>
              دارایی‌های خود را وام دهید و سود کسب کنید
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <div className="flex justify-between mb-2">
                <span className="text-sm">نرخ وام‌دهی</span>
                <span className="text-sm font-medium">8.5%</span>
              </div>
              <Progress value={85} className="h-2" />
            </div>
            <div>
              <div className="flex justify-between mb-2">
                <span className="text-sm">مجموع وام‌های فعال</span>
                <span className="text-sm font-medium">{formatNumber(2500000)}</span>
              </div>
              <Progress value={60} className="h-2" />
            </div>
            <Button className="w-full">شروع وام‌دهی</Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Clock className="h-5 w-5" />
              استقراض
            </CardTitle>
            <CardDescription>
              با ضمانت دارایی‌ها وام بگیرید
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <div className="flex justify-between mb-2">
                <span className="text-sm">نرخ استقراض</span>
                <span className="text-sm font-medium">12.3%</span>
              </div>
              <Progress value={75} className="h-2" />
            </div>
            <div>
              <div className="flex justify-between mb-2">
                <span className="text-sm">ضمانت مورد نیاز</span>
                <span className="text-sm font-medium">150%</span>
              </div>
              <Progress value={90} className="h-2" />
            </div>
            <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
              <DialogTrigger asChild>
                <Button className="w-full">درخواست وام</Button>
              </DialogTrigger>
            </Dialog>
          </CardContent>
        </Card>
      </div>

      {/* Loans List */}
      <div className="space-y-4">
        <h2 className="text-2xl font-bold">وام‌های من</h2>
        {loans.length === 0 ? (
          <Card>
            <CardContent className="flex flex-col items-center justify-center py-12">
              <DollarSign className="h-12 w-12 text-muted-foreground mb-4" />
              <h3 className="text-lg font-semibold mb-2">هنوز وامی دریافت نکرده‌اید</h3>
              <p className="text-muted-foreground mb-4">برای دریافت وام، روی دکمه درخواست وام جدید کلیک کنید</p>
              <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
                <DialogTrigger asChild>
                  <Button>
                    <Plus className="h-4 w-4 mr-2" />
                    درخواست وام جدید
                  </Button>
                </DialogTrigger>
              </Dialog>
            </CardContent>
          </Card>
        ) : (
          loans.map((loan) => {
            const daysUntilDue = getDaysUntilDue(loan.dueDate)
            return (
              <Card key={loan.id}>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle className="flex items-center gap-2">
                        وام #{loan.id.slice(-6)}
                        <Badge className={getStatusColor(loan.status)}>
                          {getStatusText(loan.status)}
                        </Badge>
                      </CardTitle>
                      <CardDescription>
                        تاریخ سررسید: {new Date(loan.dueDate).toLocaleDateString('fa-IR')}
                      </CardDescription>
                    </div>
                    <div className="text-right">
                      <div className="text-2xl font-bold">{formatNumber(loan.amount)}</div>
                      <div className="text-sm text-muted-foreground">
                        نرخ بهره: {formatPercentage(loan.interestRate)}
                      </div>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                      <p className="text-sm text-muted-foreground">مبلغ وام</p>
                      <p className="text-lg font-semibold">{formatNumber(loan.amount)}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">ارزش ضمانت</p>
                      <p className="text-lg font-semibold">{formatNumber(loan.collateralValue)}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">تا سررسید</p>
                      <p className="text-lg font-semibold">{daysUntilDue} روز</p>
                    </div>
                  </div>
                  <div className="mt-4">
                    <p className="text-sm text-muted-foreground mb-2">دارایی‌های ضمانت:</p>
                    <div className="flex flex-wrap gap-2">
                      {loan.collaterals.map((collateral, index) => (
                        <Badge key={index} variant="outline">
                          {collateral.amount} {collateral.asset.symbol}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            )
          })
        )}
      </div>
    </div>
  )
}