import { put, takeLatest } from 'redux-saga/effects'
import { BlogPost } from '../../types/blog'
import {
  fetchPostsRequest,
  fetchPostsSuccess,
  fetchPostsFailure,
  fetchPostRequest,
  fetchPostSuccess,
  fetchPostFailure,
} from './blogSlice'
import { PayloadAction } from '@reduxjs/toolkit'

const MOCK_POSTS: BlogPost[] = [
  {
    slug: 'findik-nasil-uretilir',
    title: 'Fındık Nasıl Üretilir?',
    date: '2024-10-12',
    excerpt: 'Karadeniz\'in bereketli topraklarından sofralarınıza uzanan fındık yolculuğu.',
    content: `# Fındık Nasıl Üretilir?

Karadeniz bölgesi, dünyanın en kaliteli fındıklarının yetiştiği topraklara ev sahipliği yapar. Hasat, Ağustos sonundan Eylül'e uzanan süreçte elle yapılır.

## Hasat Süreci

Fındıklar dallardan değil, yerden toplanır. Olgunlaşıp düşen meyveler, tülbentle toplanır ve havalandırılır.

## Kavurma

Geleneksel yöntemle, odun ateşi üzerinde, sürekli karıştırılarak kavrulur. Bu yöntem eşit ısı dağılımı sağlar ve fındığın doğal yağlarını korur.`,
    coverUrl: '',
    tags: ['üretim', 'fındık'],
  },
  {
    slug: 'vegan-beslenme-ve-findik',
    title: 'Vegan Beslenme ve Fındık',
    date: '2024-11-03',
    excerpt: 'Bitki bazlı beslenmenin olmazsa olmazı fındık, protein ve sağlıklı yağ deposu.',
    content: `# Vegan Beslenme ve Fındık

Fındık, vegan diyetlerde kritik bir protein ve sağlıklı yağ kaynağıdır. 100 gramında 15g protein bulunur.

## Neden Fındık Ezmesi?

Hayvansal ürün içermez. Gluten yoktur. Omega-3 yağ asitleri açısından zengindir.`,
    coverUrl: '',
    tags: ['vegan', 'sağlık'],
  },
]

function* fetchPostsWorker() {
  try {
    yield new Promise(resolve => setTimeout(resolve, 300))
    yield put(fetchPostsSuccess(MOCK_POSTS))
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Bilinmeyen hata'
    yield put(fetchPostsFailure(message))
  }
}

function* fetchPostWorker(action: PayloadAction<string>) {
  try {
    yield new Promise(resolve => setTimeout(resolve, 200))
    const post = MOCK_POSTS.find(p => p.slug === action.payload)
    if (post) {
      yield put(fetchPostSuccess(post))
    } else {
      yield put(fetchPostFailure('Yazı bulunamadı'))
    }
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Bilinmeyen hata'
    yield put(fetchPostFailure(message))
  }
}

export function* blogSaga() {
  yield takeLatest(fetchPostsRequest.type, fetchPostsWorker)
  yield takeLatest(fetchPostRequest.type, fetchPostWorker)
}
