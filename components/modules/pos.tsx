'use client'

import React from "react"

import { useEffect, useRef, useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card } from '@/components/ui/card'
import { getProductByBarcode, getProducts, addSale, Product, SaleItem } from '@/lib/store'

interface CartItem {
  product: Product
  quantity: number
}

export default function POSModule() {
  const [products, setProducts] = useState<Product[]>([])
  const [cart, setCart] = useState<CartItem[]>([])
  const [barcodeInput, setBarcodeInput] = useState('')
  const [message, setMessage] = useState<{ text: string; type: 'success' | 'error' } | null>(null)
  const barcodeInputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    setProducts(getProducts())
    barcodeInputRef.current?.focus()
  }, [])

  useEffect(() => {
    if (message) {
      const timer = setTimeout(() => setMessage(null), 3000)
      return () => clearTimeout(timer)
    }
  }, [message])

  const handleScanBarcode = (e: React.FormEvent) => {
    e.preventDefault()
    const trimmedBarcode = barcodeInput.trim()

    if (!trimmedBarcode) {
      setMessage({ text: 'Please enter a barcode', type: 'error' })
      return
    }

    const product = getProductByBarcode(trimmedBarcode)

    if (!product) {
      setMessage({ text: `Product not found: ${trimmedBarcode}`, type: 'error' })
      setBarcodeInput('')
      barcodeInputRef.current?.focus()
      return
    }

    if (product.stock <= 0) {
      setMessage({ text: `${product.name} is out of stock`, type: 'error' })
      setBarcodeInput('')
      barcodeInputRef.current?.focus()
      return
    }

    const existingItem = cart.find((item) => item.product.id === product.id)

    if (existingItem) {
      if (existingItem.quantity < product.stock) {
        setCart(
          cart.map((item) =>
            item.product.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
          )
        )
        setMessage({ text: `Added 1 more: ${product.name}`, type: 'success' })
      } else {
        setMessage({ text: 'Cannot exceed available stock', type: 'error' })
      }
    } else {
      setCart([...cart, { product, quantity: 1 }])
      setMessage({ text: `Added: ${product.name}`, type: 'success' })
    }

    setBarcodeInput('')
    barcodeInputRef.current?.focus()
  }

  const updateQuantity = (productId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(productId)
      return
    }

    const product = cart.find((item) => item.product.id === productId)?.product
    if (product && quantity > product.stock) {
      setMessage({ text: 'Cannot exceed available stock', type: 'error' })
      return
    }

    setCart(
      cart.map((item) =>
        item.product.id === productId ? { ...item, quantity } : item
      )
    )
  }

  const removeFromCart = (productId: string) => {
    setCart(cart.filter((item) => item.product.id !== productId))
  }

  const calculateTotal = () => {
    return cart.reduce((sum, item) => sum + item.product.sellingPrice * item.quantity, 0)
  }

  const calculateProfit = () => {
    return cart.reduce((sum, item) => {
      const profit = (item.product.sellingPrice - item.product.purchasePrice) * item.quantity
      return sum + profit
    }, 0)
  }

  const handleCheckout = () => {
    if (cart.length === 0) {
      setMessage({ text: 'Cart is empty', type: 'error' })
      return
    }

    const saleItems: SaleItem[] = cart.map((item) => {
      const profit = (item.product.sellingPrice - item.product.purchasePrice) * item.quantity
      return {
        productId: item.product.id,
        productName: item.product.name,
        quantity: item.quantity,
        sellingPrice: item.product.sellingPrice,
        purchasePrice: item.product.purchasePrice,
        totalAmount: item.product.sellingPrice * item.quantity,
        profit: profit,
      }
    })

    addSale(saleItems)
    setMessage({ text: 'Sale completed successfully!', type: 'success' })
    setCart([])
    setProducts(getProducts())
    setTimeout(() => {
      setMessage(null)
    }, 2000)
  }

  const total = calculateTotal()
  const profit = calculateProfit()

  return (
    <div className="flex-1 overflow-auto flex flex-col">
      {/* Header */}
      <div className="sticky top-0 bg-background/80 backdrop-blur-sm border-b border-border z-10">
        <div className="p-8">
          <h1 className="text-3xl font-bold text-foreground">Point of Sale</h1>
          <p className="text-muted-foreground mt-2">Scan products to add to cart and checkout</p>
        </div>
      </div>

      <div className="flex-1 p-8 space-y-6">
        {/* Message */}
        {message && (
          <div
            className={`p-4 rounded-lg border ${
              message.type === 'success'
                ? 'bg-green-500/10 border-green-500/30 text-green-600'
                : 'bg-destructive/10 border-destructive/30 text-destructive'
            }`}
          >
            {message.text}
          </div>
        )}

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Barcode Scanner */}
          <div className="lg:col-span-2">
            <Card className="p-6 border-border">
              <h2 className="text-xl font-bold text-foreground mb-6">Barcode Scanner</h2>

              <form onSubmit={handleScanBarcode} className="space-y-4">
                <div>
                  <label className="text-sm font-semibold text-foreground block mb-2">
                    Scan or Enter Barcode
                  </label>
                  <div className="flex gap-2">
                    <Input
                      ref={barcodeInputRef}
                      type="text"
                      placeholder="Scan barcode here..."
                      value={barcodeInput}
                      onChange={(e) => setBarcodeInput(e.target.value)}
                      className="bg-background border-border focus:border-primary flex-1 text-lg"
                      autoComplete="off"
                    />
                    <Button
                      type="submit"
                      className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold"
                    >
                      Add
                    </Button>
                  </div>
                </div>
              </form>

              {/* Cart Items */}
              <div className="mt-8">
                <h3 className="text-lg font-bold text-foreground mb-4">Cart Items</h3>

                {cart.length === 0 ? (
                  <div className="text-center py-8 bg-muted/30 rounded-lg">
                    <p className="text-muted-foreground">Cart is empty. Scan products to get started.</p>
                  </div>
                ) : (
                  <div className="space-y-3">
                    {cart.map((item) => (
                      <div
                        key={item.product.id}
                        className="p-4 border border-border rounded-lg bg-background/50 flex justify-between items-start gap-4"
                      >
                        <div className="flex-1">
                          <p className="font-semibold text-foreground">{item.product.name}</p>
                          <p className="text-sm text-muted-foreground">
                            Barcode: {item.product.barcode}
                          </p>
                          <p className="text-sm text-primary font-semibold mt-1">
                            Selling: ${item.product.sellingPrice.toFixed(2)} each
                          </p>
                        </div>

                        <div className="flex items-center gap-2">
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                            className="border-border"
                          >
                            −
                          </Button>
                          <Input
                            type="number"
                            min="1"
                            max={item.product.stock}
                            value={item.quantity}
                            onChange={(e) => updateQuantity(item.product.id, parseInt(e.target.value) || 1)}
                            className="bg-background border-border w-16 text-center"
                          />
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                            className="border-border"
                            disabled={item.quantity >= item.product.stock}
                          >
                            +
                          </Button>
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => removeFromCart(item.product.id)}
                            className="border-destructive text-destructive hover:bg-destructive/10 ml-2"
                          >
                            Remove
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </Card>
          </div>

          {/* Summary */}
          <div className="lg:col-span-1">
            <Card className="p-6 border-border sticky top-24 space-y-6">
              <div>
                <h2 className="text-lg font-bold text-foreground mb-4">Order Summary</h2>

                <div className="space-y-3 py-4 border-y border-border">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Subtotal:</span>
                    <span className="font-semibold text-foreground">${total.toFixed(2)}</span>
                  </div>

                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Profit:</span>
                    <span className="font-semibold text-green-600">${profit.toFixed(2)}</span>
                  </div>
                </div>

                <div className="pt-4 space-y-2">
                  <div className="flex justify-between">
                    <span className="text-foreground font-semibold">Total</span>
                    <span className="text-3xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                      ${total.toFixed(2)}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground text-sm">Items: {cart.length}</span>
                    <span className="text-muted-foreground text-sm">
                      Qty: {cart.reduce((sum, item) => sum + item.quantity, 0)}
                    </span>
                  </div>
                </div>
              </div>

              <Button
                onClick={handleCheckout}
                className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-bold py-6 text-lg"
                disabled={cart.length === 0}
              >
                Complete Sale
              </Button>

              {cart.length > 0 && (
                <Button
                  onClick={() => setCart([])}
                  variant="outline"
                  className="w-full border-destructive text-destructive hover:bg-destructive hover:text-destructive-foreground"
                >
                  Clear Cart
                </Button>
              )}
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
