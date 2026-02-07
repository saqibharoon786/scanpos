'use client'

import { useState, useRef } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card } from '@/components/ui/card'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { useBarcodeScanner } from '@/lib/useBarcodeScanner'

interface CartItem {
  id: string
  barcode: string
  name: string
  price: number
  quantity: number
}

const DUMMY_PRODUCTS = [
  { barcode: '123456789', name: 'Wireless Mouse', price: 29.99 },
  { barcode: '987654321', name: 'USB-C Cable', price: 14.99 },
  { barcode: '555123456', name: 'Keyboard', price: 79.99 },
  { barcode: '444789012', name: 'Monitor Stand', price: 34.99 },
  { barcode: '333456789', name: 'USB Hub', price: 24.99 },
  { barcode: '222111000', name: 'Webcam', price: 59.99 },
]

export default function Checkout() {
  const [barcodeInput, setBarcodeInput] = useState('')
  const [cart, setCart] = useState<CartItem[]>([])
  const [scanMessage, setScanMessage] = useState<{ text: string; type: 'success' | 'error' } | null>(null)
  const barcodeInputRef = useRef<HTMLInputElement>(null)

  // Set up barcode scanner hook for automatic detection
  useBarcodeScanner({
    onScan: (barcode) => {
      setBarcodeInput(barcode)
      handleScanBarcodeInternal(barcode)
    },
    onError: (error) => {
      setScanMessage({ text: error, type: 'error' })
      setTimeout(() => setScanMessage(null), 2000)
    },
  })

  const handleScanBarcodeInternal = (barcodeToScan: string) => {
    const product = DUMMY_PRODUCTS.find((p) => p.barcode === barcodeToScan)

    if (product) {
      const existingItem = cart.find((item) => item.barcode === barcodeToScan)

      if (existingItem) {
        setCart(
          cart.map((item) =>
            item.barcode === barcodeToScan
              ? { ...item, quantity: item.quantity + 1 }
              : item
          )
        )
      } else {
        setCart([
          ...cart,
          {
            id: `item-${Date.now()}`,
            barcode: product.barcode,
            name: product.name,
            price: product.price,
            quantity: 1,
          },
        ])
      }

      setScanMessage({ text: `Added: ${product.name}`, type: 'success' })
      setTimeout(() => setScanMessage(null), 2000)
    } else {
      setScanMessage({ text: `Product not found: ${barcodeToScan}`, type: 'error' })
      setTimeout(() => setScanMessage(null), 2000)
    }

    setBarcodeInput('')
    barcodeInputRef.current?.focus()
  }

  const handleScanBarcode = () => {
    if (barcodeInput.trim()) {
      handleScanBarcodeInternal(barcodeInput)
    }
  }

  const handleRemoveItem = (id: string) => {
    setCart(cart.filter((item) => item.id !== id))
  }

  const handleQuantityChange = (id: string, quantity: number) => {
    if (quantity <= 0) {
      handleRemoveItem(id)
    } else {
      setCart(
        cart.map((item) =>
          item.id === id
            ? { ...item, quantity }
            : item
        )
      )
    }
  }

  const subtotal = cart.reduce((acc, item) => acc + item.price * item.quantity, 0)
  const tax = subtotal * 0.1
  const total = subtotal + tax

  const handleCheckout = () => {
    if (cart.length === 0) {
      alert('Cart is empty')
      return
    }

    alert(`Order completed!\nTotal: $${total.toFixed(2)}\n\nItems: ${cart.length}`)
    setCart([])
    setBarcodeInput('')
    barcodeInputRef.current?.focus()
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground mb-2">Sales & Checkout</h1>
        <p className="text-muted-foreground">Scan barcodes to add items and process sales</p>
      </div>

      {/* Scan Feedback Message */}
      {scanMessage && (
        <div
          className={`p-4 rounded-lg border ${
            scanMessage.type === 'success'
              ? 'bg-primary/10 border-primary/30 text-primary'
              : 'bg-destructive/10 border-destructive/30 text-destructive'
          }`}
        >
          {scanMessage.text}
        </div>
      )}

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Barcode Scanner */}
        <div className="lg:col-span-2 space-y-4">
          <Card className="p-6 border border-border">
            <h2 className="text-xl font-bold text-foreground mb-4">Barcode Scanner</h2>
            <div className="space-y-4">
              <div>
                <label className="text-sm font-semibold text-foreground block mb-2">
                  Enter or Scan Barcode
                </label>
                <div className="flex gap-2">
                  <Input
                    ref={barcodeInputRef}
                    type="text"
                    placeholder="Scan barcode here..."
                    value={barcodeInput}
                    onChange={(e) => setBarcodeInput(e.target.value)}
                    onKeyPress={(e) => {
                      if (e.key === 'Enter') {
                        handleScanBarcode()
                      }
                    }}
                    className="bg-input border-border"
                    autoFocus
                  />
                  <Button
                    onClick={handleScanBarcode}
                    className="bg-primary hover:bg-primary/90 text-primary-foreground"
                  >
                    Add Item
                  </Button>
                </div>
              </div>

              <div className="bg-primary/5 border border-primary/20 rounded-lg p-4">
                <p className="text-sm text-muted-foreground mb-2">Test barcodes:</p>
                <div className="grid grid-cols-2 gap-2">
                  {DUMMY_PRODUCTS.slice(0, 4).map((product) => (
                    <button
                      key={product.barcode}
                      onClick={() => {
                        setBarcodeInput(product.barcode)
                      }}
                      className="text-left text-xs p-2 bg-background rounded border border-border hover:border-primary/50 transition-colors"
                    >
                      <p className="font-semibold">{product.barcode}</p>
                      <p className="text-muted-foreground">{product.name}</p>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </Card>

          {/* Cart Table */}
          <Card className="p-6 border border-border overflow-x-auto">
            <h2 className="text-xl font-bold text-foreground mb-4">Shopping Cart</h2>
            {cart.length === 0 ? (
              <div className="text-center py-12">
                <p className="text-muted-foreground">No items in cart</p>
              </div>
            ) : (
              <Table>
                <TableHeader>
                  <TableRow className="border-b border-border">
                    <TableHead className="text-foreground">Product</TableHead>
                    <TableHead className="text-foreground text-right">Price</TableHead>
                    <TableHead className="text-foreground text-center">Qty</TableHead>
                    <TableHead className="text-foreground text-right">Total</TableHead>
                    <TableHead className="text-foreground">Action</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {cart.map((item) => (
                    <TableRow key={item.id} className="border-b border-border hover:bg-secondary">
                      <TableCell className="text-foreground">
                        <div>
                          <p className="font-semibold">{item.name}</p>
                          <p className="text-xs text-muted-foreground">{item.barcode}</p>
                        </div>
                      </TableCell>
                      <TableCell className="text-right text-foreground">${item.price.toFixed(2)}</TableCell>
                      <TableCell>
                        <div className="flex gap-1 justify-center">
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() =>
                              handleQuantityChange(item.id, item.quantity - 1)
                            }
                            className="border-border text-foreground"
                          >
                            -
                          </Button>
                          <span className="w-8 flex items-center justify-center text-foreground">
                            {item.quantity}
                          </span>
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() =>
                              handleQuantityChange(item.id, item.quantity + 1)
                            }
                            className="border-border text-foreground"
                          >
                            +
                          </Button>
                        </div>
                      </TableCell>
                      <TableCell className="text-right text-foreground">
                        ${(item.price * item.quantity).toFixed(2)}
                      </TableCell>
                      <TableCell>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleRemoveItem(item.id)}
                          className="text-destructive hover:bg-destructive/10"
                        >
                          Remove
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            )}
          </Card>
        </div>

        {/* Order Summary */}
        <div className="space-y-4">
          <Card className="p-6 border border-border">
            <h2 className="text-xl font-bold text-foreground mb-4">Order Summary</h2>
            <div className="space-y-3">
              <div className="flex justify-between text-foreground">
                <span>Items:</span>
                <span className="font-semibold">{cart.length}</span>
              </div>
              <div className="flex justify-between text-foreground">
                <span>Subtotal:</span>
                <span>${subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-foreground">
                <span>Tax (10%):</span>
                <span>${tax.toFixed(2)}</span>
              </div>
              <div className="border-t border-border pt-3 flex justify-between text-xl font-bold text-foreground">
                <span>Total:</span>
                <span className="text-primary">${total.toFixed(2)}</span>
              </div>
            </div>

            <Button
              onClick={handleCheckout}
              disabled={cart.length === 0}
              size="lg"
              className="w-full mt-6 bg-primary hover:bg-primary/90 text-primary-foreground"
            >
              Complete Sale
            </Button>

            <Button
              onClick={() => setCart([])}
              disabled={cart.length === 0}
              variant="outline"
              size="lg"
              className="w-full mt-3 border-border"
            >
              Clear Cart
            </Button>
          </Card>

          {/* Quick Actions */}
          <Card className="p-6 border border-border">
            <h3 className="font-bold text-foreground mb-3">Quick Actions</h3>
            <div className="space-y-2">
              <Button
                variant="outline"
                size="sm"
                className="w-full border-border bg-transparent"
              >
                Hold Order
              </Button>
              <Button
                variant="outline"
                size="sm"
                className="w-full border-border bg-transparent"
              >
                Apply Discount
              </Button>
              <Button
                variant="outline"
                size="sm"
                className="w-full border-border bg-transparent"
              >
                Customer Info
              </Button>
            </div>
          </Card>
        </div>
      </div>
    </div>
  )
}
