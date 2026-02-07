// Types
export interface Product {
  id: string
  barcode: string
  name: string
  price: number
  category: string
  description: string
  stockQty: number
  createdAt: string
}

export interface CartItem extends Product {
  quantity: number
}

// Generate unique barcode
export function generateBarcode(): string {
  return 'BC' + Math.random().toString(36).substr(2, 9).toUpperCase()
}

// Get all products from localStorage
export function getAllProducts(): Product[] {
  if (typeof window === 'undefined') return []
  const data = localStorage.getItem('products')
  return data ? JSON.parse(data) : []
}

// Add new product
export function addProduct(product: Omit<Product, 'id' | 'createdAt'>): Product {
  const newProduct: Product = {
    ...product,
    id: Date.now().toString(),
    createdAt: new Date().toISOString(),
  }
  const products = getAllProducts()
  products.push(newProduct)
  if (typeof window !== 'undefined') {
    localStorage.setItem('products', JSON.stringify(products))
  }
  return newProduct
}

// Get product by barcode
export function getProductByBarcode(barcode: string): Product | undefined {
  const products = getAllProducts()
  return products.find((p) => p.barcode === barcode)
}

// Update product stock
export function updateProductStock(barcode: string, newStock: number): void {
  const products = getAllProducts()
  const product = products.find((p) => p.barcode === barcode)
  if (product) {
    product.stockQty = newStock
    if (typeof window !== 'undefined') {
      localStorage.setItem('products', JSON.stringify(products))
    }
  }
}

// Delete product
export function deleteProduct(barcode: string): void {
  const products = getAllProducts().filter((p) => p.barcode !== barcode)
  if (typeof window !== 'undefined') {
    localStorage.setItem('products', JSON.stringify(products))
  }
}

// Get sales data (for reports)
export function getSalesData() {
  if (typeof window === 'undefined') return []
  const data = localStorage.getItem('sales')
  return data ? JSON.parse(data) : []
}

// Add sale record
export function addSaleRecord(items: CartItem[], total: number): void {
  const sales = getSalesData()
  sales.push({
    id: Date.now().toString(),
    items,
    total,
    date: new Date().toISOString(),
  })
  if (typeof window !== 'undefined') {
    localStorage.setItem('sales', JSON.stringify(sales))
  }
}
