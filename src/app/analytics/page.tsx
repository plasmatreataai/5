'use client'

import { useState, useEffect } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { 
  LineChart, 
  Line, 
  AreaChart, 
  Area, 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  PieChart, 
  Pie, 
  Cell, 
  RadarChart, 
  PolarGrid, 
  PolarAngleAxis, 
  PolarRadiusAxis, 
  Radar,
  ComposedChart,
  Scatter,
  ScatterChart
} from 'recharts'
import { 
  TrendingUp, 
  TrendingDown, 
  DollarSign, 
  Activity, 
  Target, 
  Award,
  Star,
  ArrowUpRight,
  ArrowDownRight,
  PieChart as PieChartIcon,
  BarChart3,
  LineChart as LineChartIcon,
  Zap,
  Gem,
  Users,
  Globe,
  Shield,
  Clock,
  Filter,
  Download,
  RefreshCw
} from 'lucide-react'

interface AnalyticsData {
  portfolioValue: number
  totalProfit: number
  dailyVolume: number
  activeUsers: number
  marketTrend: 'up' | 'down' | 'stable'
  topPerformers: Array<{
    name: string
    symbol: string
    change: number
    volume: number
  }>
  riskAnalysis: Array<{
    category: string
    value: number
    max: number
  }>
  correlationMatrix: Array<{
    asset1: string
    asset2: string
    correlation: number
  }>
}

interface TimeSeriesData {
  timestamp: string
  value: number
  volume?: number
}

export default function AnalyticsPage() {
  const [analyticsData, setAnalyticsData] = useState<AnalyticsData | null>(null)
  const [timeRange, setTimeRange] = useState('7d')
  const [loading, setLoading] = useState(true)
  const [selectedMetrics, setSelectedMetrics] = useState(['portfolio', 'volume', 'users'])

  useEffect(() => {
    const fetchData = async () => {
      try {
        // Mock analytics data
        const mockData: AnalyticsData = {
          portfolioValue: 2850000,
          totalProfit: 450000,
          dailyVolume: 1200000,
          activeUsers: 8549,
          marketTrend: 'up',
          topPerformers: [
            { name: 'Tech Stocks Token', symbol: 'TST', change: 15.2, volume: 450000 },
            { name: 'Real Estate Token', symbol: 'RET', change: 8.5, volume: 320000 },
            { name: 'Gold Token', symbol: 'GLD', change: 3.2, volume: 280000 }
          ],
          riskAnalysis: [
            { category: 'نوسان', value: 65, max: 100 },
            { category: 'نقدشوندگی', value: 85, max: 100 },
            { category: 'ریسک بازار', value: 45, max: 100 },
            { category: 'ریسک اعتباری', value: 25, max: 100 },
            { category: 'ریسک عملیاتی', value: 35, max: 100 }
          ],
          correlationMatrix: [
            { asset1: 'RET', asset2: 'GLD', correlation: 0.3 },
            { asset1: 'RET', asset2: 'TST', correlation: -0.2 },
            { asset1: 'GLD', asset2: 'TST', correlation: 0.1 }
          ]
        }

        setAnalyticsData(mockData)
        setLoading(false)
      } catch (error) {
        console.error('Error fetching analytics data:', error)
        setLoading(false)
      }
    }

    fetchData()
  }, [timeRange])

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

  // Mock time series data
  const portfolioData: TimeSeriesData[] = [
    { timestamp: 'Jan', value: 2200000 },
    { timestamp: 'Feb', value: 2350000 },
    { timestamp: 'Mar', value: 2450000 },
    { timestamp: 'Apr', value: 2600000 },
    { timestamp: 'May', value: 2750000 },
    { timestamp: 'Jun', value: 2850000 }
  ]

  const volumeData: TimeSeriesData[] = [
    { timestamp: 'Mon', value: 980000, volume: 1200000 },
    { timestamp: 'Tue', value: 1100000, volume: 1400000 },
    { timestamp: 'Wed', value: 950000, volume: 1100000 },
    { timestamp: 'Thu', value: 1300000, volume: 1600000 },
    { timestamp: 'Fri', value: 1200000, volume: 1500000 },
    { timestamp: 'Sat', value: 800000, volume: 950000 },
    { timestamp: 'Sun', value: 900000, volume: 1050000 }
  ]

  const assetPerformanceData = [
    { name: 'RET', performance: 85, risk: 65, liquidity: 90, reward: 75 },
    { name: 'GLD', performance: 70, risk: 45, liquidity: 85, reward: 60 },
    { name: 'TST', performance: 90, risk: 80, liquidity: 75, reward: 85 }
  ]

  const distributionData = [
    { name: 'RET', value: 45, color: '#8884d8' },
    { name: 'GLD', value: 30, color: '#82ca9d' },
    { name: 'TST', value: 25, color: '#ffc658' }
  ]

  const correlationScatterData = [
    { x: 65, y: 45, z: 'RET' },
    { x: 45, y: 60, z: 'GLD' },
    { x: 80, y: 85, z: 'TST' }
  ]

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-muted-foreground">در حال بارگذاری تحلیل‌ها...</p>
        </div>
      </div>
    )
  }

  if (!analyticsData) return null

  return (
    <div className="container mx-auto p-4 max-w-7xl space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-500 to-purple-500 bg-clip-text text-transparent">
            تحلیل و آنالیتیکس
          </h1>
          <p className="text-muted-foreground text-lg">تحلیل پیشرفته بازار و عملکرد پورتفولیو</p>
        </div>
        <div className="flex items-center gap-2">
          <Select value={timeRange} onValueChange={setTimeRange}>
            <SelectTrigger className="w-32">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="24h">24h</SelectItem>
              <SelectItem value="7d">7d</SelectItem>
              <SelectItem value="30d">30d</SelectItem>
              <SelectItem value="90d">90d</SelectItem>
            </SelectContent>
          </Select>
          <Button variant="outline" size="sm">
            <Download className="h-4 w-4 mr-2" />
            خروجی
          </Button>
          <Button variant="outline" size="sm">
            <RefreshCw className="h-4 w-4 mr-2" />
            به‌روزرسانی
          </Button>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card className="border-0 bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-950 dark:to-blue-900">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-blue-700 dark:text-blue-300">ارزش پورتفولیو</CardTitle>
            <DollarSign className="h-4 w-4 text-blue-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-blue-700 dark:text-blue-300">{formatNumber(analyticsData.portfolioValue)}</div>
            <div className="flex items-center gap-1 text-xs text-green-600">
              <ArrowUpRight className="h-3 w-3" />
              <span>+18.5% از ماه گذشته</span>
            </div>
          </CardContent>
        </Card>

        <Card className="border-0 bg-gradient-to-br from-green-50 to-green-100 dark:from-green-950 dark:to-green-900">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-green-700 dark:text-green-300">سود کل</CardTitle>
            <TrendingUp className="h-4 w-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-700 dark:text-green-300">{formatNumber(analyticsData.totalProfit)}</div>
            <div className="flex items-center gap-1 text-xs text-green-600">
              <ArrowUpRight className="h-3 w-3" />
              <span>+{formatPercentage((analyticsData.totalProfit / (analyticsData.portfolioValue - analyticsData.totalProfit)) * 100)} ROI</span>
            </div>
          </CardContent>
        </Card>

        <Card className="border-0 bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-950 dark:to-purple-900">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-purple-700 dark:text-purple-300">حجم معاملات</CardTitle>
            <Activity className="h-4 w-4 text-purple-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-purple-700 dark:text-purple-300">{formatNumber(analyticsData.dailyVolume)}</div>
            <div className="flex items-center gap-1 text-xs text-purple-600">
              <ArrowUpRight className="h-3 w-3" />
              <span>+15.2% از دیروز</span>
            </div>
          </CardContent>
        </Card>

        <Card className="border-0 bg-gradient-to-br from-orange-50 to-orange-100 dark:from-orange-950 dark:to-orange-900">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-orange-700 dark:text-orange-300">کاربران فعال</CardTitle>
            <Users className="h-4 w-4 text-orange-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-orange-700 dark:text-orange-300">{analyticsData.activeUsers.toLocaleString()}</div>
            <div className="flex items-center gap-1 text-xs text-orange-600">
              <ArrowUpRight className="h-3 w-3" />
              <span>+201 جدید امروز</span>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Charts Section */}
      <Tabs defaultValue="portfolio" className="space-y-6">
        <TabsList className="grid w-full grid-cols-4 h-12">
          <TabsTrigger value="portfolio" className="flex items-center gap-2">
            <PieChartIcon className="h-4 w-4" />
            پورتفولیو
          </TabsTrigger>
          <TabsTrigger value="market" className="flex items-center gap-2">
            <BarChart3 className="h-4 w-4" />
            بازار
          </TabsTrigger>
          <TabsTrigger value="risk" className="flex items-center gap-2">
            <Shield className="h-4 w-4" />
            ریسک
          </TabsTrigger>
          <TabsTrigger value="correlation" className="flex items-center gap-2">
            <Target className="h-4 w-4" />
            همبستگی
          </TabsTrigger>
        </TabsList>

        <TabsContent value="portfolio" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <LineChartIcon className="h-5 w-5" />
                  عملکرد پورتفولیو
                </CardTitle>
                <CardDescription>تغییرات ارزش پورتفولیو در 6 ماه گذشته</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <AreaChart data={portfolioData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="timestamp" />
                    <YAxis />
                    <Tooltip 
                      formatter={(value) => [`$${Number(value).toLocaleString()}`, 'ارزش']}
                    />
                    <Area 
                      type="monotone" 
                      dataKey="value" 
                      stroke="#8884d8" 
                      fill="#8884d8" 
                      fillOpacity={0.3}
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <PieChartIcon className="h-5 w-5" />
                  توزیع دارایی‌ها
                </CardTitle>
                <CardDescription>درصد هر دارایی در پورتفولیو</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={distributionData}
                      cx="50%"
                      cy="50%"
                      outerRadius={80}
                      fill="#8884d8"
                      dataKey="value"
                      label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                    >
                      {distributionData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip formatter={(value) => [`$${Number(value).toLocaleString()}`, 'ارزش']} />
                  </PieChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Star className="h-5 w-5" />
                بهترین عملکردها
              </CardTitle>
              <CardDescription>دارایی‌های با بهترین عملکرد در دوره زمانی انتخاب شده</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {analyticsData.topPerformers.map((asset, index) => (
                  <Card key={asset.symbol} className="border-0 bg-gradient-to-br from-green-50 to-green-100 dark:from-green-950 dark:to-green-900">
                    <CardContent className="p-4">
                      <div className="flex items-center justify-between mb-2">
                        <div>
                          <h3 className="font-semibold">{asset.name}</h3>
                          <p className="text-sm text-muted-foreground">{asset.symbol}</p>
                        </div>
                        <Badge className={`w-8 h-8 rounded-full flex items-center justify-center ${
                          asset.change > 0 ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                        }`}>
                          {index + 1}
                        </Badge>
                      </div>
                      <div className="space-y-2">
                        <div className="flex justify-between">
                          <span className="text-sm">تغییر</span>
                          <span className={`font-semibold ${asset.change > 0 ? 'text-green-600' : 'text-red-600'}`}>
                            {asset.change > 0 ? '+' : ''}{formatPercentage(asset.change)}
                          </span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-sm">حجم</span>
                          <span className="font-semibold">{formatNumber(asset.volume)}</span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="market" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <BarChart3 className="h-5 w-5" />
                  حجم معاملات
                </CardTitle>
                <CardDescription>حجم معاملات روزانه در 7 روز گذشته</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <ComposedChart data={volumeData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="timestamp" />
                    <YAxis />
                    <Tooltip />
                    <Bar dataKey="volume" fill="#8884d8" />
                    <Line type="monotone" dataKey="value" stroke="#82ca9d" strokeWidth={2} />
                  </ComposedChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Activity className="h-5 w-5" />
                  نوسانات بازار
                </CardTitle>
                <CardDescription>تحلیل نوسانات و حجم معاملات</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <ScatterChart>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="x" name="نوسان" />
                    <YAxis dataKey="y" name="بازده" />
                    <Tooltip cursor={{ strokeDasharray: '3 3' }} />
                    <Scatter data={correlationScatterData} fill="#8884d8" />
                  </ScatterChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="risk" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Shield className="h-5 w-5" />
                  تحلیل ریسک
                </CardTitle>
                <CardDescription>ارزیابی انواع ریسک‌های پورتفولیو</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <RadarChart data={analyticsData.riskAnalysis}>
                    <PolarGrid />
                    <PolarAngleAxis dataKey="category" />
                    <PolarRadiusAxis angle={90} domain={[0, 100]} />
                    <Radar
                      name="ریسک"
                      dataKey="value"
                      stroke="#8884d8"
                      fill="#8884d8"
                      fillOpacity={0.3}
                    />
                    <Tooltip />
                  </RadarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Target className="h-5 w-5" />
                  عملکرد در برابر ریسک
                </CardTitle>
                <CardDescription>تحلیل عملکرد دارایی‌ها بر اساس ریسک</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <ScatterChart>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="risk" name="ریسک" />
                    <YAxis dataKey="performance" name="عملکرد" />
                    <Tooltip cursor={{ strokeDasharray: '3 3' }} />
                    <Scatter data={assetPerformanceData} fill="#82ca9d" />
                  </ScatterChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="correlation" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Target className="h-5 w-5" />
                ماتریس همبستگی
              </CardTitle>
              <CardDescription>تحلیل همبستگی بین دارایی‌های مختلف</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {analyticsData.correlationMatrix.map((corr, index) => (
                  <Card key={index} className="border-0 bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-950 dark:to-purple-900">
                    <CardContent className="p-4">
                      <div className="text-center">
                        <h3 className="font-semibold mb-2">{corr.asset1} / {corr.asset2}</h3>
                        <div className="text-2xl font-bold mb-2">
                          {corr.correlation > 0 ? '+' : ''}{corr.correlation.toFixed(2)}
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <div 
                            className={`h-2 rounded-full ${
                              corr.correlation > 0.5 ? 'bg-green-500' : 
                              corr.correlation > 0 ? 'bg-yellow-500' : 'bg-red-500'
                            }`}
                            style={{ width: `${Math.abs(corr.correlation) * 100}%` }}
                          />
                        </div>
                        <p className="text-sm text-muted-foreground mt-2">
                          {corr.correlation > 0.5 ? 'همبستگی قوی' : 
                           corr.correlation > 0 ? 'همبستگی ضعیف' : 'همبستگی معکوس'}
                        </p>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}