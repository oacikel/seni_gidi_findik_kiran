import { put, takeLatest } from 'redux-saga/effects'
import { Product } from '../../types/product'
import {
  fetchProductsRequest,
  fetchProductsSuccess,
  fetchProductsFailure,
} from './productsSlice'

import ezmeImg from '../../assets/images/product-ezme.jpg'
import findikImg from '../../assets/images/product-findik.jpg'

const MOCK_PRODUCTS: Product[] = [
  {
    id: '1',
    slug: 'mavi-findik-ezmesi-hurmali',
    name: 'MAVİ Fındık Ezmesi — Hurmalı',
    description: 'Tarım zehirsiz Karadeniz fındığı, organik hurmayla tatlandırılmış. Katkısız, koruyucusuz, şeker ilavesiz.',
    price: 180,
    imageUrl: ezmeImg,
    badgeLabel: 'Vegan',
    tags: ['vegan', 'eko', 'gluten-free'],
  },
  {
    id: '2',
    slug: 'kavrulmus-findik',
    name: 'Kavrulmuş Fındık',
    description: 'Tarım zehirsiz, geleneksel yöntemle kavrulmuş Karadeniz fındığı.',
    price: 120,
    imageUrl: findikImg,
    badgeLabel: 'Ekolojik',
    tags: ['eko'],
  },
]

function* fetchProductsWorker() {
  try {
    yield new Promise(resolve => setTimeout(resolve, 400))
    yield put(fetchProductsSuccess(MOCK_PRODUCTS))
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Bilinmeyen hata'
    yield put(fetchProductsFailure(message))
  }
}

export function* productsSaga() {
  yield takeLatest(fetchProductsRequest.type, fetchProductsWorker)
}
