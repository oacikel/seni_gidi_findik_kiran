import { motion } from 'framer-motion'
import { PageWrapper } from '../../../components/layout/PageWrapper/PageWrapper'
import styles from '../Home.module.css'

const VALUES = [
  { label: 'Ekolojik', desc: 'Tarım zehirsiz fındıklardan, doğaya saygılı üretim.' },
  { label: 'Vegan', desc: 'Hayvansal ürün içermez. Organik hurmayla tatlandırılır.' },
  { label: 'Gluten İçermez', desc: 'Katkısız, koruyucusuz, şeker ilavesiz.' },
  { label: 'Yüksek Lif', desc: 'Düşük karbonhidrat, oleik asit, zengin mineral ve E vitamini.' },
]

export const ValuesSection = () => (
  <section className={styles.valuesSection}>
    <PageWrapper>
      <div className={styles.valuesGrid}>
        {VALUES.map((v, i) => (
          <motion.div
            key={v.label}
            className={styles.valueItem}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.6, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] }}
          >
            <span className={styles.valueLabel}>{v.label}</span>
            <p className={styles.valueDesc}>{v.desc}</p>
          </motion.div>
        ))}
      </div>
    </PageWrapper>
  </section>
)
