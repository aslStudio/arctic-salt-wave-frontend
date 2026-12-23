import { Button } from '../../components/Button';
import { Marquee } from '../../components/Marquee';
import { Reveal } from '../../components/Reveal';
import { partners } from '../../mocks/content';
import styles from './Partners.module.scss';

export function Partners() {
  return (
    <section className={styles.partners}>
      <Reveal>
        <span className={styles.cap}>Наши партнёры</span>
        <h2 className={styles.title}>Нам доверяют</h2>
      </Reveal>
      <Marquee className={styles.marquee} duration={50}>
        {partners.map((p) => (
          <div key={p.id} className={styles.tile}>
            <img src={p.logo} alt={p.name} loading="lazy" decoding="async" />
          </div>
        ))}
      </Marquee>
      <Button href="#consultation" size="sm">
        Стать партнёром
      </Button>
    </section>
  );
}
