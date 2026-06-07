import { AnimatePresence, motion } from 'framer-motion'
import { useAppDispatch } from '../../hooks/useAppDispatch'
import { useAppSelector } from '../../hooks/useAppSelector'
import { closeCart, removeItem, updateQuantity } from '../../features/cart/cartSlice'
import { selectCartItems, selectCartOpen, selectCartTotal } from '../../features/cart/cartSelectors'
import { formatPrice } from '../../utils/formatPrice'
import { Button } from '../ui/Button/Button'
import styles from './CartDrawer.module.css'

export const CartDrawer = () => {
  const dispatch = useAppDispatch()
  const open = useAppSelector(selectCartOpen)
  const items = useAppSelector(selectCartItems)
  const total = useAppSelector(selectCartTotal)

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            className={styles.overlay}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => dispatch(closeCart())}
          />
          <motion.div
            className={styles.drawer}
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className={styles.header}>
              <h2 className={styles.title}>Sepet</h2>
              <button className={styles.closeBtn} onClick={() => dispatch(closeCart())} aria-label="Kapat">
                ×
              </button>
            </div>

            {items.length === 0 ? (
              <div className={styles.empty}>Sepetiniz boş</div>
            ) : (
              <div className={styles.items}>
                {items.map(item => (
                  <div key={item.productId} className={styles.item}>
                    {item.imageUrl
                      ? <img src={item.imageUrl} alt={item.name} className={styles.itemImage} />
                      : <div className={styles.itemImagePlaceholder} />}
                    <div>
                      <div className={styles.itemName}>{item.name}</div>
                      <div className={styles.itemPrice}>{formatPrice(item.price)}</div>
                    </div>
                    <div className={styles.itemActions}>
                      <div className={styles.qtyControl}>
                        <button
                          className={styles.qtyBtn}
                          onClick={() => item.quantity > 1
                            ? dispatch(updateQuantity({ productId: item.productId, quantity: item.quantity - 1 }))
                            : dispatch(removeItem(item.productId))}
                        >
                          −
                        </button>
                        <span>{item.quantity}</span>
                        <button
                          className={styles.qtyBtn}
                          onClick={() => dispatch(updateQuantity({ productId: item.productId, quantity: item.quantity + 1 }))}
                        >
                          +
                        </button>
                      </div>
                      <button className={styles.removeBtn} onClick={() => dispatch(removeItem(item.productId))}>
                        Kaldır
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {items.length > 0 && (
              <div className={styles.footer}>
                <div className={styles.total}>
                  <span>Toplam</span>
                  <span>{formatPrice(total)}</span>
                </div>
                <Button variant="primary" className={styles.checkoutBtn}>
                  Ödemeye Geç
                </Button>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
