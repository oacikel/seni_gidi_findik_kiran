import { all } from 'redux-saga/effects'
import { productsSaga } from '../features/products/productsSagas'
import { blogSaga } from '../features/blog/blogSagas'

export default function* rootSaga() {
  yield all([productsSaga(), blogSaga()])
}
