import { Product } from '../../types/product'
import { ProductCard } from '../ProductCard/ProductCard'
import styles from './ProductGrid.module.css'

interface ProductGridProps {
  products: Product[]
  isLoading: boolean
}

const SkeletonCard = () => (
  <div className={styles.skeleton}>
    <div className={styles.skeletonImage} />
    <div className={styles.skeletonLine} />
    <div className={`${styles.skeletonLine} ${styles.short}`} />
  </div>
)

export const ProductGrid = ({ products, isLoading }: ProductGridProps) => (
  <div className={styles.grid}>
    {isLoading
      ? Array.from({ length: 3 }).map((_, i) => <SkeletonCard key={i} />)
      : products.map(p => <ProductCard key={p.id} product={p} />)}
  </div>
)
