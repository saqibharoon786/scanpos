'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card } from '@/components/ui/card'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'

interface Product {
  id: string
  barcode: string
  name: string
  category: string
  price: number
  stock: number
  reorderLevel: number
}

const DUMMY_INVENTORY: Product[] = [
  {
    id: '1',
    barcode: '123456789',
    name: 'Wireless Mouse',
    category: 'Electronics',
    price: 29.99,
    stock: 45,
    reorderLevel: 10,
  },
  {
    id: '2',
    barcode: '987654321',
    name: 'USB-C Cable',
    category: 'Cables',
    price: 14.99,
    stock: 120,
    reorderLevel: 30,
  },
  {
    id: '3',
    barcode: '555123456',
    name: 'Keyboard',
    category: 'Electronics',
    price: 79.99,
    stock: 8,
    reorderLevel: 15,
  },
  {
    id: '4',
    barcode: '444789012',
    name: 'Monitor Stand',
    category: 'Accessories',
    price: 34.99,
    stock: 25,
    reorderLevel: 10,
  },
  {
    id: '5',
    barcode: '333456789',
    name: 'USB Hub',
    category: 'Electronics',
    price: 24.99,
    stock: 60,
    reorderLevel: 20,
  },
  {
    id: '6',
    barcode: '222111000',
    name: 'Webcam',
    category: 'Electronics',
    price: 59.99,
    stock: 18,
    reorderLevel: 8,
  },
]

export default function Inventory() {
  const [inventory, setInventory] = useState<Product[]>(DUMMY_INVENTORY)
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [showLowStock, setShowLowStock] = useState(false)

  const categories = Array.from(new Set(inventory.map((p) => p.category)))

  const filteredInventory = inventory.filter((product) => {
    const matchesSearch =
      product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.barcode.includes(searchTerm)
    const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory
    const matchesStockFilter = !showLowStock || product.stock <= product.reorderLevel

    return matchesSearch && matchesCategory && matchesStockFilter
  })

  const handleStockUpdate = (id: string, newStock: number) => {
    setInventory(
      inventory.map((product) =>
        product.id === id ? { ...product, stock: Math.max(0, newStock) } : product
      )
    )
  }

  const totalInventoryValue = inventory.reduce(
    (acc, product) => acc + product.price * product.stock,
    0
  )
  const lowStockCount = inventory.filter(
    (p) => p.stock <= p.reorderLevel
  ).length

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground mb-2">Inventory Management</h1>
        <p className="text-muted-foreground">Track products and manage stock levels</p>
      </div>

      {/* Statistics Cards */}
      <div className="grid md:grid-cols-4 gap-4">
        <Card className="p-6 border border-border">
          <p className="text-sm text-muted-foreground mb-2">Total Products</p>
          <p className="text-3xl font-bold text-foreground">{inventory.length}</p>
        </Card>
        <Card className="p-6 border border-border">
          <p className="text-sm text-muted-foreground mb-2">Total Stock Value</p>
          <p className="text-3xl font-bold text-primary">${totalInventoryValue.toFixed(2)}</p>
        </Card>
        <Card className="p-6 border border-border">
          <p className="text-sm text-muted-foreground mb-2">Total Units</p>
          <p className="text-3xl font-bold text-foreground">
            {inventory.reduce((acc, p) => acc + p.stock, 0)}
          </p>
        </Card>
        <Card className="p-6 border border-border bg-destructive/5 border-destructive/20">
          <p className="text-sm text-muted-foreground mb-2">Low Stock Items</p>
          <p className="text-3xl font-bold text-destructive">{lowStockCount}</p>
        </Card>
      </div>

      {/* Filters */}
      <Card className="p-6 border border-border">
        <h2 className="font-bold text-foreground mb-4">Filters</h2>
        <div className="grid md:grid-cols-3 gap-4">
          <div>
            <label className="text-sm font-semibold text-foreground block mb-2">
              Search
            </label>
            <Input
              type="text"
              placeholder="Search by name or barcode..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="bg-input border-border"
            />
          </div>
          <div>
            <label className="text-sm font-semibold text-foreground block mb-2">
              Category
            </label>
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="w-full px-3 py-2 bg-input border border-border rounded-md text-foreground"
            >
              <option value="all">All Categories</option>
              {categories.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>
          <div className="flex items-end">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={showLowStock}
                onChange={(e) => setShowLowStock(e.target.checked)}
                className="w-4 h-4 rounded border-border"
              />
              <span className="text-sm font-semibold text-foreground">Show low stock only</span>
            </label>
          </div>
        </div>
      </Card>

      {/* Inventory Table */}
      <Card className="p-6 border border-border overflow-x-auto">
        <h2 className="font-bold text-foreground mb-4">Product Inventory</h2>
        {filteredInventory.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-muted-foreground">No products found</p>
          </div>
        ) : (
          <Table>
            <TableHeader>
              <TableRow className="border-b border-border">
                <TableHead className="text-foreground">Product</TableHead>
                <TableHead className="text-foreground">Barcode</TableHead>
                <TableHead className="text-foreground">Category</TableHead>
                <TableHead className="text-foreground text-right">Price</TableHead>
                <TableHead className="text-foreground text-right">Stock</TableHead>
                <TableHead className="text-foreground text-right">Reorder Level</TableHead>
                <TableHead className="text-foreground">Status</TableHead>
                <TableHead className="text-foreground">Action</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredInventory.map((product) => {
                const isLowStock = product.stock <= product.reorderLevel
                return (
                  <TableRow
                    key={product.id}
                    className={`border-b border-border hover:bg-secondary ${
                      isLowStock ? 'bg-destructive/5' : ''
                    }`}
                  >
                    <TableCell className="text-foreground font-semibold">
                      {product.name}
                    </TableCell>
                    <TableCell className="text-muted-foreground text-sm">
                      {product.barcode}
                    </TableCell>
                    <TableCell className="text-foreground">{product.category}</TableCell>
                    <TableCell className="text-right text-foreground">
                      ${product.price.toFixed(2)}
                    </TableCell>
                    <TableCell>
                      <Input
                        type="number"
                        value={product.stock}
                        onChange={(e) =>
                          handleStockUpdate(product.id, parseInt(e.target.value) || 0)
                        }
                        className="w-20 bg-input border-border text-right"
                        min="0"
                      />
                    </TableCell>
                    <TableCell className="text-right text-foreground">
                      {product.reorderLevel}
                    </TableCell>
                    <TableCell>
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-semibold ${
                          isLowStock
                            ? 'bg-destructive/10 text-destructive'
                            : 'bg-primary/10 text-primary'
                        }`}
                      >
                        {isLowStock ? 'Low Stock' : 'In Stock'}
                      </span>
                    </TableCell>
                    <TableCell>
                      <Button
                        variant="ghost"
                        size="sm"
                        className="text-primary hover:bg-primary/10"
                      >
                        Edit
                      </Button>
                    </TableCell>
                  </TableRow>
                )
              })}
            </TableBody>
          </Table>
        )}
      </Card>
    </div>
  )
}
