'use client'

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { 
  BookOpen, 
  TrendingUp, 
  DollarSign, 
  Users, 
  Vote, 
  Flame, 
  Gem, 
  Activity,
  Shield,
  Globe,
  Zap,
  Target,
  Award,
  Star,
  Rocket,
  Sparkles,
  Clock,
  ArrowUpRight,
  ArrowDownRight,
  Wallet,
  Database,
  Network,
  Key,
  BarChart3,
  PieChart,
  LineChart,
  Building,
  Leaf,
  Heart,
  Gamepad2,
  GraduationCap,
  Truck,
  Trophy,
  CheckCircle
} from 'lucide-react'

export default function Catalog() {
  const [activeTab, setActiveTab] = useState('overview')

  const assets = [
    {
      symbol: 'RET',
      name: 'Real Estate Token',
      category: 'Real Estate',
      price: 1250.50,
      change24h: 2.5,
      apy: 8.5,
      description: 'Tokenized real estate investment portfolio backed by commercial and residential properties across major cities.',
      icon: Building,
      color: 'blue'
    },
    {
      symbol: 'GLD',
      name: 'Gold Token',
      category: 'Commodities',
      price: 1850.25,
      change24h: -0.8,
      apy: 4.2,
      description: 'Tokenized gold-backed digital asset, each token represents 1 gram of physical gold stored in secure vaults.',
      icon: Star,
      color: 'yellow'
    },
    {
      symbol: 'TST',
      name: 'Tech Stocks Token',
      category: 'Stocks',
      price: 450.75,
      change24h: 5.2,
      apy: 12.8,
      description: 'Diversified technology stocks portfolio including top companies like Apple, Microsoft, Google, and Amazon.',
      icon: BarChart3,
      color: 'purple'
    },
    {
      symbol: 'GET',
      name: 'Green Energy Token',
      category: 'Energy',
      price: 89.25,
      change24h: 3.7,
      apy: 15.2,
      description: 'Investment token for renewable energy projects including solar, wind, and hydroelectric power plants.',
      icon: Leaf,
      color: 'green'
    },
    {
      symbol: 'ART',
      name: 'Art & NFT Index',
      category: 'NFT & Art',
      price: 225.80,
      change24h: 8.9,
      apy: 22.5,
      description: 'Diversified portfolio of digital art, NFTs, and collectibles from renowned artists and creators.',
      icon: PieChart,
      color: 'pink'
    },
    {
      symbol: 'AGRI',
      name: 'Agricultural Commodities',
      category: 'Agriculture',
      price: 67.45,
      change24h: -1.2,
      apy: 6.8,
      description: 'Tokenized agricultural commodities including wheat, corn, soybeans, and other essential crops.',
      icon: Truck,
      color: 'orange'
    },
    {
      symbol: 'HLTH',
      name: 'Healthcare Innovation',
      category: 'Healthcare',
      price: 340.90,
      change24h: 4.1,
      apy: 18.3,
      description: 'Biotechnology and healthcare innovation portfolio focusing on breakthrough medical technologies.',
      icon: Heart,
      color: 'red'
    },
    {
      symbol: 'GAME',
      name: 'Gaming & Metaverse',
      category: 'Gaming',
      price: 156.30,
      change24h: 12.4,
      apy: 25.7,
      description: 'Gaming tokens, virtual real estate, and metaverse assets across multiple platforms and games.',
      icon: Gamepad2,
      color: 'indigo'
    },
    {
      symbol: 'INFRA',
      name: 'Infrastructure Fund',
      category: 'Infrastructure',
      price: 78.95,
      change24h: 1.8,
      apy: 9.4,
      description: 'Infrastructure development projects including roads, bridges, airports, and public utilities.',
      icon: Building,
      color: 'gray'
    },
    {
      symbol: 'EDU',
      name: 'Education Token',
      category: 'Education',
      price: 45.60,
      change24h: 2.9,
      apy: 11.2,
      description: 'Investment in educational technology, online learning platforms, and educational institutions.',
      icon: GraduationCap,
      color: 'blue'
    },
    {
      symbol: 'SCF',
      name: 'Supply Chain Finance',
      category: 'Supply Chain',
      price: 92.75,
      change24h: -0.5,
      apy: 7.9,
      description: 'Tokenized supply chain finance and logistics optimization across global trade networks.',
      icon: Truck,
      color: 'teal'
    },
    {
      symbol: 'SPORT',
      name: 'Sports & Entertainment',
      category: 'Sports',
      price: 134.20,
      change24h: 6.3,
      apy: 14.6,
      description: 'Sports franchises, entertainment venues, and media rights investments across various leagues.',
      icon: Trophy,
      color: 'amber'
    }
  ]

  const concepts = [
    {
      title: 'DeFi (Decentralized Finance)',
      description: 'سیستم مالی غیرمتمرکز که بدون واسطه‌های سنتی مانند بانک‌ها عمل می‌کند.',
      icon: TrendingUp,
      features: [
        'بدون نیاز به واسطه‌های سنتی',
        'شفافیت کامل در تراکنش‌ها',
        'دسترسی جهانی ۲۴/۷',
        'هزینه‌های کمتر نسبت به سیستم‌های سنتی'
      ]
    },
    {
      title: 'Tokenization',
      description: 'تبدیل دارایی‌های فیزیکی و دیجیتال به توکن‌های قابل معامله در بلاکچین.',
      icon: Gem,
      features: [
        'قابلیت تقسیم دارایی‌های بزرگ',
        'افزایش نقدینگی دارایی‌ها',
        'معاملات ۲۴ ساعته',
        'شفافیت در مالکیت'
      ]
    },
    {
      title: 'Liquidity Pools',
      description: 'استخرهای نقدینگی که کاربران می‌توانند دارایی‌های خود را تأمین کرده و سود دریافت کنند.',
      icon: DollarSign,
      features: [
        'تأمین نقدینگی و دریافت سود',
        'کاهش نوسانات بازار',
        'فعال‌سازی بازارهای جدید',
        'توزیع ریسک بین تأمین‌کنندگان'
      ]
    },
    {
      title: 'Yield Farming',
      description: 'استراتژی‌های سرمایه‌گذاری برای به حداکثر رساندن بازدهی از طریق ارائه نقدینگی.',
      icon: Flame,
      features: [
        'بازدهی بالا نسبت به روش‌های سنتی',
        'پاداش‌های اضافی در قالب توکن‌ها',
        'انعطاف‌پذیری در استراتژی‌ها',
        'مشارکت در رشد پلتفرم'
      ]
    },
    {
      title: 'Governance',
      description: 'سیستم حاکمیت غیرمتمرکز که به کاربران امکان مشارکت در تصمیم‌گیری‌ها را می‌دهد.',
      icon: Vote,
      features: [
        'رأی‌گیری در مورد پیشنهادات',
        'تغییر پارامترهای پلتفرم',
        'تصمیم‌گیری جمعی',
        'شفافیت کامل در فرآیندها'
      ]
    },
    {
      title: 'Smart Contracts',
      description: 'قراردادهای هوشمند که به صورت خودکار و بدون نیاز به اعتماد عمل می‌کنند.',
      icon: Shield,
      features: [
        'اجرای خودکار قراردادها',
        'عدم نیاز به اعتماد به طرفین',
        'شفافیت در شرایط قرارداد',
        'کاهش هزینه‌های حقوقی'
      ]
    }
  ]

  const features = [
    {
      title: 'اتصال کیف پول',
      description: 'اتصال امن به کیف پول‌های دیجیتال مانند MetaMask برای احراز هویت و مدیریت دارایی‌ها.',
      icon: Wallet,
      benefits: [
        'احراز هویت غیرمتمرکز',
        'کنترل کامل بر دارایی‌ها',
        'امضای دیجیتال تراکنش‌ها',
        'سازگاری با کیف پول‌های مختلف'
      ]
    },
    {
      title: 'مدیریت دارایی‌ها',
      description: 'پورتفولیوی جامع برای مدیریت و رصد تمام دارایی‌های دیجیتال در یک مکان.',
      icon: BarChart3,
      benefits: [
        'نمایش واقعی‌time ارزش دارایی‌ها',
        'تحلیل عملکرد سرمایه‌گذاری',
        'گزارش‌های مالی دقیق',
        'هشدارهای قیمت و تغییرات'
      ]
    },
    {
      title: 'تأمین نقدینگی',
      description: 'امکان تأمین نقدینگی در استخرهای مختلف و دریافت سود و پاداش.',
      icon: DollarSign,
      benefits: [
        'بازدهی جذاب بر اساس نقدینگی',
        'پاداش‌های اضافی در قالب توکن‌ها',
        'انعطاف‌پذیری در برداشت',
        'ریسک مدیریت‌شده'
      ]
    },
    {
      title: 'Yield Farming',
      description: 'استراتژی‌های پیشرفته برای به حداکثر رساندن بازدهی سرمایه‌گذاری.',
      icon: Flame,
      benefits: [
        'بازدهی تا ۳۵٪ سالانه',
        'ضریب‌های پاداش متغیر',
        'پاداش‌های چندگانه',
        'مدیریت ریسک هوشمند'
      ]
    },
    {
      title: 'وام‌دهی و استقراض',
      description: 'سیستم وام‌دهی غیرمتمرکز با نرخ‌های رقابتی و ضمانت دارایی‌های دیجیتال.',
      icon: Target,
      benefits: [
        'نرخ‌های بهره رقابتی',
        'فرآیند سریع و خودکار',
        'ضمانت دارایی‌های دیجیتال',
        'انعطاف‌پذیری در شرایط وام'
      ]
    },
    {
      title: 'حاکمیت غیرمتمرکز',
      description: 'مشارکت در تصمیم‌گیری‌های پلتفرم از طریق سیستم رأی‌گیری غیرمتمرکز.',
      icon: Vote,
      benefits: [
        'تأثیر مستقیم بر آینده پلتفرم',
        'شفافیت کامل در تصمیم‌گیری',
        'پاداش برای مشارکت فعال',
        'جامعه‌محور بودن پلتفرم'
      ]
    },
    {
      title: 'تحلیل و نمودارها',
      description: 'ابزارهای تحلیلی پیشرفته برای تحلیل بازار و تصمیم‌گیری هوشمندانه.',
      icon: LineChart,
      benefits: [
        'نمودارهای تعاملی پیشرفته',
        'تحلیل تکنیکال و فاندامنتال',
        'هشدارهای هوشمند',
        'گزارش‌های تحلیلی شخصی‌سازی شده'
      ]
    },
    {
      title: 'امنیت بالا',
      description: 'استانداردهای امنیتی پیشرفته برای حفاظت از دارایی‌ها و اطلاعات کاربران.',
      icon: Shield,
      benefits: [
        'احراز هویت چندمرحله‌ای',
        'امضای دیجیتال تراکنش‌ها',
        'حریم خصوصی کامل',
        'بازرسی‌های امنیتی منظم'
      ]
    }
  ]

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
    <div className="container mx-auto p-4 max-w-7xl space-y-8">
      {/* Header */}
      <div className="text-center space-y-4">
        <div className="flex items-center justify-center gap-2">
          <div className="w-12 h-12 bg-gradient-to-br from-primary to-primary/60 rounded-xl flex items-center justify-center">
            <BookOpen className="h-6 w-6 text-white" />
          </div>
          <h1 className="text-4xl font-bold bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
            کاتالوگ جامع پلتفرم DeFi
          </h1>
        </div>
        <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
          راهنمای کامل مفاهیم، دارایی‌ها و ویژگی‌های پلتفرم DeFi حرفه‌ای
        </p>
      </div>

      {/* Main Content */}
      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
        <TabsList className="grid w-full grid-cols-4 h-12">
          <TabsTrigger value="overview" className="flex items-center gap-2">
            <BookOpen className="h-4 w-4" />
            مروری کلی
          </TabsTrigger>
          <TabsTrigger value="assets" className="flex items-center gap-2">
            <Gem className="h-4 w-4" />
            دارایی‌ها
          </TabsTrigger>
          <TabsTrigger value="concepts" className="flex items-center gap-2">
            <Activity className="h-4 w-4" />
            مفاهیم
          </TabsTrigger>
          <TabsTrigger value="features" className="flex items-center gap-2">
            <Star className="h-4 w-4" />
            ویژگی‌ها
          </TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <Card className="border-0 bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-950 dark:to-blue-900">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-blue-700 dark:text-blue-300">
                  <Database className="h-5 w-5" />
                  ۱۲ دارایی منحصر به فرد
                </CardTitle>
                <CardDescription>
                  دارایی‌های متنوع در دسته‌بندی‌های مختلف از املاک تا NFT
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-sm">ارزش کل بازار</span>
                    <span className="text-sm font-medium">$5.2B</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm">میانگین APY</span>
                    <span className="text-sm font-medium text-green-600">14.2%</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm">تعداد کاربران</span>
                    <span className="text-sm font-medium">8,549</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-0 bg-gradient-to-br from-green-50 to-green-100 dark:from-green-950 dark:to-green-900">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-green-700 dark:text-green-300">
                  <Network className="h-5 w-5" />
                  ۱۲ استخر نقدینگی
                </CardTitle>
                <CardDescription>
                  استخرهای نقدینگی با بازدهی بالا و نقدشوندگی عالی
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-sm">کل TVL</span>
                    <span className="text-sm font-medium">$85M</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm">حجم ۲۴h</span>
                    <span className="text-sm font-medium">$7.2M</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm">بالاترین APY</span>
                    <span className="text-sm font-medium text-green-600">32.8%</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-0 bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-950 dark:to-purple-900">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-purple-700 dark:text-purple-300">
                  <Vote className="h-5 w-5" />
                  حاکمیت غیرمتمرکز
                </CardTitle>
                <CardDescription>
                  مشارکت در تصمیم‌گیری‌های پلتفرم از طریق رأی‌گیری
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-sm">پیشنهادات فعال</span>
                    <span className="text-sm font-medium">3</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm">مجموع رأی‌ها</span>
                    <span className="text-sm font-medium">11,905</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm">نرخ مشارکت</span>
                    <span className="text-sm font-medium text-purple-600">78%</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>معرفی پلتفرم</CardTitle>
              <CardDescription>
                پلتفرم DeFi حرفه‌ای یک اکوسیستم کامل مالی غیرمتمرکز است که به کاربران امکان می‌دهد دارایی‌های متنوعی را معامله کنند، نقدینگی تأمین کنند و در حاکمیت پلتفرم مشارکت نمایند.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <h4 className="font-semibold mb-2">مزایای اصلی</h4>
                  <ul className="space-y-1 text-sm">
                    <li>• دسترسی جهانی ۲۴/۷</li>
                    <li>• هزینه‌های معاملاتی پایین</li>
                    <li>• شفافیت کامل</li>
                    <li>• کنترل کامل بر دارایی‌ها</li>
                    <li>• بازدهی جذاب سرمایه‌گذاری</li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-semibold mb-2">امنیت</h4>
                  <ul className="space-y-1 text-sm">
                    <li>• احراز هویت با امضای دیجیتال</li>
                    <li>• قراردادهای هوشمند امن</li>
                    <li>• بازرسی‌های امنیتی منظم</li>
                    <li>• حریم خصوصی کامل</li>
                    <li>• بیمه دارایی‌ها</li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="assets" className="space-y-6">
          <div className="grid gap-6">
            {assets.map((asset) => {
              const Icon = asset.icon
              return (
                <Card key={asset.symbol} className="hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className={`w-12 h-12 bg-${asset.color}-100 dark:bg-${asset.color}-900 rounded-xl flex items-center justify-center`}>
                          <Icon className={`h-6 w-6 text-${asset.color}-600 dark:text-${asset.color}-300`} />
                        </div>
                        <div>
                          <CardTitle className="text-lg">{asset.name}</CardTitle>
                          <CardDescription className="flex items-center gap-2">
                            <Badge variant="outline">{asset.symbol}</Badge>
                            <Badge variant="secondary">{asset.category}</Badge>
                          </CardDescription>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-2xl font-bold">{formatNumber(asset.price)}</div>
                        <div className={`flex items-center gap-1 ${asset.change24h >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                          {asset.change24h >= 0 ? <ArrowUpRight className="h-4 w-4" /> : <ArrowDownRight className="h-4 w-4" />}
                          <span className="font-semibold">{Math.abs(asset.change24h)}%</span>
                        </div>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground mb-4">{asset.description}</p>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <div>
                          <span className="text-xs text-muted-foreground">APY</span>
                          <div className="font-semibold text-green-600">{formatAPY(asset.apy)}</div>
                        </div>
                        <div>
                          <span className="text-xs text-muted-foreground">Category</span>
                          <div className="font-semibold">{asset.category}</div>
                        </div>
                      </div>
                      <Button size="sm">
                        <Rocket className="h-4 w-4 mr-2" />
                        سرمایه‌گذاری
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </TabsContent>

        <TabsContent value="concepts" className="space-y-6">
          <div className="grid gap-6">
            {concepts.map((concept) => {
              const Icon = concept.icon
              return (
                <Card key={concept.title} className="hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                        <Icon className="h-5 w-5 text-primary" />
                      </div>
                      {concept.title}
                    </CardTitle>
                    <CardDescription>{concept.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      {concept.features.map((feature, index) => (
                        <div key={index} className="flex items-center gap-2 p-2 bg-muted/50 rounded-lg">
                          <CheckCircle className="h-4 w-4 text-green-600" />
                          <span className="text-sm">{feature}</span>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </TabsContent>

        <TabsContent value="features" className="space-y-6">
          <div className="grid gap-6">
            {features.map((feature) => {
              const Icon = feature.icon
              return (
                <Card key={feature.title} className="hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                        <Icon className="h-5 w-5 text-primary" />
                      </div>
                      {feature.title}
                    </CardTitle>
                    <CardDescription>{feature.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      {feature.benefits.map((benefit, index) => (
                        <div key={index} className="flex items-center gap-2 p-2 bg-muted/50 rounded-lg">
                          <Star className="h-4 w-4 text-yellow-500" />
                          <span className="text-sm">{benefit}</span>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}