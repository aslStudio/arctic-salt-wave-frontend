import { useEffect, useLayoutEffect, useMemo, useRef, useState, type CSSProperties } from 'react';
import { Button } from '../../components/Button';
import { ProductCard } from '../../components/ProductCard';
import { Reveal } from '../../components/Reveal';
import { useIsMobile } from '../../hooks/useMediaQuery';
import { api } from '../../services/api';
import type { Category, CategoryId, Product } from '../../types';
import styles from './Catalog.module.scss';

const MOBILE_LIMIT = 4;

export function Catalog() {
  const isMobile = useIsMobile();
  const [categories, setCategories] = useState<Category[]>([]);
  const [products, setProducts] = useState<Product[] | null>(null);
  const [active, setActive] = useState<CategoryId>('all');
  const [expanded, setExpanded] = useState(false);

  useEffect(() => {
    let alive = true;
    api.getCategories().then((c) => alive && setCategories(c));
    api.getProducts().then((p) => alive && setProducts(p));
    return () => {
      alive = false;
    };
  }, []);

  const filtered = useMemo(
    () => (products ?? []).filter((p) => active === 'all' || p.category === active),
    [products, active],
  );
  const visible = isMobile && !expanded ? filtered.slice(0, MOBILE_LIMIT) : filtered;
  const canExpand = isMobile && !expanded && filtered.length > MOBILE_LIMIT;

  /* скользящая «таблетка» под активной вкладкой */
  const tabsRef = useRef<HTMLDivElement>(null);
  const [pill, setPill] = useState<CSSProperties>({ opacity: 0 });
  useLayoutEffect(() => {
    const update = () => {
      const el = tabsRef.current?.querySelector<HTMLButtonElement>('[aria-selected="true"]');
      if (!el) return;
      setPill({ opacity: 1, width: el.offsetWidth, height: el.offsetHeight, transform: `translate(${el.offsetLeft}px, ${el.offsetTop}px)` });
    };
    update();
    document.fonts?.ready.then(update);
    window.addEventListener('resize', update);
    return () => window.removeEventListener('resize', update);
  }, [active, categories, isMobile]);

  const selectTab = (id: CategoryId, el: HTMLButtonElement) => {
    setActive(id);
    setExpanded(false);
    el.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
  };

  return (
    <section className={styles.catalog} id="catalog">
      <Reveal>
        <span className={styles.cap}>Каталог</span>
        <h2 className={styles.title}>Соль, какой её сварило море</h2>
      </Reveal>

      <div className={styles.tabsWrap}>
        <div className={styles.tabs} role="tablist" aria-label="Категории" ref={tabsRef}>
          <span className={styles.pill} style={pill} aria-hidden="true" />
          {categories.map((c) => (
            <button
              key={c.id}
              type="button"
              role="tab"
              aria-selected={c.id === active}
              aria-controls="catalog-grid"
              className={[styles.tab, c.id === active && styles.tabActive].filter(Boolean).join(' ')}
              onClick={(e) => selectTab(c.id, e.currentTarget)}
            >
              {c.label}
            </button>
          ))}
        </div>
      </div>

      <div id="catalog-grid" className={styles.grid} role="tabpanel" aria-busy={!products}>
        {!products &&
          Array.from({ length: isMobile ? MOBILE_LIMIT : 8 }, (_, i) => (
            <div key={i} className={styles.skeleton} aria-hidden="true">
              <div />
              <span />
              <span />
            </div>
          ))}

        {products &&
          visible.map((p, i) => (
            <div key={`${active}-${p.id}`} className={styles.item} style={{ '--i': i % 4 } as CSSProperties}>
              <ProductCard product={p} />
            </div>
          ))}

        {products && filtered.length === 0 && (
          <p className={styles.empty}>Соляной цветок появится с новым урожаем — оставьте e-mail внизу страницы, и мы напишем.</p>
        )}
      </div>

      <div className={styles.more}>
        {canExpand ? (
          <Button variant="filled" size="block" onClick={() => setExpanded(true)}>
            Смотреть весь каталог
          </Button>
        ) : (
          <Button href="#catalog" variant="filled" size={isMobile ? 'block' : 'md'} className={styles.moreBtn}>
            Смотреть весь каталог
          </Button>
        )}
      </div>
    </section>
  );
}
