import { useEffect, useState } from 'react';
import { BagIcon, SearchIcon } from '../../components/Icons';
import { useCart } from '../../context/CartContext';
import { navigation } from '../../mocks/content';
import styles from './Header.module.scss';

export function Header() {
  const { count, pulse } = useCart();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <header className={styles.header}>
      <button
        type="button"
        className={[styles.burger, open && styles.burgerOpen].filter(Boolean).join(' ')}
        aria-label={open ? 'Закрыть меню' : 'Открыть меню'}
        aria-expanded={open}
        aria-controls="mobile-menu"
        onClick={() => setOpen((v) => !v)}
      >
        <span />
        <span />
        <span />
      </button>

      <a href="#top" className={styles.brand}>
        Соль Русского Севера
      </a>

      <nav className={styles.nav} aria-label="Основное меню">
        {navigation.map((link) => (
          <a key={link.label} href={link.href} className={styles.navLink}>
            {link.label}
          </a>
        ))}
      </nav>

      <div className={styles.actions}>
        <button type="button" className={styles.icon} aria-label="Поиск">
          <SearchIcon />
        </button>
        <a href="#catalog" className={styles.cart} aria-label={`Корзина, товаров: ${count}`}>
          <BagIcon />
          <span key={pulse} className={pulse ? styles.bump : undefined}>
            {count}
          </span>
        </a>
      </div>

      <div id="mobile-menu" className={[styles.menu, open && styles.menuOpen].filter(Boolean).join(' ')}
        inert={!open}
        aria-hidden={!open}
      >
        <nav aria-label="Мобильное меню">
          {navigation.map((link, i) => (
            <a
              key={link.label}
              href={link.href}
              style={{ transitionDelay: `${80 + i * 60}ms` }}
              onClick={() => setOpen(false)}
            >
              {link.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
