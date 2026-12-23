import type { CSSProperties, ReactNode } from 'react';
import styles from './Marquee.module.scss';

interface Props {
  /** Секунд на один полный цикл. */
  duration?: number;
  gap?: number;
  className?: string;
  children: ReactNode;
}

/** Бесконечная лента: контент дублируется, трек сдвигается на -50%. Пауза при наведении. */
export function Marquee({ duration = 50, gap = 18, className, children }: Props) {
  return (
    <div className={[styles.marquee, className].filter(Boolean).join(' ')}>
      <div className={styles.track} style={{ '--duration': `${duration}s`, '--gap': `${gap}px` } as CSSProperties}>
        <div className={styles.group}>{children}</div>
        <div className={styles.group} aria-hidden="true">
          {children}
        </div>
      </div>
    </div>
  );
}
