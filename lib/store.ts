export interface Product {
  id: string
  name: string
  barcode: string
  purchasePrice: number
  sellingPrice: number
  category: string
  stock: number
  description: string
}

export interface SaleItem {
  productId: string
  productName: string
  quantity: number
  sellingPrice: number
  purchasePrice: number
  totalAmount: number
  profit: number
}

export interface Sale {
  id: string
  items: SaleItem[]
  totalAmount: number
  totalProfit: number
  totalItems: number
  timestamp: number
}

const PRODUCTS_KEY = 'scanpoint_products'
const SALES_KEY = 'scanpoint_sales'

export const generateBarcode = (): string => {
  return Math.random().toString().slice(2, 14)
}

export const addProduct = (product: Omit<Product, 'id'>): Product => {
  const id = `prod_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`
  const newProduct: Product = { ...product, id }

  const products = getProducts()
  products.push(newProduct)
  localStorage.setItem(PRODUCTS_KEY, JSON.stringify(products))

  return newProduct
}

export const getProducts = (): Product[] => {
  if (typeof window === 'undefined') return []
  const data = localStorage.getItem(PRODUCTS_KEY)
  return data ? JSON.parse(data) : []
}

export const getProductByBarcode = (barcode: string): Product | null => {
  const products = getProducts()
  return products.find((p) => p.barcode === barcode) || null
}

export const updateProduct = (id: string, updates: Partial<Product>): void => {
  const products = getProducts()
  const index = products.findIndex((p) => p.id === id)
  if (index !== -1) {
    products[index] = { ...products[index], ...updates }
    localStorage.setItem(PRODUCTS_KEY, JSON.stringify(products))
  }
}

export const deleteProduct = (id: string): void => {
  const products = getProducts()
  const filtered = products.filter((p) => p.id !== id)
  localStorage.setItem(PRODUCTS_KEY, JSON.stringify(filtered))
}

export const addSale = (items: SaleItem[]): Sale => {
  const id = `sale_${Date.now()}`
  const totalAmount = items.reduce((sum, item) => sum + item.totalAmount, 0)
  const totalProfit = items.reduce((sum, item) => sum + item.profit, 0)
  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0)

  const newSale: Sale = {
    id,
    items,
    totalAmount,
    totalProfit,
    totalItems,
    timestamp: Date.now(),
  }

  const sales = getSales()
  sales.push(newSale)
  localStorage.setItem(SALES_KEY, JSON.stringify(sales))

  // Update product stocks
  items.forEach((item) => {
    const product = getProducts().find((p) => p.id === item.productId)
    if (product) {
      updateProduct(item.productId, {
        stock: Math.max(0, product.stock - item.quantity),
      })
    }
  })

  return newSale
}

export const getSales = (): Sale[] => {
  if (typeof window === 'undefined') return []
  const data = localStorage.getItem(SALES_KEY)
  const sales = data ? JSON.parse(data) : []

  // Migrate old sales format to new format
  return sales.map((sale: any) => {
    // If sale already has items array, it's in new format
    if (Array.isArray(sale.items)) {
      return {
        id: sale.id,
        items: sale.items,
        totalAmount: sale.totalAmount || 0,
        totalProfit: sale.totalProfit || 0,
        totalItems: sale.totalItems || 0,
        timestamp: sale.timestamp,
      }
    }

    // Old format - convert to new format
    const profit = (sale.sellingPrice - (sale.purchasePrice || 0)) * sale.quantity
    return {
      id: sale.id,
      items: [
        {
          productId: sale.productId,
          productName: sale.productName,
          quantity: sale.quantity,
          sellingPrice: sale.sellingPrice,
          purchasePrice: sale.purchasePrice || 0,
          totalAmount: sale.totalAmount,
          profit: profit,
        },
      ],
      totalAmount: sale.totalAmount || 0,
      totalProfit: profit,
      totalItems: sale.quantity || 0,
      timestamp: sale.timestamp,
    }
  })
}

export const getAnalytics = () => {
  const products = getProducts()
  const sales = getSales()

  const totalProducts = products.length
  const totalStock = products.reduce((sum, p) => sum + p.stock, 0)
  const totalTransactions = sales.length
  const totalRevenue = sales.reduce((sum, s) => sum + (s.totalAmount || 0), 0)
  const totalProfit = sales.reduce((sum, s) => sum + (s.totalProfit || 0), 0)
  const totalSalesCount = sales.reduce((sum, s) => sum + (s.totalItems || 0), 0)

  return {
    totalProducts,
    totalStock,
    totalTransactions,
    totalRevenue,
    totalProfit,
    totalSalesCount,
    averageProfit: totalTransactions > 0 ? totalProfit / totalTransactions : 0,
    profitMargin: totalRevenue > 0 ? (totalProfit / totalRevenue) * 100 : 0,
  }
}
