'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'

export default function LandingPage() {
  const router = useRouter()
  const [scrollY, setScrollY] = useState(0)
  const [isLoaded, setIsLoaded] = useState(false)

  useEffect(() => {
    setIsLoaded(true)
    const handleScroll = () => {
      setScrollY(window.scrollY)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <div className="min-h-screen bg-background overflow-x-hidden scroll-smooth">
      {/* Fixed Background Elements with Parallax */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div
          className="absolute w-96 h-96 bg-primary/5 rounded-full blur-3xl"
          style={{
            top: '10%',
            left: '10%',
            transform: `translateY(${scrollY * 0.5}px)`,
            transition: 'transform 0.1s ease-out',
          }}
        />
        <div
          className="absolute w-96 h-96 bg-accent/5 rounded-full blur-3xl"
          style={{
            bottom: '5%',
            right: '5%',
            transform: `translateY(${scrollY * -0.3}px)`,
            transition: 'transform 0.1s ease-out',
          }}
        />
      </div>

      <div className="relative z-10">
        {/* Header */}
        <header className="sticky top-0 z-50 bg-background/80 backdrop-blur-md border-b border-border/50">
          <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <span className="text-2xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                ScanPoint
              </span>
            </div>
            <Button
              onClick={() => router.push('/signin')}
              className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold"
            >
              Login
            </Button>
          </div>
        </header>

        {/* Hero Section */}
        <section className="min-h-screen flex items-center justify-center px-6 py-20">
          <div className="max-w-5xl mx-auto text-center space-y-8">
            <div
              className={`transition-all duration-1000 ${
                isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              }`}
            >
              <span className="inline-block px-4 py-2 bg-primary/10 text-primary rounded-full text-sm font-semibold mb-6">
                Next Generation POS System
              </span>
            </div>

            <h1
              className={`text-6xl md:text-7xl font-bold text-foreground leading-tight transition-all duration-1000 delay-200 ${
                isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              }`}
            >
              Retail Excellence <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">Made Simple</span>
            </h1>

            <p
              className={`text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed transition-all duration-1000 delay-300 ${
                isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              }`}
            >
              Manage products, scan barcodes, track profits, and grow your business with our all-in-one POS system. Built for modern retailers.
            </p>

            <div
              className={`flex flex-col sm:flex-row gap-4 justify-center pt-8 transition-all duration-1000 delay-500 ${
                isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              }`}
            >
              <Button
                size="lg"
                onClick={() => router.push('/signin')}
                className="bg-primary hover:bg-primary/90 text-primary-foreground text-lg py-6 px-8 font-semibold"
              >
                Start Free
              </Button>
              <Button size="lg" variant="outline" className="text-lg py-6 px-8 border-primary/30 font-semibold bg-transparent">
                Watch Demo
              </Button>
            </div>
          </div>
        </section>

        {/* Features Section with Parallax Cards */}
        <section className="py-24 px-6 relative">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-5xl font-bold text-center text-foreground mb-16">Powerful Features</h2>

            <div className="grid md:grid-cols-3 gap-8">
              {[
                {
                  title: 'Smart Product Management',
                  description: 'Add products with purchase and selling prices. Auto-generate barcodes. Track inventory in real-time.',
                  icon: '📦',
                  delay: 0,
                },
                {
                  title: 'Fast Barcode Scanning',
                  description: 'Lightning-fast checkout with barcode scanning. Show selling prices instantly. Perfect for high-volume sales.',
                  icon: '🔍',
                  delay: 100,
                },
                {
                  title: 'Profit Analytics',
                  description: 'Track profits, total products, sales volume, and more. Beautiful dashboards for business insights.',
                  icon: '📊',
                  delay: 200,
                },
              ].map((feature, idx) => (
                <div
                  key={idx}
                  className="group p-8 rounded-2xl border border-border bg-card hover:border-primary/50 hover:shadow-xl hover:scale-105 transition-all duration-500 cursor-pointer"
                  style={{
                    transform: `translateY(${Math.max(0, scrollY - 1800 - idx * 50) * 0.08}px) scale(1)`,
                  }}
                >
                  <div className="text-5xl mb-4 group-hover:scale-125 transition-transform duration-300 inline-block">{feature.icon}</div>
                  <h3 className="text-2xl font-bold text-foreground mb-3">{feature.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* How It Works Section */}
        <section className="py-24 px-6 bg-card/50">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-5xl font-bold text-center text-foreground mb-16">How It Works</h2>

            <div className="grid md:grid-cols-4 gap-6">
              {[
                { step: '1', title: 'Add Products', desc: 'Create products with prices' },
                { step: '2', title: 'Set Pricing', desc: 'Define purchase & selling price' },
                { step: '3', title: 'Scan & Sell', desc: 'Fast checkout with barcodes' },
                { step: '4', title: 'Track Profit', desc: 'View analytics & reports' },
              ].map((item, idx) => (
                <div key={idx} className="text-center space-y-4">
                  <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center text-primary text-2xl font-bold mx-auto hover:bg-primary/20 transition-colors">
                    {item.step}
                  </div>
                  <h4 className="text-lg font-semibold text-foreground">{item.title}</h4>
                  <p className="text-muted-foreground text-sm">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="min-h-96 flex items-center justify-center px-6 py-24">
          <div className="text-center space-y-8 max-w-2xl">
            <h2 className="text-5xl font-bold text-foreground">Ready to Grow Your Business?</h2>
            <p className="text-xl text-muted-foreground">
              Join retailers worldwide who've transformed their operations with ScanPoint.
            </p>
            <Button
              size="lg"
              onClick={() => router.push('/signin')}
              className="bg-primary hover:bg-primary/90 text-primary-foreground text-lg py-6 px-8 mx-auto block font-semibold"
            >
              Get Started Now
            </Button>
          </div>
        </section>

        {/* Footer */}
        <footer className="border-t border-border/50 bg-card/30 py-8">
          <div className="max-w-6xl mx-auto px-6 text-center text-muted-foreground">
            <p>© 2024 ScanPoint. All rights reserved.</p>
          </div>
        </footer>
      </div>
    </div>
  )
}
