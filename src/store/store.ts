import { configureStore } from '@reduxjs/toolkit'
import createSagaMiddleware from 'redux-saga'
import rootReducer from './rootReducer'
import rootSaga from './rootSaga'

const sagaMiddleware = createSagaMiddleware()

export const store = configureStore({
  reducer: rootReducer,
  middleware: getDefault =>
    getDefault({ thunk: false, serializableCheck: false }).concat(sagaMiddleware),
})

sagaMiddleware.run(rootSaga)

const CART_KEY = 'sgfk_cart'
store.subscribe(() => {
  const { cart } = store.getState()
  try {
    localStorage.setItem(CART_KEY, JSON.stringify(cart.items))
  } catch {}
})

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch
