import { combineReducers } from '@reduxjs/toolkit'
import cartReducer from '../features/cart/cartSlice'
import productsReducer from '../features/products/productsSlice'
import blogReducer from '../features/blog/blogSlice'

const rootReducer = combineReducers({
  cart: cartReducer,
  products: productsReducer,
  blog: blogReducer,
})

export default rootReducer
