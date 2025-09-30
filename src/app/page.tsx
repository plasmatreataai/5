'use client'

import { useState, useEffect } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { 
  TrendingUp, 
  TrendingDown, 
  DollarSign, 
  Wallet, 
  BarChart3, 
  Users, 
  Shield, 
  Globe,
  Activity,
  Zap,
  Target,
  Award,
  Star,
  Rocket,
  Sparkles,
  Flame,
  Gem,
  Clock,
  ArrowUpRight,
  ArrowDownRight
} from 'lucide-react'
import { StatCard, AssetCard, PoolCard, YieldFarmingCard } from '@/components/advanced-ui'
import { PortfolioChart, AssetDistribution, PriceChart, VolumeChart } from '@/components/charts'

interface Asset {
  id: string
  name: string
  symbol: string
  price: number
  change24h: number
  totalValue: number
  apy: number
  category: string
  volume24h: number
  marketCap: number
  rank: number
}

interface LiquidityPool {
  id: string
  name: string
  totalLiquidity: number
  volume24h: number
  apy: number
  tvl: number
  fee: number
  assets: string[]
}

interface YieldFarm {
  id: string
  title: string
  description: string
  apy: number
  tvl: number
  multiplier: number
  isStaked: boolean
  rewards: string[]
}

export default function Home() {
  const [assets, setAssets] = useState<Asset[]>([])
  const [pools, setPools] = useState<LiquidityPool[]>([])
  const [yieldFarms, setYieldFarms] = useState<YieldFarm[]>([])
  const [loading, setLoading] = useState(true)
  const [timeRange, setTimeRange] = useState('24h')

  useEffect(() => {
    const fetchData = async () => {
      try {
        // Fetch assets from API
        const assetsResponse = await fetch('/api/assets')
        const assetsData = await assetsResponse.json()

        // Fetch pools from API
        const poolsResponse = await fetch('/api/pools')
        const poolsData = await poolsResponse.json()

        // Mock yield farms data
        const mockYieldFarms: YieldFarm[] = [
          {
            id: '1',
            title: 'RET-USDC LP',
            description: 'استخر نقدینگی RET-USDC با پاداش‌های اضافی',
            apy: 25.5,
            tvl: 15000000,
            multiplier: 2.5,
            isStaked: false,
            rewards: ['RET', 'USDC', 'GOV']
          },
          {
            id: '2',
            title: 'GLD Single Stake',
            description: 'سهام‌گذاری تک دارایی GLD با ریسک کم',
            apy: 12.8,
            tvl: 8000000,
            multiplier: 1.0,
            isStaked: true,
            rewards: ['GLD']
          },
          {
            id: '3',
            title: 'TST-BNB LP',
            description: 'استخر نقدینگی بین زنجیره‌ای TST-BNB',
            apy: 35.2,
            tvl: 12000000,
            multiplier: 3.0,
            isStaked: false,
            rewards: ['TST', 'BNB', 'GOV']
          }
        ]

        // Enhanced assets data
        const enhancedAssets = assetsData.map((asset: any, index: number) => ({
          ...asset,
          volume24h: Math.random() * 1000000,
          marketCap: asset.totalValue * (1 + Math.random()),
          rank: index + 1
        }))

        // Enhanced pools data
        const enhancedPools = poolsData.map((pool: any) => ({
          ...pool,
          fee: 0.3,
          assets: [pool.name.split('-')[0], pool.name.split('-')[1]]
        }))

        setAssets(enhancedAssets)
        setPools(enhancedPools)
        setYieldFarms(mockYieldFarms)
        setLoading(false)
      } catch (error) {
        console.error('Error fetching data:', error)
        setLoading(false)
      }
    }

    fetchData()
  }, [])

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

  // Mock data for charts
  const portfolioData = [
    { name: '1', value: 45000 },
    { name: '5', value: 52000 },
    { name: '10', value: 48000 },
    { name: '15', value: 61000 },
    { name: '20', value: 58000 },
    { name: '25', value: 67000 },
    { name: '30', value: 72000 }
  ]

  const assetDistributionData = [
    { name: 'RET', value: 45, color: '#8884d8' },
    { name: 'GLD', value: 30, color: '#82ca9d' },
    { name: 'TST', value: 25, color: '#ffc658' }
  ]

  const priceData = [
    { time: '00:00', price: 1250 },
    { time: '04:00', price: 1260 },
    { time: '08:00', price: 1245 },
    { time: '12:00', price: 1280 },
    { time: '16:00', price: 1275 },
    { time: '20:00', price: 1290 },
    { time: '24:00', price: 1285 }
  ]

  const volumeData = [
    { name: 'Mon', value: 1200000 },
    { name: 'Tue', value: 980000 },
    { name: 'Wed', value: 1400000 },
    { name: 'Thu', value: 1100000 },
    { name: 'Fri', value: 1600000 },
    { name: 'Sat', value: 900000 },
    { name: 'Sun', value: 1300000 }
  ]

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-muted-foreground">در حال بارگذاری پلتفرم DeFi...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="container mx-auto p-4 max-w-7xl space-y-8">
      {/* Header */}
      <div className="text-center space-y-4">
        <div className="flex items-center justify-center gap-2">
          <div className="w-12 h-12 bg-gradient-to-br from-primary to-primary/60 rounded-xl flex items-center justify-center">
            <Rocket className="h-6 w-6 text-white" />
          </div>
          <h1 className="text-4xl font-bold bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
            پلتفرم DeFi حرفه‌ای
          </h1>
        </div>
        <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
          سرمایه‌گذاری هوشمند در دارایی‌های دیجیتال با امکانات پیشرفته DeFi، Yield Farming و حاکمیت غیرمتمرکز
        </p>
      </div>

      {/* Enhanced Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="ارزش کل بازار"
          value="$105M"
          change="+20.1%"
          changeType="positive"
          icon={<DollarSign className="h-5 w-5 text-primary" />}
          description="از ماه گذشته"
        />
        <StatCard
          title="کل دارایی‌ها"
          value="12"
          change="+2"
          changeType="positive"
          icon={<Wallet className="h-5 w-5 text-primary" />}
          description="جدید در این هفته"
        />
        <StatCard
          title="حجم معاملات 24h"
          value="$1.2M"
          change="+15.2%"
          changeType="positive"
          icon={<BarChart3 className="h-5 w-5 text-primary" />}
          description="از دیروز"
        />
        <StatCard
          title="کاربران فعال"
          value="8,549"
          change="+201"
          changeType="positive"
          icon={<Users className="h-5 w-5 text-primary" />}
          description="جدید امروز"
        />
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <PortfolioChart data={portfolioData} />
        <AssetDistribution data={assetDistributionData} />
      </div>

      {/* Main Content */}
      <Tabs defaultValue="assets" className="space-y-6">
        <TabsList className="grid w-full grid-cols-5 h-12">
          <TabsTrigger value="assets" className="flex items-center gap-2">
            <Activity className="h-4 w-4" />
            دارایی‌ها
          </TabsTrigger>
          <TabsTrigger value="pools" className="flex items-center gap-2">
            <Flame className="h-4 w-4" />
            استخرها
          </TabsTrigger>
          <TabsTrigger value="yield" className="flex items-center gap-2">
            <Gem className="h-4 w-4" />
            Yield Farming
          </TabsTrigger>
          <TabsTrigger value="defi" className="flex items-center gap-2">
            <Shield className="h-4 w-4" />
            DeFi
          </TabsTrigger>
          <TabsTrigger value="loans" className="flex items-center gap-2">
            <DollarSign className="h-4 w-4" />
            وام‌ها
          </TabsTrigger>
        </TabsList>

        <TabsContent value="assets" className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-bold">دارایی‌های دیجیتال</h2>
            <div className="flex items-center gap-2">
              <Select value={timeRange} onValueChange={setTimeRange}>
                <SelectTrigger className="w-32">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="24h">24h</SelectItem>
                  <SelectItem value="7d">7d</SelectItem>
                  <SelectItem value="30d">30d</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          
          <div className="grid gap-6">
            {assets.map((asset) => (
              <AssetCard
                key={asset.id}
                name={asset.name}
                symbol={asset.symbol}
                price={asset.price}
                change24h={asset.change24h}
                totalValue={asset.totalValue}
                apy={asset.apy}
                category={asset.category}
                volume24h={asset.volume24h}
                marketCap={asset.marketCap}
                rank={asset.rank}
              />
            ))}
          </div>

          <PriceChart data={priceData} />
        </TabsContent>

        <TabsContent value="pools" className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-bold">استخرهای نقدینگی</h2>
            <div className="flex items-center gap-2">
              <Badge variant="secondary">TVL: $24M</Badge>
              <Badge variant="outline">24h Volume: $1.2M</Badge>
            </div>
          </div>
          
          <div className="grid gap-6">
            {pools.map((pool) => (
              <PoolCard
                key={pool.id}
                name={pool.name}
                totalLiquidity={pool.totalLiquidity}
                volume24h={pool.volume24h}
                apy={pool.apy}
                tvl={pool.tvl}
                fee={pool.fee}
                assets={pool.assets}
              />
            ))}
          </div>

          <VolumeChart data={volumeData} />
        </TabsContent>

        <TabsContent value="yield" className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-bold">Yield Farming</h2>
            <div className="flex items-center gap-2">
              <Badge variant="secondary">Total APY: up to 35%</Badge>
              <Badge variant="outline">Total TVL: $35M</Badge>
            </div>
          </div>
          
          <div className="grid gap-6">
            {yieldFarms.map((farm) => (
              <YieldFarmingCard
                key={farm.id}
                title={farm.title}
                description={farm.description}
                apy={farm.apy}
                tvl={farm.tvl}
                multiplier={farm.multiplier}
                isStaked={farm.isStaked}
                rewards={farm.rewards}
              />
            ))}
          </div>
        </TabsContent>

        <TabsContent value="defi" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card className="border-0 bg-gradient-to-br from-green-50 to-green-100 dark:from-green-950 dark:to-green-900">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-green-700 dark:text-green-300">
                  <Shield className="h-5 w-5" />
                  وام‌دهی و استقراض
                </CardTitle>
                <CardDescription>
                  وام دهید یا با ضمانت دارایی‌ها وام بگیرید
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <div className="flex justify-between mb-2">
                    <span className="text-sm">نرخ وام‌دهی</span>
                    <span className="text-sm font-medium text-green-600">8.5%</span>
                  </div>
                  <Progress value={85} className="h-2" />
                </div>
                <div>
                  <div className="flex justify-between mb-2">
                    <span className="text-sm">نرخ استقراض</span>
                    <span className="text-sm font-medium text-red-600">12.3%</span>
                  </div>
                  <Progress value={60} className="h-2" />
                </div>
                <div className="flex gap-2">
                  <Button className="flex-1 bg-green-600 hover:bg-green-700">
                    <Zap className="h-4 w-4 mr-2" />
                    وام دهید
                  </Button>
                  <Button variant="outline" className="flex-1">
                    <Target className="h-4 w-4 mr-2" />
                    وام بگیرید
                  </Button>
                </div>
              </CardContent>
            </Card>

            <Card className="border-0 bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-950 dark:to-purple-900">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-purple-700 dark:text-purple-300">
                  <Globe className="h-5 w-5" />
                  حاکمیت غیرمتمرکز
                </CardTitle>
                <CardDescription>
                  در تصمیمات پلتفرم مشارکت کنید
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <div className="flex justify-between mb-2">
                    <span className="text-sm">توکن‌های حاکمیتی شما</span>
                    <span className="text-sm font-medium">1,250 GOV</span>
                  </div>
                  <Progress value={45} className="h-2" />
                </div>
                <div>
                  <div className="flex justify-between mb-2">
                    <span className="text-sm">قدرت رأی</span>
                    <span className="text-sm font-medium">0.45%</span>
                  </div>
                  <Progress value={30} className="h-2" />
                </div>
                <Button className="w-full bg-purple-600 hover:bg-purple-700" asChild>
                  <a href="/governance">
                    <Award className="h-4 w-4 mr-2" />
                    مشاهده پیشنهادات
                  </a>
                </Button>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="loans" className="space-y-6">
          <Card className="border-0 bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-950 dark:to-blue-900">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-blue-700 dark:text-blue-300">
                <DollarSign className="h-5 w-5" />
                وام‌های DeFi
              </CardTitle>
              <CardDescription>
                وام‌دهی و استقراض با ضمانت دارایی‌های دیجیتال
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold">وام‌دهی</h3>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span>نرخ وام‌دهی</span>
                      <span className="font-semibold text-green-600">8.5%</span>
                    </div>
                    <div className="flex justify-between">
                      <span>مجموع وام‌های فعال</span>
                      <span className="font-semibold">$2.5M</span>
                    </div>
                    <div className="flex justify-between">
                      <span>کل سود پرداخت شده</span>
                      <span className="font-semibold">$125K</span>
                    </div>
                  </div>
                  <Button className="w-full bg-green-600 hover:bg-green-700" asChild>
                    <a href="/loans">
                      <Zap className="h-4 w-4 mr-2" />
                      مدیریت وام‌ها
                    </a>
                  </Button>
                </div>
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold">استقراض</h3>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span>نرخ استقراض</span>
                      <span className="font-semibold text-red-600">12.3%</span>
                    </div>
                    <div className="flex justify-between">
                      <span>ضمانت مورد نیاز</span>
                      <span className="font-semibold">150%</span>
                    </div>
                    <div className="flex justify-between">
                      <span>حداکثر وام</span>
                      <span className="font-semibold">$500K</span>
                    </div>
                  </div>
                  <Button className="w-full bg-blue-600 hover:bg-blue-700" asChild>
                    <a href="/loans">
                      <Target className="h-4 w-4 mr-2" />
                      درخواست وام
                    </a>
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}