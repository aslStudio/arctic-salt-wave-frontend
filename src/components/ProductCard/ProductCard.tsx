import { useEffect, useState } from 'react';
import { useCart } from '../../context/CartContext';
import type { Product } from '../../types';
import { CheckIcon } from '../Icons';
import styles from './ProductCard.module.scss';

const formatPrice = (value: number) => `${value.toLocaleString('ru-RU')} ₽`;

export function ProductCard({ product }: { product: Product }) {
  const { add } = useCart();
  const [variantId, setVariantId] = useState(product.variants[0].id);
  const [added, setAdded] = useState(false);
  const variant = product.variants.find((v) => v.id === variantId) ?? product.variants[0];

  useEffect(() => {
    if (!added) return;
    const t = setTimeout(() => setAdded(false), 1600);
    return () => clearTimeout(t);
  }, [added]);

  const handleAdd = () => {
    add(product, variant);
    setAdded(true);
  };

  return (
    <article className={styles.card}>
      <a href="#catalog" className={styles.media} aria-label={product.title}>
        <img className={styles.image} src={product.image} alt={product.title} loading="lazy" decoding="async" />
        {product.hoverImage && (
          <img className={styles.hover} src={product.hoverImage} alt="" loading="lazy" decoding="async" />
        )}
      </a>

      <h3 className={styles.title}>{product.title}</h3>

      <div className={styles.row}>
        <div className={styles.weights} role="radiogroup" aria-label="Фасовка">
          {product.variants.map((v) => (
            <button
              key={v.id}
              type="button"
              role="radio"
              aria-checked={v.id === variantId}
              className={[
                styles.weight,
                v.id === variantId && styles.active,
                product.variants.length === 1 && v.label.length > 5 && styles.wide,
              ]
                .filter(Boolean)
                .join(' ')}
              onClick={() => setVariantId(v.id)}
            >
              {v.label}
            </button>
          ))}
        </div>
        <span className={styles.price} key={variant.price}>
          {formatPrice(variant.price)}
        </span>
      </div>

      <button
        type="button"
        className={[styles.add, added && styles.added].filter(Boolean).join(' ')}
        onClick={handleAdd}
        aria-live="polite"
      >
        <span className={styles.addLabel}>Добавить в корзину</span>
        <span className={styles.addDone}>
          <CheckIcon /> В корзине
        </span>
      </button>
    </article>
  );
}
