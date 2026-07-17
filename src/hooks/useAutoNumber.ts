import { useState, useEffect } from 'react'
import { dbQuery } from '../lib/db'
import { generateReceiptNumber, todayStr } from '../lib/utils'

export function useAutoNumber(prefix: string, model: string) {
  const [number, setNumber] = useState<string>('')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let mounted = true
    dbQuery<number>(model, 'count', {}).then(count => {
      if (mounted) {
        setNumber(generateReceiptNumber(prefix, count))
        setLoading(false)
      }
    }).catch(() => {
      if (mounted) {
        setNumber(generateReceiptNumber(prefix, Math.floor(Math.random() * 9999)))
        setLoading(false)
      }
    })
    return () => { mounted = false }
  }, [prefix, model])

  return { number, loading }
}
