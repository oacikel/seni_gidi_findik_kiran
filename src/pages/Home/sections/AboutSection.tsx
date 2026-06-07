import { motion } from 'framer-motion'
import { PageWrapper } from '../../../components/layout/PageWrapper/PageWrapper'
import { Badge } from '../../../components/ui/Badge/Badge'
import aboutImg from '../../../assets/images/about.jpg'
import styles from '../Home.module.css'

export const AboutSection = () => (
  <section id="hakkimizda" className={styles.section}>
    <PageWrapper>
      <div className={styles.aboutGrid}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        >
          <h2 className={styles.sectionHeading}>Hakkımızda</h2>
          <p className={styles.body}>
            Yeryüzüne değer veren fındık üreticileriyle dayanışma içinde, tarım zehirsiz
            fındıklardan üretiyor ve sadece organik hurmayla tatlandırıyoruz.
          </p>
          <p className={styles.body}>
            Niyetimiz kırsaldaki temiz üretimin aracısız şekilde şehirle buluşmasıdır.
            Katkı, koruyucu, ilave şeker içermez — sağlıklı, besleyici ve lezzetli.
          </p>
          <div className={styles.badges}>
            <Badge label="Vegan" variant="vegan" />
            <Badge label="Ekolojik" variant="eco" />
          </div>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className={styles.aboutImageWrapper}
        >
          <img src={aboutImg} alt="MAVİ fındık ezmesi" className={styles.aboutImage} />
        </motion.div>
      </div>
    </PageWrapper>
  </section>
)
