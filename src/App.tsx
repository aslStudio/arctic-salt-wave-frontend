import { CartProvider } from './context/CartContext';
import { useIsMobile } from './hooks/useMediaQuery';
import { Catalog } from './sections/Catalog';
import { Consultation } from './sections/Consultation';
import { Footer } from './sections/Footer';
import { Header } from './sections/Header';
import { Hero } from './sections/Hero';
import { Newsletter } from './sections/Newsletter';
import { Partners } from './sections/Partners';
import { SaltTypes } from './sections/SaltTypes';
import { Socials } from './sections/Socials';
import { Story } from './sections/Story';

export default function App() {
  const isMobile = useIsMobile();

  return (
    <CartProvider>
      <Header />
      <main>
        {/* десктоп 1/2 */}
        <Hero />
        <Catalog />
        <Story />
        {/* десктоп 2/2 */}
        <SaltTypes />
        <Consultation />
        {/* на мобильном макете партнёры идут перед соцсетями */}
        {isMobile ? (
          <>
            <Partners />
            <Socials />
          </>
        ) : (
          <>
            <Socials />
            <Partners />
          </>
        )}
        <Newsletter />
      </main>
      <Footer />
    </CartProvider>
  );
}
