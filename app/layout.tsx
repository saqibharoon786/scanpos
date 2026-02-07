import React from "react"
import type { Metadata } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'

import './globals.css'

const _geist = Geist({ subsets: ['latin'] })
const _geistMono = Geist_Mono({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'ScanPoint - Modern POS System | Fast Barcode Scanning & Inventory Management',
  description: 'ScanPoint is a modern point-of-sale system with fast barcode scanning, real-time inventory tracking, and comprehensive analytics. Perfect for retail businesses.',
  generator: 'v0.app',
  keywords: 'POS system, point of sale, barcode scanner, inventory management, retail',
  openGraph: {
    title: 'ScanPoint - Modern POS System',
    description: 'Fast barcode scanning, real-time inventory, and comprehensive reporting for retail',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className="font-sans antialiased">{children}</body>
    </html>
  )
}
