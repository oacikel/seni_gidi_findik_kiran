import { useRef, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Button } from '../ui/Button/Button'
import styles from './HeroVideo.module.css'

interface HeroVideoCta {
  label: string
  href: string
}

interface HeroVideoProps {
  src: string
  posterSrc?: string
  heading: string
  subheading?: string
  cta?: HeroVideoCta
}

export const HeroVideo = ({ src, posterSrc, heading, subheading, cta }: HeroVideoProps) => {
  const videoRef = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    const nav = navigator as Navigator & { connection?: { saveData?: boolean } }
    if (nav.connection?.saveData) return
    videoRef.current?.play().catch(() => {})
  }, [])

  return (
    <section className={styles.hero}>
      <div className={styles.videoLayer}>
        <video
          ref={videoRef}
          src={src}
          poster={posterSrc}
          muted
          loop
          playsInline
          autoPlay
          preload="metadata"
        />
      </div>
      <div className={styles.blurLayer} />
      <div className={styles.gradientLayer} />
      <div className={styles.content}>
        <motion.h1
          className={styles.heading}
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
        >
          {heading}
        </motion.h1>
        {subheading && (
          <motion.p
            className={styles.subheading}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          >
            {subheading}
          </motion.p>
        )}
        {cta && (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
          >
            <Button href={cta.href} variant="ghost" style={{ color: '#fff', borderColor: 'rgba(255,255,255,0.6)' }}>
              {cta.label}
            </Button>
          </motion.div>
        )}
      </div>
    </section>
  )
}
