'use client'

import { useEffect, useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { getAnalytics, getSales, Sale } from '@/lib/store'

export default function DashboardModule() {
  const [analytics, setAnalytics] = useState<any>(null)
  const [allSales, setAllSales] = useState<Sale[]>([])
  const [selectedReceipt, setSelectedReceipt] = useState<Sale | null>(null)
  const recentSales = allSales.slice(0, 5); // Declare recentSales variable

  useEffect(() => {
    const data = getAnalytics()
    setAnalytics(data)

    const sales = getSales()
    setAllSales(sales.reverse())
  }, [])

  if (!analytics) {
    return <div className="p-8">Loading...</div>
  }

  const stats = [
    {
      label: 'Total Profit',
      value: `$${analytics.totalProfit.toFixed(2)}`,
      icon: '💰',
      color: 'bg-primary/10 text-primary',
    },
    {
      label: 'Total Revenue',
      value: `$${analytics.totalRevenue.toFixed(2)}`,
      icon: '📈',
      color: 'bg-accent/10 text-accent',
    },
    {
      label: 'Total Products',
      value: analytics.totalProducts,
      icon: '📦',
      color: 'bg-blue-500/10 text-blue-600',
    },
    {
      label: 'Total Sales',
      value: analytics.totalSalesCount,
      icon: '🛒',
      color: 'bg-green-500/10 text-green-600',
    },
  ]

  const formatDate = (timestamp: number) => {
    const date = new Date(timestamp)
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    })
  }

  return (
    <div className="flex-1 overflow-auto">
      {/* Header */}
      <div className="sticky top-0 bg-background/80 backdrop-blur-sm border-b border-border z-10">
        <div className="p-8">
          <h1 className="text-3xl font-bold text-foreground">Dashboard</h1>
          <p className="text-muted-foreground mt-2">View your business analytics and performance</p>
        </div>
      </div>

      <div className="p-8 space-y-8">
        {/* Stats Grid */}
        <div className="grid md:grid-cols-4 gap-6">
          {stats.map((stat, idx) => (
            <Card
              key={idx}
              className="p-6 border-border hover:shadow-lg hover:border-primary/30 transition-all duration-300"
            >
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-muted-foreground text-sm mb-2">{stat.label}</p>
                  <p className="text-3xl font-bold text-foreground">{stat.value}</p>
                </div>
                <div className={`p-3 rounded-lg ${stat.color} text-2xl`}>{stat.icon}</div>
              </div>
            </Card>
          ))}
        </div>

        {/* Key Metrics */}
        <Card className="p-6 border-border">
          <h2 className="text-xl font-bold text-foreground mb-6">Key Metrics</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="space-y-4">
              <div>
                <p className="text-muted-foreground text-sm mb-1">Profit Margin</p>
                <p className="text-2xl font-bold text-primary">{analytics.profitMargin.toFixed(2)}%</p>
              </div>
              <div>
                <p className="text-muted-foreground text-sm mb-1">Average Profit per Transaction</p>
                <p className="text-2xl font-bold text-accent">${analytics.averageProfit.toFixed(2)}</p>
              </div>
            </div>
            <div className="space-y-4">
              <div>
                <p className="text-muted-foreground text-sm mb-1">Total Transactions</p>
                <p className="text-2xl font-bold text-blue-600">{analytics.totalTransactions}</p>
              </div>
              <div>
                <p className="text-muted-foreground text-sm mb-1">Total Stock Available</p>
                <p className="text-2xl font-bold text-green-600">{analytics.totalStock} units</p>
              </div>
            </div>
          </div>
        </Card>

        {/* All Sales with Receipt Option */}
        {allSales.length > 0 && (
          <Card className="p-6 border-border">
            <h2 className="text-xl font-bold text-foreground mb-6">All Sales Transactions</h2>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-border">
                    <th className="text-left py-3 px-4 font-semibold text-foreground">Transaction ID</th>
                    <th className="text-left py-3 px-4 font-semibold text-foreground">Date & Time</th>
                    <th className="text-center py-3 px-4 font-semibold text-foreground">Items</th>
                    <th className="text-right py-3 px-4 font-semibold text-foreground">Total Amount</th>
                    <th className="text-right py-3 px-4 font-semibold text-foreground">Profit</th>
                    <th className="text-center py-3 px-4 font-semibold text-foreground">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {allSales.map((sale) => {
                    const totalProfit = sale.totalProfit || 0
                    const totalAmount = sale.totalAmount || 0
                    const totalItems = sale.totalItems || 0
                    return (
                      <tr key={sale.id} className="border-b border-border/50 hover:bg-muted/50 transition-colors">
                        <td className="py-3 px-4 text-foreground font-mono text-xs">{sale.id}</td>
                        <td className="py-3 px-4 text-muted-foreground">{formatDate(sale.timestamp)}</td>
                        <td className="text-center py-3 px-4 text-foreground font-semibold">{totalItems}</td>
                        <td className="text-right py-3 px-4 text-foreground font-semibold">${totalAmount.toFixed(2)}</td>
                        <td className="text-right py-3 px-4 text-green-600 font-semibold">${totalProfit.toFixed(2)}</td>
                        <td className="text-center py-3 px-4">
                          <Button
                            onClick={() => setSelectedReceipt(sale)}
                            size="sm"
                            className="bg-primary hover:bg-primary/90 text-primary-foreground text-xs font-semibold"
                          >
                            View Receipt
                          </Button>
                        </td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </div>
          </Card>
        )}

        {allSales.length === 0 && (
          <Card className="p-12 border-border text-center">
            <p className="text-muted-foreground text-lg">No sales yet. Start by adding products and making your first sale!</p>
          </Card>
        )}
      </div>

      {/* Receipt Modal */}
      {selectedReceipt && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <Card className="max-w-2xl w-full max-h-96 overflow-auto border-border p-8 relative">
            <button
              onClick={() => setSelectedReceipt(null)}
              className="absolute top-4 right-4 text-muted-foreground hover:text-foreground"
            >
              ✕
            </button>

            <h2 className="text-2xl font-bold text-foreground mb-6">Receipt</h2>

            {/* Receipt Header */}
            <div className="mb-6 pb-6 border-b border-border">
              <p className="text-sm text-muted-foreground mb-1">Transaction ID: {selectedReceipt.id}</p>
              <p className="text-sm text-muted-foreground">Date: {formatDate(selectedReceipt.timestamp)}</p>
            </div>

            {/* Items Table */}
            <div className="mb-6">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-border">
                    <th className="text-left py-2 px-2 font-semibold text-foreground">Product</th>
                    <th className="text-center py-2 px-2 font-semibold text-foreground">Qty</th>
                    <th className="text-right py-2 px-2 font-semibold text-foreground">Price</th>
                    <th className="text-right py-2 px-2 font-semibold text-foreground">Total</th>
                  </tr>
                </thead>
                <tbody>
                  {selectedReceipt.items.map((item, idx) => (
                    <tr key={idx} className="border-b border-border/50">
                      <td className="py-2 px-2 text-foreground">{item.productName}</td>
                      <td className="text-center py-2 px-2 text-muted-foreground">{item.quantity}</td>
                      <td className="text-right py-2 px-2 text-muted-foreground">${item.sellingPrice.toFixed(2)}</td>
                      <td className="text-right py-2 px-2 text-foreground font-semibold">${item.totalAmount.toFixed(2)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Summary */}
            <div className="space-y-3 py-6 border-y border-border">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Total Items:</span>
                <span className="font-semibold text-foreground">{selectedReceipt.totalItems || 0}</span>
              </div>
              <div className="flex justify-between text-lg">
                <span className="font-bold text-foreground">Total Amount:</span>
                <span className="font-bold text-primary">${(selectedReceipt.totalAmount || 0).toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Total Profit:</span>
                <span className="font-semibold text-green-600">${(selectedReceipt.totalProfit || 0).toFixed(2)}</span>
              </div>
            </div>

            {/* Actions */}
            <div className="flex gap-3 mt-6">
              <Button
                onClick={() => window.print()}
                className="flex-1 bg-primary hover:bg-primary/90 text-primary-foreground font-semibold"
              >
                Print Receipt
              </Button>
              <Button
                onClick={() => setSelectedReceipt(null)}
                variant="outline"
                className="flex-1 border-border"
              >
                Close
              </Button>
            </div>
          </Card>
        </div>
      )}
    </div>
  )
}
