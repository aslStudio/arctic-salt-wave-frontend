import type { CSSProperties, ElementType, ReactNode } from 'react';
import { useInView } from '../../hooks/useInView';
import styles from './Reveal.module.scss';

interface Props {
  as?: ElementType;
  delay?: number;
  className?: string;
  children: ReactNode;
}

/** Мягкое появление блока снизу при попадании в экран. */
export function Reveal({ as: Tag = 'div', delay = 0, className, children }: Props) {
  const [ref, inView] = useInView<HTMLElement>({ threshold: 0.15 });
  return (
    <Tag
      ref={ref}
      className={[styles.reveal, inView && styles.visible, className].filter(Boolean).join(' ')}
      style={{ '--delay': `${delay}ms` } as CSSProperties}
    >
      {children}
    </Tag>
  );
}
