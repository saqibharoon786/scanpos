'use client'

import { useState, useRef, useEffect } from 'react'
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
import { getProductByBarcode, updateProductStock, addSaleRecord, CartItem } from '@/lib/productManager'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'

export default function POS() {
  const [barcodeInput, setBarcodeInput] = useState('')
  const [cart, setCart] = useState<CartItem[]>([])
  const [scanMessage, setScanMessage] = useState<{ text: string; type: 'success' | 'error' } | null>(null)
  const barcodeInputRef = useRef<HTMLInputElement>(null)

  // Auto-focus on barcode input
  useEffect(() => {
    barcodeInputRef.current?.focus()
  }, [])

  const handleScanBarcode = () => {
    const barcode = barcodeInput.trim()

    if (!barcode) {
      setScanMessage({ text: 'Please enter a barcode', type: 'error' })
      setTimeout(() => setScanMessage(null), 2000)
      return
    }

    const product = getProductByBarcode(barcode)

    if (!product) {
      setScanMessage({ text: `Product not found: ${barcode}`, type: 'error' })
      setTimeout(() => setScanMessage(null), 2000)
      setBarcodeInput('')
      barcodeInputRef.current?.focus()
      return
    }

    if (product.stockQty === 0) {
      setScanMessage({ text: `Out of stock: ${product.name}`, type: 'error' })
      setTimeout(() => setScanMessage(null), 2000)
      setBarcodeInput('')
      barcodeInputRef.current?.focus()
      return
    }

    // Check if item already in cart
    const existingItem = cart.find((item) => item.barcode === barcode)

    if (existingItem) {
      if (existingItem.quantity >= product.stockQty) {
        setScanMessage({
          text: `Cannot add more: ${product.name} (Only ${product.stockQty} available)`,
          type: 'error',
        })
        setTimeout(() => setScanMessage(null), 2000)
      } else {
        setCart(
          cart.map((item) =>
            item.barcode === barcode ? { ...item, quantity: item.quantity + 1 } : item
          )
        )
        setScanMessage({ text: `Added: ${product.name}`, type: 'success' })
        setTimeout(() => setScanMessage(null), 1500)
      }
    } else {
      setCart([
        ...cart,
        {
          ...product,
          quantity: 1,
        },
      ])
      setScanMessage({ text: `Added: ${product.name}`, type: 'success' })
      setTimeout(() => setScanMessage(null), 1500)
    }

    setBarcodeInput('')
    barcodeInputRef.current?.focus()
  }

  const handleRemoveItem = (barcode: string) => {
    setCart(cart.filter((item) => item.barcode !== barcode))
  }

  const handleUpdateQuantity = (barcode: string, newQuantity: number) => {
    if (newQuantity <= 0) {
      handleRemoveItem(barcode)
      return
    }

    const product = cart.find((item) => item.barcode === barcode)
    if (product && newQuantity > product.stockQty) {
      setScanMessage({
        text: `Cannot exceed available stock (${product.stockQty})`,
        type: 'error',
      })
      setTimeout(() => setScanMessage(null), 2000)
      return
    }

    setCart(
      cart.map((item) =>
        item.barcode === barcode ? { ...item, quantity: newQuantity } : item
      )
    )
  }

  const calculateSubtotal = () => {
    return cart.reduce((sum, item) => sum + item.price * item.quantity, 0)
  }

  const handleCheckout = () => {
    if (cart.length === 0) {
      setScanMessage({ text: 'Cart is empty', type: 'error' })
      setTimeout(() => setScanMessage(null), 2000)
      return
    }

    const subtotal = calculateSubtotal()
    const tax = subtotal * 0.1
    const total = subtotal + tax

    // Update stock for all items
    cart.forEach((item) => {
      updateProductStock(item.barcode, item.stockQty - item.quantity)
    })

    // Record sale
    addSaleRecord(cart, total)

    // Clear cart
    setCart([])
    setScanMessage({ text: `Sale completed! Total: $${total.toFixed(2)}`, type: 'success' })
    setTimeout(() => setScanMessage(null), 3000)
    barcodeInputRef.current?.focus()
  }

  const subtotal = calculateSubtotal()
  const tax = subtotal * 0.1
  const total = subtotal + tax

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold text-foreground">Point of Sale (POS)</h1>
        <div className="text-sm text-muted-foreground">
          Items in cart: <span className="font-bold text-foreground">{cart.length}</span>
        </div>
      </div>

      {/* Scan Message */}
      {scanMessage && (
        <div
          className={`p-4 rounded-lg border ${
            scanMessage.type === 'success'
              ? 'bg-green-100/20 border-green-300/50 text-green-700'
              : 'bg-red-100/20 border-red-300/50 text-red-700'
          }`}
        >
          {scanMessage.text}
        </div>
      )}

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Barcode Scanner Section */}
        <div className="lg:col-span-2 space-y-4">
          <Card className="p-6 border border-border">
            <h2 className="text-xl font-bold text-foreground mb-4">Barcode Scanner</h2>
            <div className="space-y-3">
              <div>
                <label className="text-sm font-medium text-foreground">Scan Product Barcode</label>
                <div className="flex gap-2 mt-2">
                  <Input
                    ref={barcodeInputRef}
                    type="text"
                    placeholder="Scan or enter barcode..."
                    value={barcodeInput}
                    onChange={(e) => setBarcodeInput(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') {
                        handleScanBarcode()
                      }
                    }}
                    className="border-border text-foreground"
                    autoFocus
                  />
                  <Button
                    onClick={handleScanBarcode}
                    className="bg-primary hover:bg-primary/90 text-primary-foreground"
                  >
                    Scan
                  </Button>
                </div>
              </div>
            </div>
          </Card>

          {/* Cart Items */}
          <Card className="border border-border overflow-hidden">
            <div className="p-6 border-b border-border">
              <h2 className="text-xl font-bold text-foreground">Shopping Cart</h2>
            </div>
            {cart.length > 0 ? (
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow className="border-border">
                      <TableHead className="text-foreground font-bold">Product</TableHead>
                      <TableHead className="text-foreground font-bold">Price</TableHead>
                      <TableHead className="text-foreground font-bold">Quantity</TableHead>
                      <TableHead className="text-foreground font-bold">Total</TableHead>
                      <TableHead className="text-foreground font-bold">Action</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {cart.map((item) => (
                      <TableRow key={item.id} className="border-border">
                        <TableCell className="text-foreground">
                          <div>
                            <p className="font-semibold">{item.name}</p>
                            <p className="text-xs text-muted-foreground">{item.barcode}</p>
                          </div>
                        </TableCell>
                        <TableCell className="text-foreground">${item.price.toFixed(2)}</TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => handleUpdateQuantity(item.barcode, item.quantity - 1)}
                            >
                              −
                            </Button>
                            <span className="w-8 text-center font-semibold text-foreground">
                              {item.quantity}
                            </span>
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => handleUpdateQuantity(item.barcode, item.quantity + 1)}
                            >
                              +
                            </Button>
                          </div>
                        </TableCell>
                        <TableCell className="font-semibold text-foreground">
                          ${(item.price * item.quantity).toFixed(2)}
                        </TableCell>
                        <TableCell>
                          <Button
                            variant="destructive"
                            size="sm"
                            onClick={() => handleRemoveItem(item.barcode)}
                          >
                            Remove
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            ) : (
              <div className="p-8 text-center text-muted-foreground">
                <p>Scan products to add to cart</p>
              </div>
            )}
          </Card>
        </div>

        {/* Checkout Section */}
        <div className="space-y-4">
          <Card className="p-6 border border-border space-y-4">
            <h2 className="text-xl font-bold text-foreground">Order Summary</h2>

            <div className="space-y-3 border-t border-border pt-4">
              <div className="flex justify-between text-foreground">
                <span>Subtotal:</span>
                <span className="font-semibold">${subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-foreground">
                <span>Tax (10%):</span>
                <span className="font-semibold">${tax.toFixed(2)}</span>
              </div>
            </div>

            <div className="border-t border-border pt-4">
              <div className="flex justify-between text-lg font-bold text-foreground">
                <span>Total:</span>
                <span className="text-primary">${total.toFixed(2)}</span>
              </div>
            </div>

            <Button
              onClick={handleCheckout}
              disabled={cart.length === 0}
              className="w-full bg-primary hover:bg-primary/90 text-primary-foreground py-6 text-lg font-bold"
            >
              Complete Sale
            </Button>

            <Button
              variant="outline"
              onClick={() => setCart([])}
              disabled={cart.length === 0}
              className="w-full"
            >
              Clear Cart
            </Button>
          </Card>

          {/* Quick Stats */}
          <Card className="p-6 border border-border space-y-2 bg-muted/20">
            <h3 className="font-semibold text-foreground">Sale Stats</h3>
            <div className="text-sm space-y-1 text-muted-foreground">
              <p>Items: {cart.length}</p>
              <p>Total Items: {cart.reduce((sum, item) => sum + item.quantity, 0)}</p>
            </div>
          </Card>
        </div>
      </div>
    </div>
  )
}
