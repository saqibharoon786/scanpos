'use client'

import React from "react"

import { useEffect, useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card } from '@/components/ui/card'
import { addProduct, getProducts, generateBarcode, deleteProduct, Product } from '@/lib/store'

export default function POPModule() {
  const [products, setProducts] = useState<Product[]>([])
  const [showForm, setShowForm] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    purchasePrice: '',
    sellingPrice: '',
    category: '',
    stock: '',
    description: '',
  })
  const [generatedBarcode, setGeneratedBarcode] = useState('')

  useEffect(() => {
    loadProducts()
  }, [])

  const loadProducts = () => {
    setProducts(getProducts())
  }

  const handleAddProduct = (e: React.FormEvent) => {
    e.preventDefault()
    if (
      !formData.name.trim() ||
      !formData.purchasePrice ||
      !formData.sellingPrice ||
      !formData.category.trim() ||
      !formData.stock
    ) {
      alert('Please fill all required fields')
      return
    }

    const newProduct = addProduct({
      name: formData.name,
      barcode: generatedBarcode,
      purchasePrice: parseFloat(formData.purchasePrice),
      sellingPrice: parseFloat(formData.sellingPrice),
      category: formData.category,
      stock: parseInt(formData.stock),
      description: formData.description,
    })

    setProducts([...products, newProduct])
    setFormData({
      name: '',
      purchasePrice: '',
      sellingPrice: '',
      category: '',
      stock: '',
      description: '',
    })
    setGeneratedBarcode('')
    setShowForm(false)
  }

  const generateNewBarcode = () => {
    setGeneratedBarcode(generateBarcode())
  }

  const handleDeleteProduct = (id: string) => {
    if (confirm('Are you sure you want to delete this product?')) {
      deleteProduct(id)
      setProducts(products.filter((p) => p.id !== id))
    }
  }

  return (
    <div className="flex-1 overflow-auto">
      {/* Header */}
      <div className="sticky top-0 bg-background/80 backdrop-blur-sm border-b border-border z-10">
        <div className="p-8 flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Product Management</h1>
            <p className="text-muted-foreground mt-2">Add and manage your products with purchase and selling prices</p>
          </div>
          <Button
            onClick={() => {
              setShowForm(!showForm)
              generateNewBarcode()
            }}
            className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold"
          >
            {showForm ? 'Cancel' : '+ Add Product'}
          </Button>
        </div>
      </div>

      <div className="p-8 space-y-6">
        {/* Add Product Form */}
        {showForm && (
          <Card className="p-6 border-border bg-card/50 backdrop-blur-sm">
            <h2 className="text-xl font-bold text-foreground mb-6">Add New Product</h2>
            <form onSubmit={handleAddProduct} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="text-sm font-semibold text-foreground block mb-2">Product Name</label>
                  <Input
                    placeholder="e.g., Apple iPhone"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="bg-background border-border"
                  />
                </div>

                <div>
                  <label className="text-sm font-semibold text-foreground block mb-2">Category</label>
                  <Input
                    placeholder="e.g., Electronics"
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                    className="bg-background border-border"
                  />
                </div>

                <div>
                  <label className="text-sm font-semibold text-foreground block mb-2">Purchase Price ($)</label>
                  <Input
                    type="number"
                    step="0.01"
                    placeholder="500.00"
                    value={formData.purchasePrice}
                    onChange={(e) => setFormData({ ...formData, purchasePrice: e.target.value })}
                    className="bg-background border-border"
                  />
                </div>

                <div>
                  <label className="text-sm font-semibold text-foreground block mb-2">Selling Price ($)</label>
                  <Input
                    type="number"
                    step="0.01"
                    placeholder="699.00"
                    value={formData.sellingPrice}
                    onChange={(e) => setFormData({ ...formData, sellingPrice: e.target.value })}
                    className="bg-background border-border"
                  />
                </div>

                <div>
                  <label className="text-sm font-semibold text-foreground block mb-2">Stock Quantity</label>
                  <Input
                    type="number"
                    placeholder="10"
                    value={formData.stock}
                    onChange={(e) => setFormData({ ...formData, stock: e.target.value })}
                    className="bg-background border-border"
                  />
                </div>

                <div>
                  <label className="text-sm font-semibold text-foreground block mb-2">Barcode (Auto-generated)</label>
                  <div className="flex gap-2">
                    <Input value={generatedBarcode} disabled className="bg-background border-border" />
                    <Button
                      type="button"
                      onClick={generateNewBarcode}
                      variant="outline"
                      className="border-border bg-transparent"
                    >
                      Regenerate
                    </Button>
                  </div>
                </div>
              </div>

              <div>
                <label className="text-sm font-semibold text-foreground block mb-2">Description</label>
                <textarea
                  placeholder="Product description..."
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  className="w-full p-3 rounded-lg border border-border bg-background text-foreground placeholder-muted-foreground focus:outline-none focus:border-primary"
                  rows={3}
                />
              </div>

              <div className="flex gap-3">
                <Button
                  type="submit"
                  className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold"
                >
                  Add Product
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setShowForm(false)}
                  className="border-border"
                >
                  Cancel
                </Button>
              </div>
            </form>
          </Card>
        )}

        {/* Products List */}
        <div>
          <h2 className="text-2xl font-bold text-foreground mb-6">
            Products ({products.length})
          </h2>

          {products.length === 0 ? (
            <Card className="p-12 text-center border-border">
              <p className="text-muted-foreground text-lg mb-4">No products added yet</p>
              <Button
                onClick={() => {
                  setShowForm(true)
                  generateNewBarcode()
                }}
                className="bg-primary hover:bg-primary/90 text-primary-foreground"
              >
                Add Your First Product
              </Button>
            </Card>
          ) : (
            <div className="grid gap-4">
              {products.map((product) => {
                const profit = product.sellingPrice - product.purchasePrice
                const profitMargin = ((profit / product.purchasePrice) * 100).toFixed(1)
                return (
                  <Card key={product.id} className="p-6 border-border hover:border-primary/30 hover:shadow-lg transition-all">
                    <div className="grid md:grid-cols-5 gap-4 items-start">
                      <div>
                        <p className="text-xs text-muted-foreground uppercase">Product</p>
                        <p className="font-bold text-foreground">{product.name}</p>
                        <p className="text-xs text-muted-foreground mt-1">{product.category}</p>
                      </div>

                      <div>
                        <p className="text-xs text-muted-foreground uppercase">Barcode</p>
                        <p className="font-mono text-sm text-foreground">{product.barcode}</p>
                      </div>

                      <div>
                        <p className="text-xs text-muted-foreground uppercase">Prices</p>
                        <p className="text-sm text-foreground">
                          Cost: <span className="font-semibold">${product.purchasePrice.toFixed(2)}</span>
                        </p>
                        <p className="text-sm text-primary">
                          Sell: <span className="font-semibold">${product.sellingPrice.toFixed(2)}</span>
                        </p>
                      </div>

                      <div>
                        <p className="text-xs text-muted-foreground uppercase">Profit Info</p>
                        <p className="text-sm text-green-600 font-semibold">
                          ${profit.toFixed(2)} per unit
                        </p>
                        <p className="text-xs text-muted-foreground">{profitMargin}% margin</p>
                      </div>

                      <div className="flex justify-between items-start">
                        <div>
                          <p className="text-xs text-muted-foreground uppercase">Stock</p>
                          <p className="text-2xl font-bold text-foreground">{product.stock}</p>
                        </div>
                        <Button
                          onClick={() => handleDeleteProduct(product.id)}
                          variant="outline"
                          className="border-destructive text-destructive hover:bg-destructive hover:text-destructive-foreground"
                        >
                          Delete
                        </Button>
                      </div>
                    </div>
                    {product.description && (
                      <p className="text-sm text-muted-foreground mt-4 pt-4 border-t border-border">
                        {product.description}
                      </p>
                    )}
                  </Card>
                )
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
