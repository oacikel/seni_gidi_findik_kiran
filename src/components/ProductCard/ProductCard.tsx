import { Product } from '../../types/product'
import { formatPrice } from '../../utils/formatPrice'
import { Badge } from '../ui/Badge/Badge'
import styles from './ProductCard.module.css'

interface ProductCardProps {
  product: Product
}

export const ProductCard = ({ product }: ProductCardProps) => (
  <article className={styles.card}>
    <div className={styles.imageWrapper}>
      {product.imageUrl ? (
        <img src={product.imageUrl} alt={product.name} className={styles.image} loading="lazy" />
      ) : (
        <div className={styles.imagePlaceholder}>Fotoğraf</div>
      )}
    </div>
    {product.badgeLabel && (
      <div className={styles.badge}>
        <Badge
          label={product.badgeLabel}
          variant={product.badgeLabel === 'Vegan' ? 'vegan' : product.badgeLabel === 'Yeni' ? 'new' : 'eco'}
        />
      </div>
    )}
    <div className={styles.meta}>
      <h3 className={styles.name}>{product.name}</h3>
      <span className={styles.price}>{formatPrice(product.price)}</span>
    </div>
    <p className={styles.desc}>{product.description}</p>
  </article>
)
