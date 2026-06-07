import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { cn } from '../../../utils/cn'
import styles from './Header.module.css'

export const Header = () => {
  const location = useLocation()
  const isHome = location.pathname === '/'
  const [scrolled, setScrolled] = useState(!isHome)

  useEffect(() => {
    if (!isHome) {
      setScrolled(true)
      return
    }
    const handler = () => setScrolled(window.scrollY > window.innerHeight * 0.75)
    handler()
    window.addEventListener('scroll', handler, { passive: true })
    return () => window.removeEventListener('scroll', handler)
  }, [isHome])

  return (
    <header className={cn(styles.header, scrolled && styles.scrolled)}>
      <div className={styles.inner}>
        <Link to="/" className={styles.logo}>MAVİ fındık ezmesi</Link>
        <nav className={styles.nav}>
          <a href={isHome ? '#urunler' : '/#urunler'} className={styles.navLink}>Ürünler</a>
          <a href={isHome ? '#hakkimizda' : '/#hakkimizda'} className={styles.navLink}>Hakkımızda</a>
          <Link to="/blog" className={styles.navLink}>Blog</Link>
        </nav>
      </div>
    </header>
  )
}
