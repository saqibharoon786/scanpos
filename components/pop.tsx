'use client'

import React from "react"

import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card } from '@/components/ui/card'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { getAllProducts, addProduct, generateBarcode, deleteProduct, Product } from '@/lib/productManager'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'

export default function POP() {
  const [products, setProducts] = useState<Product[]>([])
  const [openAddModal, setOpenAddModal] = useState(false)
  const [formData, setFormData] = useState({
    barcode: '',
    name: '',
    price: '',
    category: '',
    description: '',
    stockQty: '',
  })

  // Load products on mount
  useEffect(() => {
    setProducts(getAllProducts())
  }, [])

  // Generate new barcode when modal opens
  const handleOpenModal = () => {
    setFormData((prev) => ({
      ...prev,
      barcode: generateBarcode(),
    }))
    setOpenAddModal(true)
  }

  const handleAddProduct = (e: React.FormEvent) => {
    e.preventDefault()

    // Validation
    if (!formData.name || !formData.price || !formData.category || !formData.stockQty) {
      alert('Please fill all required fields')
      return
    }

    // Add product
    const newProduct = addProduct({
      barcode: formData.barcode,
      name: formData.name,
      price: parseFloat(formData.price),
      category: formData.category,
      description: formData.description,
      stockQty: parseInt(formData.stockQty),
    })

    // Update local state
    setProducts([...products, newProduct])

    // Reset form
    setFormData({
      barcode: '',
      name: '',
      price: '',
      category: '',
      description: '',
      stockQty: '',
    })

    setOpenAddModal(false)
  }

  const handleDeleteProduct = (barcode: string) => {
    if (confirm('Are you sure you want to delete this product?')) {
      deleteProduct(barcode)
      setProducts(products.filter((p) => p.barcode !== barcode))
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold text-foreground">Product Management (POP)</h1>
        <Dialog open={openAddModal} onOpenChange={setOpenAddModal}>
          <DialogTrigger asChild>
            <Button
              onClick={handleOpenModal}
              className="bg-primary hover:bg-primary/90 text-primary-foreground"
              size="lg"
            >
              + Add Product
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-md">
            <DialogHeader>
              <DialogTitle>Add New Product</DialogTitle>
            </DialogHeader>
            <form onSubmit={handleAddProduct} className="space-y-4">
              {/* Auto-generated Barcode */}
              <div className="space-y-2">
                <label className="text-sm font-medium text-foreground">Barcode (Auto-generated)</label>
                <Input
                  type="text"
                  value={formData.barcode}
                  readOnly
                  className="bg-muted text-muted-foreground cursor-not-allowed"
                />
                <p className="text-xs text-muted-foreground">Barcode is automatically generated</p>
              </div>

              {/* Product Name */}
              <div className="space-y-2">
                <label className="text-sm font-medium text-foreground">Product Name *</label>
                <Input
                  type="text"
                  placeholder="e.g., Coca-Cola 500ml"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="border-border"
                />
              </div>

              {/* Price */}
              <div className="space-y-2">
                <label className="text-sm font-medium text-foreground">Price (USD) *</label>
                <Input
                  type="number"
                  placeholder="e.g., 5.99"
                  step="0.01"
                  value={formData.price}
                  onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                  className="border-border"
                />
              </div>

              {/* Category */}
              <div className="space-y-2">
                <label className="text-sm font-medium text-foreground">Category *</label>
                <Input
                  type="text"
                  placeholder="e.g., Beverages"
                  value={formData.category}
                  onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                  className="border-border"
                />
              </div>

              {/* Stock Quantity */}
              <div className="space-y-2">
                <label className="text-sm font-medium text-foreground">Stock Quantity *</label>
                <Input
                  type="number"
                  placeholder="e.g., 50"
                  value={formData.stockQty}
                  onChange={(e) => setFormData({ ...formData, stockQty: e.target.value })}
                  className="border-border"
                />
              </div>

              {/* Description */}
              <div className="space-y-2">
                <label className="text-sm font-medium text-foreground">Description</label>
                <textarea
                  placeholder="e.g., Cold refreshing drink"
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  className="w-full px-3 py-2 border border-border rounded-md bg-input text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                  rows={3}
                />
              </div>

              {/* Submit Button */}
              <Button
                type="submit"
                className="w-full bg-primary hover:bg-primary/90 text-primary-foreground"
              >
                Add Product
              </Button>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      {/* Products Table */}
      <Card className="border border-border">
        {products.length > 0 ? (
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow className="border-border">
                  <TableHead className="text-foreground font-bold">Barcode</TableHead>
                  <TableHead className="text-foreground font-bold">Product Name</TableHead>
                  <TableHead className="text-foreground font-bold">Category</TableHead>
                  <TableHead className="text-foreground font-bold">Price</TableHead>
                  <TableHead className="text-foreground font-bold">Stock</TableHead>
                  <TableHead className="text-foreground font-bold">Description</TableHead>
                  <TableHead className="text-foreground font-bold">Action</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {products.map((product) => (
                  <TableRow key={product.id} className="border-border hover:bg-muted/50">
                    <TableCell className="font-mono text-sm text-primary font-semibold">
                      {product.barcode}
                    </TableCell>
                    <TableCell className="font-medium text-foreground">{product.name}</TableCell>
                    <TableCell className="text-muted-foreground">{product.category}</TableCell>
                    <TableCell className="font-medium text-foreground">${product.price.toFixed(2)}</TableCell>
                    <TableCell>
                      <span
                        className={`px-3 py-1 rounded-full text-sm font-semibold ${
                          product.stockQty > 10
                            ? 'bg-green-100/20 text-green-700'
                            : product.stockQty > 0
                              ? 'bg-yellow-100/20 text-yellow-700'
                              : 'bg-red-100/20 text-red-700'
                        }`}
                      >
                        {product.stockQty}
                      </span>
                    </TableCell>
                    <TableCell className="text-muted-foreground text-sm">{product.description}</TableCell>
                    <TableCell>
                      <Button
                        variant="destructive"
                        size="sm"
                        onClick={() => handleDeleteProduct(product.barcode)}
                      >
                        Delete
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        ) : (
          <div className="p-8 text-center text-muted-foreground">
            <p className="text-lg">No products added yet</p>
            <p className="text-sm">Click &apos;Add Product&apos; to get started</p>
          </div>
        )}
      </Card>
    </div>
  )
}
