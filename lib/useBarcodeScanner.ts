'use client';

import { useEffect, useRef, useState } from 'react'

interface UseScannerOptions {
  onScan: (barcode: string) => void
  onError?: (error: string) => void
}

/**
 * Custom hook for barcode scanner integration
 * Detects fast barcode input (typical scanner sends barcodes rapidly)
 * Supports both keyboard input and hardware scanner input
 */
export function useBarcodeScanner(options: UseScannerOptions) {
  const { onScan, onError } = options
  const barcodeBuffer = useRef<string>('')
  const timeoutRef = useRef<NodeJS.Timeout>()
  const lastCharTimeRef = useRef<number>(0)

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      // Ignore modifiers and special keys
      if (event.ctrlKey || event.altKey || event.metaKey) {
        return
      }

      // Get the character code
      const charCode = event.which || event.keyCode
      const char = String.fromCharCode(charCode)

      // Track timing between characters (scanners are much faster)
      const currentTime = Date.now()
      const timeSinceLastChar = currentTime - lastCharTimeRef.current
      lastCharTimeRef.current = currentTime

      // Reset buffer if too much time has passed
      if (timeSinceLastChar > 100 && barcodeBuffer.current.length > 0) {
        barcodeBuffer.current = ''
      }

      // Accumulate characters
      if (/[0-9a-zA-Z-]/.test(char)) {
        barcodeBuffer.current += char
        event.preventDefault()
      }

      // Clear existing timeout
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current)
      }

      // Wait for scanner to finish (scanners typically send all chars within 50-100ms)
      timeoutRef.current = setTimeout(() => {
        if (barcodeBuffer.current.length > 0) {
          // Validate barcode (basic check)
          if (barcodeBuffer.current.length >= 8) {
            onScan(barcodeBuffer.current)
          } else if (onError) {
            onError('Invalid barcode format')
          }
          barcodeBuffer.current = ''
        }
      }, 100)
    }

    window.addEventListener('keydown', handleKeyDown)

    return () => {
      window.removeEventListener('keydown', handleKeyDown)
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current)
      }
    }
  }, [onScan, onError])

  return {
    currentBuffer: barcodeBuffer.current,
  }
}

/**
 * Initialize barcode scanner - call this once at app startup
 * Sets up the scanner to work globally
 */
export function initializeBarcodeScanner() {
  // Scanner initialization - hardware scanners typically just send keyboard input
  // This is already handled by the useBarcodeScanner hook
  console.log('[v0] Barcode scanner initialized')
}
