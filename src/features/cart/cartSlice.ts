import { createSlice, PayloadAction } from '@reduxjs/toolkit'
import { CartItem } from '../../types/cart'

interface CartState {
  open: boolean
  items: CartItem[]
}

const STORAGE_KEY = 'sgfk_cart'

const loadFromStorage = (): CartItem[] => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? JSON.parse(raw) : []
  } catch {
    return []
  }
}

const initialState: CartState = {
  open: false,
  items: loadFromStorage(),
}

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    openCart(state) {
      state.open = true
    },
    closeCart(state) {
      state.open = false
    },
    addItem(state, action: PayloadAction<CartItem>) {
      const existing = state.items.find(i => i.productId === action.payload.productId)
      if (existing) {
        existing.quantity += action.payload.quantity
      } else {
        state.items.push(action.payload)
      }
    },
    removeItem(state, action: PayloadAction<string>) {
      state.items = state.items.filter(i => i.productId !== action.payload)
    },
    updateQuantity(state, action: PayloadAction<{ productId: string; quantity: number }>) {
      const item = state.items.find(i => i.productId === action.payload.productId)
      if (item) item.quantity = action.payload.quantity
    },
    clearCart(state) {
      state.items = []
    },
  },
})

export const { openCart, closeCart, addItem, removeItem, updateQuantity, clearCart } =
  cartSlice.actions

export default cartSlice.reducer
