import { createSlice, PayloadAction } from '@reduxjs/toolkit'
import { Product } from '../../types/product'

interface ProductsState {
  items: Product[]
  status: 'idle' | 'loading' | 'succeeded' | 'failed'
  error: string | null
}

const initialState: ProductsState = {
  items: [],
  status: 'idle',
  error: null,
}

const productsSlice = createSlice({
  name: 'products',
  initialState,
  reducers: {
    fetchProductsRequest(state) {
      state.status = 'loading'
      state.error = null
    },
    fetchProductsSuccess(state, action: PayloadAction<Product[]>) {
      state.status = 'succeeded'
      state.items = action.payload
    },
    fetchProductsFailure(state, action: PayloadAction<string>) {
      state.status = 'failed'
      state.error = action.payload
    },
  },
})

export const { fetchProductsRequest, fetchProductsSuccess, fetchProductsFailure } =
  productsSlice.actions

export default productsSlice.reducer
