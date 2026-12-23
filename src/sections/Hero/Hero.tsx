import { Button } from '../../components/Button';
import { heroDesktopPath, heroMobilePath, WaveRibbon } from '../../components/WaveRibbon';
import { useIsMobile } from '../../hooks/useMediaQuery';
import { heroRibbon } from '../../mocks/content';
import heroImage from '../../assets/images/products/natural.jpg';
import badge from '../../assets/images/badge.png';
import styles from './Hero.module.scss';

function Sticker({ className }: { className?: string }) {
  return (
    <div className={[styles.sticker, className].filter(Boolean).join(' ')}>
      <img src={badge} alt="" width={42} height={42} />
      <span>
        Единственная солеварня
        <br />в России
      </span>
    </div>
  );
}

export function Hero() {
  const isMobile = useIsMobile();

  if (isMobile) {
    return (
      <>
        <section className={styles.mHero} id="top">
          <img className={styles.mPhoto} src={heroImage} alt="Натуральная морская соль" fetchPriority="high" />
          <div className={styles.mShade} />
          <h1 className={styles.mTitle}>
            Соль, сваренная по технологии <b>XVI века</b>
          </h1>
          <WaveRibbon
            className={styles.mWave}
            items={heroRibbon}
            height={200}
            buildPath={heroMobilePath}
            strokeWidth={32}
            fontSize={10}
            letterSpacing={2.6}
            speed={19}
            scrollFactor={0.25}
          />
        </section>
        <section className={styles.mCta}>
          <Button href="#catalog" variant="filled" size="block">
            Перейти в каталог
          </Button>
          <Sticker className={styles.mSticker} />
        </section>
      </>
    );
  }

  return (
    <section className={styles.hero} id="top">
      <div className={styles.photo}>
        <img src={heroImage} alt="Натуральная морская соль" fetchPriority="high" />
      </div>
      <div className={styles.text}>
        <span className={styles.cap}>Чупа · Карелия · Белое море</span>
        <h1 className={styles.title}>
          <span className={styles.line}>Соль, сваренная</span>
          <span className={styles.line}>по технологии</span>
          <span className={styles.line}>
            <b>XVI века</b>
          </span>
        </h1>
        <p className={styles.lead}>Выпариваем воду Белого моря вручную — без консервантов, антислёживателей и отбеливателей.</p>
        <div className={styles.actions}>
          <Button href="#catalog">Перейти в каталог</Button>
          <Sticker />
        </div>
      </div>
      <WaveRibbon
        className={styles.wave}
        items={heroRibbon}
        height={260}
        buildPath={heroDesktopPath}
        strokeWidth={54}
        fontSize={17}
        letterSpacing={4}
        speed={29}
        scrollFactor={0.35}
      />
    </section>
  );
}
