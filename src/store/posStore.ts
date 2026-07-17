import { create } from 'zustand'

export interface CartItem {
  productId: number
  name: string
  brand?: string
  quantity: number
  unitPrice: number
  discount: number
  lineTotal: number
}

interface POSStore {
  items: CartItem[]
  discount: number
  tax: number
  addItem: (item: CartItem) => void
  updateQuantity: (productId: number, quantity: number) => void
  removeItem: (productId: number) => void
  updateLineDiscount: (productId: number, discount: number) => void
  setDiscount: (discount: number) => void
  setTax: (tax: number) => void
  clearCart: () => void
  getGrandTotal: () => number
}

export const usePOSStore = create<POSStore>((set, get) => ({
  items: [],
  discount: 0,
  tax: 0,

  addItem: (item: CartItem) => {
    set(state => {
      const existing = state.items.find(i => i.productId === item.productId)
      if (existing) {
        return {
          items: state.items.map(i =>
            i.productId === item.productId
              ? { ...i, quantity: i.quantity + item.quantity, lineTotal: (i.quantity + item.quantity) * i.unitPrice - item.discount }
              : i
          )
        }
      }
      return { items: [...state.items, item] }
    })
  },

  updateQuantity: (productId: number, quantity: number) => {
    set(state => ({
      items: state.items
        .map(i => i.productId === productId ? { ...i, quantity, lineTotal: quantity * i.unitPrice - i.discount } : i)
        .filter(i => i.quantity > 0)
    }))
  },

  removeItem: (productId: number) => {
    set(state => ({
      items: state.items.filter(i => i.productId !== productId)
    }))
  },

  updateLineDiscount: (productId: number, discount: number) => {
    set(state => ({
      items: state.items.map(i =>
        i.productId === productId
          ? { ...i, discount, lineTotal: i.quantity * i.unitPrice - discount }
          : i
      )
    }))
  },

  setDiscount: (discount: number) => {
    set({ discount })
  },

  setTax: (tax: number) => {
    set({ tax })
  },

  clearCart: () => {
    set({ items: [], discount: 0, tax: 0 })
  },

  getGrandTotal: () => {
    const state = get()
    const subtotal = state.items.reduce((sum, item) => sum + item.lineTotal, 0)
    return subtotal - state.discount + state.tax
  },
}))
