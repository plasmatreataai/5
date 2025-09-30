'use client'

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { 
  TrendingUp, 
  TrendingDown, 
  DollarSign, 
  Wallet, 
  BarChart3, 
  Users, 
  Shield, 
  Globe,
  Clock,
  Zap,
  Target,
  Award,
  Star,
  ArrowUpRight,
  ArrowDownRight,
  Activity,
  Flame,
  Gem,
  Rocket,
  Sparkles
} from 'lucide-react'

interface StatCardProps {
  title: string
  value: string
  change: string
  changeType: 'positive' | 'negative'
  icon: React.ReactNode
  description: string
}

export function StatCard({ title, value, change, changeType, icon, description }: StatCardProps) {
  return (
    <Card className="relative overflow-hidden group hover:shadow-lg transition-all duration-300">
      <div className="absolute inset-0 bg-gradient-to-r from-primary/5 to-primary/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2 relative z-10">
        <CardTitle className="text-sm font-medium">{title}</CardTitle>
        <div className="p-2 bg-primary/10 rounded-lg">
          {icon}
        </div>
      </CardHeader>
      <CardContent className="relative z-10">
        <div className="text-2xl font-bold mb-1">{value}</div>
        <div className="flex items-center gap-1 text-xs">
          {changeType === 'positive' ? (
            <ArrowUpRight className="h-3 w-3 text-green-600" />
          ) : (
            <ArrowDownRight className="h-3 w-3 text-red-600" />
          )}
          <span className={changeType === 'positive' ? 'text-green-600' : 'text-red-600'}>
            {change}
          </span>
          <span className="text-muted-foreground">{description}</span>
        </div>
      </CardContent>
    </Card>
  )
}

interface AssetCardProps {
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

export function AssetCard({ 
  name, 
  symbol, 
  price, 
  change24h, 
  totalValue, 
  apy, 
  category, 
  volume24h,
  marketCap,
  rank
}: AssetCardProps) {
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

  return (
    <Card className="group hover:shadow-xl transition-all duration-300 border-0 bg-gradient-to-br from-background to-muted/30">
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="relative">
              <div className="w-12 h-12 bg-gradient-to-br from-primary to-primary/60 rounded-xl flex items-center justify-center">
                <span className="text-white font-bold text-lg">{symbol.charAt(0)}</span>
              </div>
              <Badge className="absolute -top-2 -right-2 w-6 h-6 p-0 flex items-center justify-center text-xs">
                #{rank}
              </Badge>
            </div>
            <div>
              <CardTitle className="text-lg font-bold">{name}</CardTitle>
              <div className="flex items-center gap-2">
                <Badge variant="outline" className="text-xs">{symbol}</Badge>
                <Badge variant="secondary" className="text-xs">{category}</Badge>
              </div>
            </div>
          </div>
          <div className="text-right">
            <div className="text-2xl font-bold">{formatNumber(price)}</div>
            <div className={`flex items-center gap-1 ${change24h >= 0 ? 'text-green-600' : 'text-red-600'}`}>
              {change24h >= 0 ? <TrendingUp className="h-4 w-4" /> : <TrendingDown className="h-4 w-4" />}
              <span className="font-semibold">{Math.abs(change24h)}%</span>
            </div>
          </div>
        </div>
      </CardHeader>
      <CardContent className="pt-0">
        <div className="grid grid-cols-2 gap-4 mb-4">
          <div className="space-y-1">
            <p className="text-xs text-muted-foreground">ارزش بازار</p>
            <p className="font-semibold">{formatNumber(marketCap)}</p>
          </div>
          <div className="space-y-1">
            <p className="text-xs text-muted-foreground">حجم 24h</p>
            <p className="font-semibold">{formatNumber(volume24h)}</p>
          </div>
          <div className="space-y-1">
            <p className="text-xs text-muted-foreground">APY</p>
            <p className="font-semibold text-green-600">{formatAPY(apy)}</p>
          </div>
          <div className="space-y-1">
            <p className="text-xs text-muted-foreground">ارزش کل</p>
            <p className="font-semibold">{formatNumber(totalValue)}</p>
          </div>
        </div>
        <div className="flex gap-2">
          <Button className="flex-1" size="sm">
            <Rocket className="h-4 w-4 mr-2" />
            سرمایه‌گذاری
          </Button>
          <Button variant="outline" size="sm" className="flex-1">
            <Activity className="h-4 w-4 mr-2" />
            تحلیل
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}

interface PoolCardProps {
  name: string
  totalLiquidity: number
  volume24h: number
  apy: number
  tvl: number
  fee: number
  assets: string[]
}

export function PoolCard({ name, totalLiquidity, volume24h, apy, tvl, fee, assets }: PoolCardProps) {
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

  return (
    <Card className="group hover:shadow-xl transition-all duration-300 border-0 bg-gradient-to-br from-background to-muted/30">
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="text-lg font-bold flex items-center gap-2">
              <Flame className="h-5 w-5 text-orange-500" />
              {name}
            </CardTitle>
            <CardDescription className="flex items-center gap-2 mt-1">
              {assets.map((asset, index) => (
                <Badge key={index} variant="outline" className="text-xs">
                  {asset}
                </Badge>
              ))}
            </CardDescription>
          </div>
          <div className="text-right">
            <div className="text-2xl font-bold">{formatNumber(tvl)}</div>
            <div className="text-sm text-muted-foreground">TVL</div>
          </div>
        </div>
      </CardHeader>
      <CardContent className="pt-0">
        <div className="grid grid-cols-2 gap-4 mb-4">
          <div className="space-y-1">
            <p className="text-xs text-muted-foreground">نقدینگی کل</p>
            <p className="font-semibold">{formatNumber(totalLiquidity)}</p>
          </div>
          <div className="space-y-1">
            <p className="text-xs text-muted-foreground">حجم 24h</p>
            <p className="font-semibold">{formatNumber(volume24h)}</p>
          </div>
          <div className="space-y-1">
            <p className="text-xs text-muted-foreground">APY</p>
            <p className="font-semibold text-green-600">{formatAPY(apy)}</p>
          </div>
          <div className="space-y-1">
            <p className="text-xs text-muted-foreground">کارمزد</p>
            <p className="font-semibold">{fee}%</p>
          </div>
        </div>
        <div className="flex gap-2">
          <Button className="flex-1" size="sm">
            <Sparkles className="h-4 w-4 mr-2" />
            تأمین نقدینگی
          </Button>
          <Button variant="outline" size="sm" className="flex-1">
            <Target className="h-4 w-4 mr-2" />
            معامله
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}

interface YieldFarmingCardProps {
  title: string
  description: string
  apy: number
  tvl: number
  multiplier: number
  isStaked: boolean
  rewards: string[]
}

export function YieldFarmingCard({ 
  title, 
  description, 
  apy, 
  tvl, 
  multiplier, 
  isStaked, 
  rewards 
}: YieldFarmingCardProps) {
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

  return (
    <Card className="group hover:shadow-xl transition-all duration-300 border-0 bg-gradient-to-br from-background to-muted/30">
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="text-lg font-bold flex items-center gap-2">
              <Gem className="h-5 w-5 text-purple-500" />
              {title}
            </CardTitle>
            <CardDescription>{description}</CardDescription>
          </div>
          <div className="text-right">
            <div className="text-2xl font-bold text-green-600">{formatAPY(apy)}</div>
            <div className="text-sm text-muted-foreground">APY</div>
          </div>
        </div>
      </CardHeader>
      <CardContent className="pt-0">
        <div className="grid grid-cols-2 gap-4 mb-4">
          <div className="space-y-1">
            <p className="text-xs text-muted-foreground">TVL</p>
            <p className="font-semibold">{formatNumber(tvl)}</p>
          </div>
          <div className="space-y-1">
            <p className="text-xs text-muted-foreground">ضریب</p>
            <p className="font-semibold">x{multiplier}</p>
          </div>
        </div>
        <div className="mb-4">
          <p className="text-xs text-muted-foreground mb-2">پاداش‌ها:</p>
          <div className="flex flex-wrap gap-1">
            {rewards.map((reward, index) => (
              <Badge key={index} variant="secondary" className="text-xs">
                {reward}
              </Badge>
            ))}
          </div>
        </div>
        <Button className={`w-full ${isStaked ? 'bg-green-600 hover:bg-green-700' : ''}`} size="sm">
          {isStaked ? (
            <>
              <Award className="h-4 w-4 mr-2" />
              سهام‌گذاری شده
            </>
          ) : (
            <>
              <Zap className="h-4 w-4 mr-2" />
              شروع سهام‌گذاری
            </>
          )}
        </Button>
      </CardContent>
    </Card>
  )
}