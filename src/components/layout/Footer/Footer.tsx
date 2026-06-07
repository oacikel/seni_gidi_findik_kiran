import { Link } from 'react-router-dom'
import styles from './Footer.module.css'

export const Footer = () => (
  <footer className={styles.footer}>
    <div className={styles.left}>
      <span className={styles.brand}>MAVİ fındık ezmesi</span>
      <span className={styles.address}>Zühtüpaşa Mh. Hasan Amir Sk. 1S/1C Kadıköy</span>
      <a href="https://instagram.com/mavi.findikezmesi" className={styles.social} target="_blank" rel="noopener noreferrer">
        @mavi.findikezmesi
      </a>
    </div>
    <nav className={styles.links}>
      <Link to="/blog" className={styles.link}>Blog</Link>
      <Link to="/#urunler" className={styles.link}>Ürünler</Link>
      <Link to="/#hakkimizda" className={styles.link}>Hakkımızda</Link>
    </nav>
  </footer>
)
