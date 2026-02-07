# ScanPoint - POS System

A simple and modern Point of Sale (POS) system with two core modules: **POP (Product Management)** and **POS (Point of Sale)**.

## Features

### POP - Product Management Module
- **Add Products**: Click "Add Product" button to open form
- **Auto-Generated Barcodes**: Each product gets a unique barcode automatically
- **Product Fields**:
  - Product Name (required)
  - Price (required)
  - Category (required)
  - Stock Quantity (required)
  - Description (optional)
  - Barcode (auto-generated, read-only)
- **View All Products**: Table showing all products with details
- **Delete Products**: Remove products from inventory

### POS - Point of Sale Module
- **Barcode Scanning**: 
  - Enter barcode in scanner input or use hardware scanner
  - Press Enter or click Scan button
  - Item automatically added to cart
- **Shopping Cart Management**:
  - Adjust quantities using +/- buttons
  - View product details (name, barcode, price)
  - Remove items from cart
  - Real-time total calculation
- **Checkout**:
  - Automatic tax calculation (10%)
  - Complete sale with one click
  - Stock automatically updated
  - Sale recorded for tracking

## How to Use

### Step 1: Login
1. Click "Get Started" on landing page
2. Enter any email and password (dummy auth - all work)
3. Click Sign In

### Step 2: Add Products (POP Module)
1. On dashboard, click "Product Management (POP)" tab
2. Click "+ Add Product" button
3. Fill in product details:
   - Product Name
   - Price (in USD)
   - Category
   - Stock Quantity
   - Description (optional)
4. Barcode is auto-generated - just click "Add Product"
5. Product appears in the table below

### Step 3: Make Sales (POS Module)
1. Click "Point of Sale (POS)" tab
2. Scan or enter product barcode in the scanner input
3. Press Enter or click "Scan" button
4. Product added to cart automatically
5. Adjust quantities if needed
6. Review order summary on right side
7. Click "Complete Sale" when ready
8. Stock is automatically reduced and sale is recorded

## Test Barcodes

After adding products in POP module, you can scan them in POS module:
- Use the exact barcodes shown in the POP product table
- Or add new products and scan their auto-generated barcodes

## Data Storage

All data is stored in browser's localStorage:
- Products are stored in `products` key
- Sales records are stored in `sales` key
- User session stored in `loggedInUser` key

## Technologies Used

- Next.js 16 with App Router
- React 19
- TypeScript
- Tailwind CSS
- shadcn/ui components
- localStorage for persistence
