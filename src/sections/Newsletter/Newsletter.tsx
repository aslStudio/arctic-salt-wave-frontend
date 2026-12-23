import { useState, type FormEvent } from 'react';
import { Button } from '../../components/Button';
import { Reveal } from '../../components/Reveal';
import { useIsMobile } from '../../hooks/useMediaQuery';
import { api } from '../../services/api';
import styles from './Newsletter.module.scss';

export function Newsletter() {
  const isMobile = useIsMobile();
  const [email, setEmail] = useState('');
  const [state, setState] = useState<'idle' | 'error' | 'sending' | 'done'>('idle');

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!/^\S+@\S+\.\S+$/.test(email)) {
      setState('error');
      return;
    }
    setState('sending');
    await api.subscribe(email);
    setState('done');
  };

  return (
    <section className={styles.newsletter}>
      <Reveal as="h2" className={styles.title}>
        Узнавайте <b>первыми</b>
      </Reveal>
      <Reveal delay={120}>
        {state === 'done' ? (
          <p className={styles.done} role="status">
            Готово! Первое письмо придёт на {email}.
          </p>
        ) : (
          <form className={styles.form} onSubmit={onSubmit} noValidate>
            <label className="visually-hidden" htmlFor="newsletter-email">
              Ваш e-mail
            </label>
            <input
              id="newsletter-email"
              className={[styles.input, state === 'error' && styles.invalid].filter(Boolean).join(' ')}
              type="email"
              placeholder="Ваш e-mail"
              autoComplete="email"
              value={email}
              aria-invalid={state === 'error'}
              onChange={(e) => {
                setEmail(e.target.value);
                if (state === 'error') setState('idle');
              }}
            />
            <Button type="submit" variant="light" disabled={state === 'sending'} className={styles.submit}>
              {state === 'sending' ? '…' : isMobile ? 'OK' : 'Подписаться'}
            </Button>
          </form>
        )}
        <p className={styles.note}>
          {state === 'error' ? 'Проверьте адрес — кажется, в нём опечатка' : 'Раз в месяц: новые купажи, рецепты и дегустации'}
        </p>
      </Reveal>
    </section>
  );
}
