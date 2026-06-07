import { useEffect } from 'react'
import { motion } from 'framer-motion'
import { useAppDispatch } from '../../../hooks/useAppDispatch'
import { useAppSelector } from '../../../hooks/useAppSelector'
import { fetchProductsRequest } from '../../../features/products/productsSlice'
import { selectProducts, selectProductsStatus } from '../../../features/products/productsSelectors'
import { ProductGrid } from '../../../components/ProductGrid/ProductGrid'
import { PageWrapper } from '../../../components/layout/PageWrapper/PageWrapper'
import styles from '../Home.module.css'

export const ProductsSection = () => {
  const dispatch = useAppDispatch()
  const products = useAppSelector(selectProducts)
  const status = useAppSelector(selectProductsStatus)

  useEffect(() => {
    if (status === 'idle') dispatch(fetchProductsRequest())
  }, [dispatch, status])

  return (
    <section id="urunler" className={styles.section}>
      <PageWrapper>
        <motion.h2
          className={styles.sectionHeading}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        >
          Ürünler
        </motion.h2>
        <ProductGrid products={products} isLoading={status === 'loading'} />
      </PageWrapper>
    </section>
  )
}
