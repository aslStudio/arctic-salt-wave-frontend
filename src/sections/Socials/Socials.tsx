import { PinterestIcon, TelegramIcon, VkIcon } from '../../components/Icons';
import { Reveal } from '../../components/Reveal';
import { socials } from '../../mocks/content';
import type { SocialLink } from '../../types';
import styles from './Socials.module.scss';

const icons: Record<SocialLink['id'], typeof VkIcon> = {
  vk: VkIcon,
  telegram: TelegramIcon,
  pinterest: PinterestIcon,
};

export function Socials() {
  return (
    <section className={styles.socials}>
      <Reveal>
        <span className={styles.cap}>Соцсети</span>
        <h2 className={styles.title}>Будьте на связи</h2>
      </Reveal>
      <Reveal className={styles.list} delay={120}>
        {socials.map((s) => {
          const Icon = icons[s.id];
          return (
            <a key={s.id} href={s.href} className={styles.link} target="_blank" rel="noreferrer">
              <Icon className={styles.icon} />
              {s.label}
            </a>
          );
        })}
      </Reveal>
    </section>
  );
}
