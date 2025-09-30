'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Home, TrendingUp, DollarSign, Users, Vote, Flame, Gem, Activity, FileText, HelpCircle } from 'lucide-react'
import WalletConnect from '@/components/wallet-connect'

export default function Navigation() {
  const pathname = usePathname()

  const navItems = [
    { href: '/', label: 'داشبورد', icon: Home },
    { href: '/investments', label: 'سرمایه‌گذاری‌ها', icon: TrendingUp },
    { href: '/loans', label: 'وام‌ها', icon: DollarSign },
    { href: '/governance', label: 'حاکمیت', icon: Vote },
    { href: '/yield', label: 'Yield Farming', icon: Flame },
    { href: '/analytics', label: 'تحلیل', icon: Activity },
    { href: '/catalog', label: 'کاتالوگ', icon: FileText },
    { href: '/guide', label: 'راهنما', icon: HelpCircle },
  ]

  return (
    <nav className="bg-background border-b backdrop-blur-sm bg-opacity-95">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center space-x-reverse space-x-8">
            <Link href="/" className="flex items-center space-x-reverse space-x-2">
              <div className="w-8 h-8 bg-gradient-to-br from-primary to-primary/60 rounded-lg flex items-center justify-center">
                <span className="text-primary-foreground font-bold">D</span>
              </div>
              <span className="font-bold text-xl">پلتفرم DeFi</span>
            </Link>
            
            <div className="hidden md:flex space-x-reverse space-x-4">
              {navItems.map((item) => {
                const Icon = item.icon
                const isActive = pathname === item.href
                return (
                  <Link key={item.href} href={item.href}>
                    <Button
                      variant={isActive ? "default" : "ghost"}
                      className={`flex items-center space-x-reverse space-x-2 transition-all duration-200 ${
                        isActive ? 'bg-primary text-primary-foreground' : 'hover:bg-muted'
                      }`}
                    >
                      <Icon className="h-4 w-4" />
                      <span>{item.label}</span>
                    </Button>
                  </Link>
                )
              })}
            </div>
          </div>

          <div className="flex items-center space-x-reverse space-x-4">
            <WalletConnect />
          </div>
        </div>
      </div>
    </nav>
  )
}