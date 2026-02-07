'use client'

import { BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'

const SALES_DATA = [
  { date: 'Jan 1', sales: 4200, revenue: 2400 },
  { date: 'Jan 2', sales: 3000, revenue: 1398 },
  { date: 'Jan 3', sales: 2200, revenue: 9800 },
  { date: 'Jan 4', sales: 2780, revenue: 3908 },
  { date: 'Jan 5', sales: 1890, revenue: 4800 },
  { date: 'Jan 6', sales: 2390, revenue: 3800 },
  { date: 'Jan 7', sales: 3490, revenue: 4300 },
]

const CATEGORY_DATA = [
  { name: 'Electronics', value: 35 },
  { name: 'Cables', value: 25 },
  { name: 'Accessories', value: 20 },
  { name: 'Software', value: 20 },
]

const PRODUCT_PERFORMANCE = [
  { name: 'Wireless Mouse', sales: 145, revenue: 4345.55 },
  { name: 'USB-C Cable', sales: 312, revenue: 4678.88 },
  { name: 'Keyboard', sales: 87, revenue: 6959.13 },
  { name: 'Monitor Stand', sales: 156, revenue: 5458.44 },
  { name: 'USB Hub', sales: 203, revenue: 5074.97 },
  { name: 'Webcam', sales: 98, revenue: 5879.02 },
]

const COLORS = ['#0066FF', '#00B4D8', '#FF6B35', '#F7B801']

export default function Reports() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground mb-2">Reports & Analytics</h1>
        <p className="text-muted-foreground">View sales performance and business insights</p>
      </div>

      {/* KPI Cards */}
      <div className="grid md:grid-cols-4 gap-4">
        <Card className="p-6 border border-border">
          <p className="text-sm text-muted-foreground mb-2">Total Revenue</p>
          <p className="text-3xl font-bold text-primary">$28,392.00</p>
          <p className="text-xs text-primary mt-2">+12.5% from last period</p>
        </Card>
        <Card className="p-6 border border-border">
          <p className="text-sm text-muted-foreground mb-2">Total Sales</p>
          <p className="text-3xl font-bold text-foreground">1,234</p>
          <p className="text-xs text-muted-foreground mt-2">Orders completed</p>
        </Card>
        <Card className="p-6 border border-border">
          <p className="text-sm text-muted-foreground mb-2">Avg Order Value</p>
          <p className="text-3xl font-bold text-foreground">$23.01</p>
          <p className="text-xs text-muted-foreground mt-2">Per transaction</p>
        </Card>
        <Card className="p-6 border border-border">
          <p className="text-sm text-muted-foreground mb-2">Conversion Rate</p>
          <p className="text-3xl font-bold text-foreground">68.2%</p>
          <p className="text-xs text-muted-foreground mt-2">Customer conversion</p>
        </Card>
      </div>

      {/* Charts Row 1 */}
      <div className="grid lg:grid-cols-2 gap-6">
        {/* Sales & Revenue Trend */}
        <Card className="p-6 border border-border">
          <h2 className="font-bold text-foreground mb-4">Sales & Revenue Trend</h2>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={SALES_DATA}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
              <XAxis dataKey="date" stroke="var(--muted-foreground)" />
              <YAxis stroke="var(--muted-foreground)" />
              <Tooltip
                contentStyle={{
                  backgroundColor: 'var(--card)',
                  border: '1px solid var(--border)',
                  borderRadius: '8px',
                  color: 'var(--foreground)',
                }}
              />
              <Legend />
              <Line
                type="monotone"
                dataKey="sales"
                stroke="var(--primary)"
                strokeWidth={2}
                dot={{ fill: 'var(--primary)' }}
              />
              <Line
                type="monotone"
                dataKey="revenue"
                stroke="var(--primary)"
                strokeWidth={2}
                strokeOpacity={0.6}
                dot={{ fill: 'var(--primary)' }}
              />
            </LineChart>
          </ResponsiveContainer>
        </Card>

        {/* Sales by Category */}
        <Card className="p-6 border border-border">
          <h2 className="font-bold text-foreground mb-4">Sales by Category</h2>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={CATEGORY_DATA}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
              >
                {CATEGORY_DATA.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{
                  backgroundColor: 'var(--card)',
                  border: '1px solid var(--border)',
                  borderRadius: '8px',
                  color: 'var(--foreground)',
                }}
              />
            </PieChart>
          </ResponsiveContainer>
        </Card>
      </div>

      {/* Charts Row 2 */}
      <Card className="p-6 border border-border">
        <h2 className="font-bold text-foreground mb-4">Top Products Performance</h2>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={PRODUCT_PERFORMANCE}>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
            <XAxis dataKey="name" stroke="var(--muted-foreground)" angle={-45} textAnchor="end" height={100} />
            <YAxis stroke="var(--muted-foreground)" />
            <Tooltip
              contentStyle={{
                backgroundColor: 'var(--card)',
                border: '1px solid var(--border)',
                borderRadius: '8px',
                color: 'var(--foreground)',
              }}
            />
            <Legend />
            <Bar dataKey="sales" fill="var(--primary)" />
            <Bar dataKey="revenue" fill="var(--primary)" opacity={0.6} />
          </BarChart>
        </ResponsiveContainer>
      </Card>

      {/* Sales Summary Table */}
      <Card className="p-6 border border-border">
        <h2 className="font-bold text-foreground mb-4">Recent Transactions</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left font-semibold text-foreground py-3">Date</th>
                <th className="text-left font-semibold text-foreground py-3">Order ID</th>
                <th className="text-right font-semibold text-foreground py-3">Amount</th>
                <th className="text-left font-semibold text-foreground py-3">Items</th>
                <th className="text-left font-semibold text-foreground py-3">Status</th>
              </tr>
            </thead>
            <tbody>
              {[
                { date: '2024-01-07', orderId: '#ORD-2847', amount: '$256.50', items: 12, status: 'Completed' },
                { date: '2024-01-07', orderId: '#ORD-2846', amount: '$189.99', items: 8, status: 'Completed' },
                { date: '2024-01-07', orderId: '#ORD-2845', amount: '$342.00', items: 15, status: 'Completed' },
                { date: '2024-01-06', orderId: '#ORD-2844', amount: '$125.75', items: 5, status: 'Completed' },
                { date: '2024-01-06', orderId: '#ORD-2843', amount: '$478.25', items: 20, status: 'Completed' },
              ].map((transaction, idx) => (
                <tr key={idx} className="border-b border-border hover:bg-secondary">
                  <td className="text-foreground py-3">{transaction.date}</td>
                  <td className="text-foreground py-3 font-semibold">{transaction.orderId}</td>
                  <td className="text-right text-primary font-semibold py-3">{transaction.amount}</td>
                  <td className="text-foreground py-3">{transaction.items} items</td>
                  <td className="py-3">
                    <span className="px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary">
                      {transaction.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      {/* Export Options */}
      <div className="flex flex-wrap gap-3">
        <Button className="bg-primary hover:bg-primary/90 text-primary-foreground">
          Export as PDF
        </Button>
        <Button variant="outline" className="border-border bg-transparent">
          Export as CSV
        </Button>
        <Button variant="outline" className="border-border bg-transparent">
          Print Report
        </Button>
      </div>
    </div>
  )
}
