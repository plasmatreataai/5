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
  CheckCircle,
  AlertCircle,
  Info,
  Play,
  Pause,
  Settings,
  User,
  Lock,
  Unlock,
  Send,
  ArrowDown,
  Plus,
  Minus,
  Calculator,
  TrendingDown,
  Filter,
  Search,
  Bell,
  Mail,
  Phone,
  HelpCircle,
  FileText,
  Download,
  Upload
} from 'lucide-react'

export default function UserGuide() {
  const [activeTab, setActiveTab] = useState('getting-started')

  const gettingStartedSteps = [
    {
      step: 1,
      title: 'نصب MetaMask',
      description: 'MetaMask یک کیف پول دیجیتال محبوب است که به شما امکان می‌دهد با اپلیکیشن‌های غیرمتمرکز تعامل داشته باشید.',
      icon: Wallet,
      actions: [
        'به سایت metamask.io بروید',
        'افزونه را برای مرورگر خود نصب کنید',
        'یک کیف پول جدید ایجاد کنید',
        'عبارت بازیابی را در مکانی امن ذخیره کنید'
      ],
      tips: [
        'هرگز عبارت بازیابی را با کسی به اشتراک نگذارید',
        'از یک رمز عبور قوی استفاده کنید',
        'کیف پول خود را روی چند دستگاه همگام‌سازی نکنید'
      ]
    },
    {
      step: 2,
      title: 'اتصال به پلتفرم',
      description: 'پس از نصب MetaMask، می‌توانید به پلتفرم DeFi ما متصل شوید.',
      icon: Network,
      actions: [
        'به پلتفرم DeFi ما مراجعه کنید',
        'روی دکمه "اتصال کیف پول" کلیک کنید',
        'MetaMask را باز کرده و حساب را انتخاب کنید',
        'پیام را برای احراز هویت امضا کنید'
      ],
      tips: [
        'همیشه URL را بررسی کنید',
        'از شبکه صحیح استفاده کنید',
        'موجودی کافی برای کارمزد تراکنش داشته باشید'
      ]
    },
    {
      step: 3,
      title: 'شارژ حساب',
      description: 'برای شروع فعالیت در پلتفرم، به ارز دیجیتال نیاز دارید.',
      icon: DollarSign,
      actions: [
        'از صرافی‌های معتبر ارز دیجیتال بخرید',
        'ارز را به آدرس کیف پول خود منتقل کنید',
        'موجودی را در MetaMask بررسی کنید',
        'برای کارمزدها مقداری ETH نگه دارید'
      ],
      tips: [
        'از صرافی‌های معتبر استفاده کنید',
        'مبلغ‌های کم را اول امتحان کنید',
        'کارمزد شبکه را در نظر بگیرید'
      ]
    },
    {
      step: 4,
      title: 'اولین سرمایه‌گذاری',
      description: 'حالا آماده‌اید که اولین سرمایه‌گذاری خود را در پلتفرم انجام دهید.',
      icon: Rocket,
      actions: [
        'دارایی مورد نظر را انتخاب کنید',
        'مبلغ سرمایه‌گذاری را وارد کنید',
        'جزئیات تراکنش را بررسی کنید',
        'تراکنش را تأیید کنید'
      ],
      tips: [
        'با مبالغ کم شروع کنید',
        'بازدهی و ریسک را بررسی کنید',
        'دارایی‌ها را متنوع کنید'
      ]
    }
  ]

  const features = [
    {
      title: 'سرمایه‌گذاری در دارایی‌ها',
      description: 'سرمایه‌گذاری در ۱۲ دارایی متنوع در دسته‌بندی‌های مختلف.',
      icon: TrendingUp,
      howTo: [
        'به صفحه اصلی یا بخش دارایی‌ها بروید',
        'دارایی مورد نظر را انتخاب کنید',
        'روی دکمه "سرمایه‌گذاری" کلیک کنید',
        'مبلغ را وارد و تراکنش را تأیید کنید'
      ],
      benefits: [
        'بازدهی تا ۲۵٪ سالانه',
        'تنوع در دسته‌بندی‌های مختلف',
        'نقدشوندگی بالا',
        'شفافیت کامل'
      ]
    },
    {
      title: 'تأمین نقدینگی',
      description: 'دارایی‌های خود را در استخرهای نقدینگی تأمین کنید و سود دریافت کنید.',
      icon: Database,
      howTo: [
        'به بخش استخرها بروید',
        'استخر مورد نظر را انتخاب کنید',
        'مبلغ تأمین نقدینگی را وارد کنید',
        'تراکنش را تأیید کنید'
      ],
      benefits: [
        'بازدهی تا ۳۵٪ سالانه',
        'پاداش‌های اضافی',
        'کمک به نقدشوندگی بازار',
        'ریسک مدیریت‌شده'
      ]
    },
    {
      title: 'Yield Farming',
      description: 'استراتژی‌های پیشرفته برای به حداکثر رساندن بازدهی.',
      icon: Flame,
      howTo: [
        'به بخش Yield Farming بروید',
        'استراتژی مورد نظر را انتخاب کنید',
        'دارایی‌ها را واریز کنید',
        'پاداش‌ها را جمع‌آوری کنید'
      ],
      benefits: [
        'بازدهی بسیار بالا',
        'پاداش‌های چندگانه',
        'انعطاف‌پذیری در استراتژی',
        'مشارکت در رشد پلتفرم'
      ]
    },
    {
      title: 'وام‌دهی و استقراض',
      description: 'وام دهید یا با ضمانت دارایی‌ها وام بگیرید.',
      icon: Target,
      howTo: [
        'به بخش وام‌ها بروید',
        'وام‌دهی یا استقراض را انتخاب کنید',
        'شرایط را وارد کنید',
        'تراکنش را تأیید کنید'
      ],
      benefits: [
        'نرخ‌های رقابتی',
        'فرآیند سریع',
        'بدون نیاز به بررسی اعتبار',
        'انعطاف‌پذیری در شرایط'
      ]
    },
    {
      title: 'حاکمیت غیرمتمرکز',
      description: 'در تصمیم‌گیری‌های پلتفرم مشارکت کنید.',
      icon: Vote,
      howTo: [
        'به بخش حاکمیت بروید',
        'پیشنهادات فعال را بررسی کنید',
        'رأی خود را ثبت کنید',
        'نتایج را دنبال کنید'
      ],
      benefits: [
        'تأثیر مستقیم بر آینده پلتفرم',
        'شفافیت کامل',
        'پاداش برای مشارکت',
        'جامعه‌محور بودن'
      ]
    },
    {
      title: 'تحلیل و نمودارها',
      description: 'ابزارهای تحلیلی پیشرفته برای تصمیم‌گیری هوشمندانه.',
      icon: LineChart,
      howTo: [
        'به بخش تحلیل بروید',
        'نمودارهای مختلف را بررسی کنید',
        'از فیلترها استفاده کنید',
        'گزارش‌ها را دانلود کنید'
      ],
      benefits: [
        'تحلیل تکنیکال و فاندامنتال',
        'هشدارهای هوشمند',
        'گزارش‌های شخصی‌سازی شده',
        'داده‌های واقعی‌time'
      ]
    }
  ]

  const securityTips = [
    {
      title: 'امنیت کیف پول',
      icon: Lock,
      tips: [
        'عبارت بازیابی را به صورت آفلاین و در مکانی امن ذخیره کنید',
        'هرگز عبارت بازیابی را در اینترنت وارد نکنید',
        'از رمز عبور قوی برای MetaMask استفاده کنید',
        'کیف پول را روی دستگاه‌های عمومی نصب نکنید'
      ]
    },
    {
      title: 'امنیت تراکنش‌ها',
      icon: Shield,
      tips: [
        'همیشه آدرس گیرنده را دو بار بررسی کنید',
        'مبلغ تراکنش را با دقت تأیید کنید',
        'از شبکه صحیح استفاده کنید',
        'کارمزد تراکنش را بررسی کنید'
      ]
    },
    {
      title: 'تشخیص کلاهبرداری',
      icon: AlertCircle,
      tips: [
        'هرگز به پیام‌های خصوصی مبنی بر سرمایه‌گذاری اعتماد نکنید',
        'پیشنهادات غیرمنطقی با بازدهی بسیار بالا را رد کنید',
        'از لینک‌های مشکوک کلیک نکنید',
        'همیشه URL را بررسی کنید'
      ]
    },
    {
      title: 'مدیریت ریسک',
      icon: TrendingDown,
      tips: [
        'همه سرمایه را در یک دارایی سرمایه‌گذاری نکنید',
        'فقط مبلغی را سرمایه‌گذاری کنید که توانایی از دست دادن آن را دارید',
        'بازار را به طور منظم بررسی کنید',
        'از حد ضرر استفاده کنید'
      ]
    }
  ]

  const troubleshooting = [
    {
      problem: 'کیف پول متصل نمی‌شود',
      icon: AlertCircle,
      solutions: [
        'MetaMask را نصب و فعال کنید',
        'مرورگر را ری‌استارت کنید',
        'از شبکه صحیح استفاده کنید',
        'کش مرورگر را پاک کنید'
      ]
    },
    {
      problem: 'تراکنش تأیید نمی‌شود',
      icon: Clock,
      solutions: [
        'موجودی کافی برای کارمزد داشته باشید',
        'کارمزد را افزایش دهید',
        'شبکه را بررسی کنید',
        'تراکنش را لغو و دوباره ارسال کنید'
      ]
    },
    {
      problem: 'موجودی نمایش داده نمی‌شود',
      icon: Database,
      solutions: [
        'به شبکه صحیح متصل شوید',
        'توکن را به MetaMask اضافه کنید',
        'صفحه را رفرش کنید',
        'با پشتیبانی تماس بگیرید'
      ]
    },
    {
      problem: 'نرخ بازدهی پایین است',
      icon: TrendingDown,
      solutions: [
        'استخرهای دیگر را بررسی کنید',
        'استراتژی Yield Farming را امتحان کنید',
        'دارایی‌ها را متنوع کنید',
        'بازار را تحلیل کنید'
      ]
    }
  ]

  return (
    <div className="container mx-auto p-4 max-w-7xl space-y-8">
      {/* Header */}
      <div className="text-center space-y-4">
        <div className="flex items-center justify-center gap-2">
          <div className="w-12 h-12 bg-gradient-to-br from-primary to-primary/60 rounded-xl flex items-center justify-center">
            <BookOpen className="h-6 w-6 text-white" />
          </div>
          <h1 className="text-4xl font-bold bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
            راهنمای کاربری پلتفرم DeFi
          </h1>
        </div>
        <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
          راهنمای کامل برای استفاده از تمام ویژگی‌های پلتفرم DeFi حرفه‌ای
        </p>
      </div>

      {/* Main Content */}
      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
        <TabsList className="grid w-full grid-cols-5 h-12">
          <TabsTrigger value="getting-started" className="flex items-center gap-2">
            <Play className="h-4 w-4" />
            شروع کار
          </TabsTrigger>
          <TabsTrigger value="features" className="flex items-center gap-2">
            <Star className="h-4 w-4" />
            ویژگی‌ها
          </TabsTrigger>
          <TabsTrigger value="security" className="flex items-center gap-2">
            <Shield className="h-4 w-4" />
            امنیت
          </TabsTrigger>
          <TabsTrigger value="troubleshooting" className="flex items-center gap-2">
            <Settings className="h-4 w-4" />
            عیب‌یابی
          </TabsTrigger>
          <TabsTrigger value="faq" className="flex items-center gap-2">
            <HelpCircle className="h-4 w-4" />
            سوالات
          </TabsTrigger>
        </TabsList>

        <TabsContent value="getting-started" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>خوش آمدید به پلتفرم DeFi حرفه‌ای</CardTitle>
              <CardDescription>
                این راهنما به شما کمک می‌کند تا به سرعت با پلتفرم آشنا شده و شروع به استفاده از آن کنید.
              </CardDescription>
            </CardHeader>
          </Card>

          <div className="space-y-6">
            {gettingStartedSteps.map((step) => {
              const Icon = step.icon
              return (
                <Card key={step.step} className="hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                        <div className="w-6 h-6 bg-primary rounded-full flex items-center justify-center text-white text-sm font-bold">
                          {step.step}
                        </div>
                      </div>
                      {step.title}
                    </CardTitle>
                    <CardDescription>{step.description}</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <h4 className="font-semibold mb-2 flex items-center gap-2">
                        <Play className="h-4 w-4" />
                        اقدامات لازم:
                      </h4>
                      <ol className="space-y-1 text-sm">
                        {step.actions.map((action, index) => (
                          <li key={index} className="flex items-start gap-2">
                            <span className="text-primary font-bold">{index + 1}.</span>
                            <span>{action}</span>
                          </li>
                        ))}
                      </ol>
                    </div>
                    <div>
                      <h4 className="font-semibold mb-2 flex items-center gap-2">
                        <Info className="h-4 w-4" />
                        نکات مهم:
                      </h4>
                      <ul className="space-y-1 text-sm">
                        {step.tips.map((tip, index) => (
                          <li key={index} className="flex items-start gap-2">
                            <CheckCircle className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                            <span>{tip}</span>
                          </li>
                        ))}
                      </ul>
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
                  <CardContent className="space-y-4">
                    <div>
                      <h4 className="font-semibold mb-2 flex items-center gap-2">
                        <Play className="h-4 w-4" />
                        نحوه استفاده:
                      </h4>
                      <ol className="space-y-1 text-sm">
                        {feature.howTo.map((step, index) => (
                          <li key={index} className="flex items-start gap-2">
                            <span className="text-primary font-bold">{index + 1}.</span>
                            <span>{step}</span>
                          </li>
                        ))}
                      </ol>
                    </div>
                    <div>
                      <h4 className="font-semibold mb-2 flex items-center gap-2">
                        <Star className="h-4 w-4" />
                        مزایا:
                      </h4>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                        {feature.benefits.map((benefit, index) => (
                          <div key={index} className="flex items-center gap-2 p-2 bg-muted/50 rounded-lg">
                            <CheckCircle className="h-4 w-4 text-green-600" />
                            <span className="text-sm">{benefit}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </TabsContent>

        <TabsContent value="security" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>امنیت در پلتفرم DeFi</CardTitle>
              <CardDescription>
                امنیت دارایی‌ها و اطلاعات شما اولویت ماست. این نکات را برای حفظ امنیت حساب خود رعایت کنید.
              </CardDescription>
            </CardHeader>
          </Card>

          <div className="grid gap-6">
            {securityTips.map((tip) => {
              const Icon = tip.icon
              return (
                <Card key={tip.title} className="hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-red-100 dark:bg-red-900 rounded-lg flex items-center justify-center">
                        <Icon className="h-5 w-5 text-red-600 dark:text-red-300" />
                      </div>
                      {tip.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2">
                      {tip.tips.map((securityTip, index) => (
                        <div key={index} className="flex items-start gap-2 p-3 bg-red-50 dark:bg-red-950 rounded-lg">
                          <AlertCircle className="h-4 w-4 text-red-600 mt-0.5 flex-shrink-0" />
                          <span className="text-sm">{securityTip}</span>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </TabsContent>

        <TabsContent value="troubleshooting" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>عیب‌یابی مشکلات رایج</CardTitle>
              <CardDescription>
                راه حل‌های مشکلات رایجی که ممکن است در استفاده از پلتفرم با آن‌ها مواجه شوید.
              </CardDescription>
            </CardHeader>
          </Card>

          <div className="grid gap-6">
            {troubleshooting.map((issue) => {
              const Icon = issue.icon
              return (
                <Card key={issue.problem} className="hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-yellow-100 dark:bg-yellow-900 rounded-lg flex items-center justify-center">
                        <Icon className="h-5 w-5 text-yellow-600 dark:text-yellow-300" />
                      </div>
                      {issue.problem}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2">
                      {issue.solutions.map((solution, index) => (
                        <div key={index} className="flex items-start gap-2 p-3 bg-yellow-50 dark:bg-yellow-950 rounded-lg">
                          <Settings className="h-4 w-4 text-yellow-600 mt-0.5 flex-shrink-0" />
                          <span className="text-sm">{solution}</span>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </TabsContent>

        <TabsContent value="faq" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>سوالات متداول</CardTitle>
              <CardDescription>
                پاسخ به سوالات رایج کاربران درباره پلتفرم DeFi.
              </CardDescription>
            </CardHeader>
          </Card>

          <div className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">DeFi چیست؟</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  DeFi مخفف Decentralized Finance (مالی غیرمتمرکز) است. این سیستم مالی بدون واسطه‌های سنتی مانند بانک‌ها عمل می‌کند و بر اساس بلاکچین و قراردادهای هوشمند ساخته شده است.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg">چگونه در پلتفرم سرمایه‌گذاری کنم؟</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  برای سرمایه‌گذاری در پلتفرم، ابتدا کیف پول MetaMask را نصب و متصل کنید، سپس حساب خود را شارژ کرده و دارایی مورد نظر را برای سرمایه‌گذاری انتخاب کنید.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg">حداقل مبلغ برای سرمایه‌گذاری چقدر است؟</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  حداقل مبلغ برای سرمایه‌گذاری بسته به دارایی انتخابی متفاوت است، اما به طور کلی می‌توانید با مبالغ بسیار کم (حدود ۱۰ دلار) شروع کنید.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg">آیا سرمایه‌گذاری در DeFi امن است؟</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  DeFi مانند هر سرمایه‌گذاری دیگری ریسک‌های خود را دارد. با رعایت نکات امنیتی، متنوع‌سازی سرمایه‌گذاری و تحلیل دقیق می‌توانید ریسک را کاهش دهید.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg">چگونه سود خود را برداشت کنم؟</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  برای برداشت سود، به پورتفولیوی خود بروید، دارایی مورد نظر را انتخاب کرده و گزینه برداشت را بزنید. سود به کیف پول شما منتقل می‌شود.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg">کارمزد تراکنش‌ها چقدر است؟</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  کارمزد تراکنش‌ها شامل کارمزد شبکه (gas fee) و کارمزد پلتفرم (معمولاً ۰.۳٪) است. کارمزد شبکه بسته به شلوغی شبکه متغیر است.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg">آیا پلتفرم بیمه دارد؟</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  بله، پلتفرم ما با شرکت‌های بیمه معتبر همکاری می‌کند تا دارایی‌های کاربران در برابر حملات و باگ‌های قرارداد هوشمند بیمه شوند.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg">چگونه در حاکمیت پلتفرم مشارکت کنم؟</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  با داشتن توکن‌های حاکمیتی پلتفرم، می‌توانید در پیشنهادات رأی دهید و در تصمیم‌گیری‌های مهم پلتفرم مشارکت کنید.
                </p>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}