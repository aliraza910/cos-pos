import { useEffect, useRef } from 'react'

export function useBarcodeScanner(onScan: (barcode: string) => void) {
  const bufferRef = useRef<string>('')
  const lastKeyTimeRef = useRef<number>(0)

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const now = Date.now()

      // Reset buffer if too much time has passed (> 100ms)
      if (lastKeyTimeRef.current && now - lastKeyTimeRef.current > 100) {
        bufferRef.current = ''
      }

      lastKeyTimeRef.current = now

      // Enter key triggers scan
      if (e.key === 'Enter') {
        if (bufferRef.current) {
          onScan(bufferRef.current)
          bufferRef.current = ''
        }
        e.preventDefault()
        return
      }

      // Printable characters (excluding special keys)
      if (e.key.length === 1 && !e.ctrlKey && !e.metaKey && !e.altKey) {
        bufferRef.current += e.key
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [onScan])
}
