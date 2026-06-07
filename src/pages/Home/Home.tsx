import { HeroVideo } from '../../components/HeroVideo/HeroVideo'
import { ProductsSection } from './sections/ProductsSection'
import { AboutSection } from './sections/AboutSection'
import { ValuesSection } from './sections/ValuesSection'
import heroPoster from '../../assets/images/hero-poster.jpg'

export const Home = () => (
  <>
    <HeroVideo
      src=""
      posterSrc={heroPoster}
      heading="MAVİ fındık ezmesi."
      subheading="Tarım zehirsiz fındık, organik hurma. Katkısız, koruyucusuz, ilave şekersiz."
      cta={{ label: 'Ürünleri Keşfet', href: '#urunler' }}
    />
    <ProductsSection />
    <ValuesSection />
    <AboutSection />
  </>
)
