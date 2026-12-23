import { useEffect, useRef } from 'react';
import { ArrowIcon } from '../../components/Icons';
import { Reveal } from '../../components/Reveal';
import { useIsMobile, useReducedMotion } from '../../hooks/useMediaQuery';
import { saltTypes } from '../../mocks/content';
import crystals from '../../assets/images/salt-crystals.jpg';
import styles from './SaltTypes.module.scss';

/** Лёгкий параллакс фона при прокрутке. */
function useParallax<T extends HTMLElement>(strength = 0.18, enabled = true) {
  const ref = useRef<T>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || !enabled) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      const rect = el.parentElement!.getBoundingClientRect();
      const center = rect.top + rect.height / 2 - window.innerHeight / 2;
      el.style.transform = `translate3d(0, ${(-center * strength).toFixed(1)}px, 0) scale(1.25)`;
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [strength, enabled]);
  return ref;
}

export function SaltTypes() {
  const isMobile = useIsMobile();
  const reducedMotion = useReducedMotion();
  const bgRef = useParallax<HTMLImageElement>(0.18, !isMobile && !reducedMotion);

  return (
    <section className={styles.types}>
      {!isMobile && (
        <>
          <img ref={bgRef} className={styles.bg} src={crystals} alt="" loading="lazy" decoding="async" />
          <div className={styles.shade} />
        </>
      )}
      <div className={styles.inner}>
        <Reveal className={styles.head}>
          <span className={styles.cap}>Узнайте свою соль</span>
          <h2 className={styles.title}>Три вида — три задачи на кухне</h2>
        </Reveal>
        <div className={styles.list}>
          {saltTypes.map((t, i) => (
            <Reveal key={t.id} delay={120 + i * 110}>
              <a href={t.href} className={styles.pill}>
                <b>{t.title}</b>
                <span>{t.usage}</span>
                <i>
                  <ArrowIcon />
                </i>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
