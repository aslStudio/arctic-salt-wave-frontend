import { useState, type ChangeEvent, type FormEvent } from 'react';
import { Button } from '../../components/Button';
import { Field } from '../../components/Field';
import { CheckIcon } from '../../components/Icons';
import { Reveal } from '../../components/Reveal';
import { api } from '../../services/api';
import expert from '../../assets/images/expert.jpg';
import styles from './Consultation.module.scss';

type Values = { name: string; email: string; phone: string; question: string; agree: boolean };
type Errors = Partial<Record<keyof Values, string>>;

const EMPTY: Values = { name: '', email: '', phone: '', question: '', agree: false };

/** Маска +7 (___) ___-__-__ */
function formatPhone(raw: string) {
  let d = raw.replace(/\D/g, '');
  if (d.startsWith('7') || d.startsWith('8')) d = d.slice(1);
  d = d.slice(0, 10);
  if (!d) return '';
  const p = [d.slice(0, 3), d.slice(3, 6), d.slice(6, 8), d.slice(8, 10)];
  let out = `+7 (${p[0]}`;
  if (d.length >= 3) out += ')';
  if (p[1]) out += ` ${p[1]}`;
  if (p[2]) out += `-${p[2]}`;
  if (p[3]) out += `-${p[3]}`;
  return out;
}

function validate(v: Values): Errors {
  const e: Errors = {};
  if (!v.name.trim()) e.name = 'Как к вам обращаться?';
  if (!/^\S+@\S+\.\S+$/.test(v.email)) e.email = 'Проверьте e-mail';
  if (v.phone && v.phone.replace(/\D/g, '').length < 11) e.phone = 'Номер неполный';
  if (v.question.trim().length < 5) e.question = 'Опишите вопрос чуть подробнее';
  if (!v.agree) e.agree = 'Нужно согласие';
  return e;
}

export function Consultation() {
  const [values, setValues] = useState<Values>(EMPTY);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent'>('idle');

  const set =
    (key: keyof Values) =>
    (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      const value =
        key === 'agree'
          ? (e.target as HTMLInputElement).checked
          : key === 'phone'
            ? formatPhone(e.target.value)
            : e.target.value;
      setValues((v) => ({ ...v, [key]: value }));
      if (errors[key]) setErrors((er) => ({ ...er, [key]: undefined }));
    };

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const found = validate(values);
    setErrors(found);
    if (Object.keys(found).length) return;
    setStatus('sending');
    await api.sendConsultation({
      name: values.name,
      email: values.email,
      phone: values.phone || undefined,
      question: values.question,
    });
    setStatus('sent');
  };

  return (
    <section className={styles.cons} id="consultation">
      <Reveal className={styles.expert}>
        <div className={styles.photo}>
          <img src={expert} alt="Эксперт Соли Русского Севера" loading="lazy" decoding="async" />
        </div>
        <div className={styles.expertText}>
          <b>Эксперт Соли Русского Севера</b>
          <span>Нутрициолог, консультант по питанию</span>
        </div>
      </Reveal>

      <Reveal className={styles.body} delay={120}>
        <span className={styles.cap}>Консультация</span>
        <h2 className={styles.title}>
          Личная консультация по&nbsp;подбору соли <b>для вас</b>
        </h2>
        <p className={styles.lead}>
          Опишите вопрос о соли и питании — эксперт ответит в течение <b>48 часов</b>.
        </p>

        {status === 'sent' ? (
          <div className={styles.success} role="status">
            <i>
              <CheckIcon width={22} height={22} />
            </i>
            <div>
              <b>Вопрос отправлен</b>
              <p>
                Спасибо, {values.name.trim()}! Ответ придёт на {values.email}.
              </p>
              <button
                type="button"
                className={styles.again}
                onClick={() => {
                  setValues(EMPTY);
                  setStatus('idle');
                }}
              >
                Задать ещё вопрос
              </button>
            </div>
          </div>
        ) : (
          <form className={styles.form} onSubmit={onSubmit} noValidate>
            <div className={styles.row}>
              <Field label="Имя" placeholder="Анна" autoComplete="name" value={values.name} onChange={set('name')} error={errors.name} />
              <Field
                label="E-mail"
                type="email"
                placeholder="name@mail.ru"
                autoComplete="email"
                value={values.email}
                onChange={set('email')}
                error={errors.email}
              />
            </div>
            <Field
              className={styles.phone}
              label="Телефон"
              type="tel"
              inputMode="tel"
              placeholder="+7 (___) ___-__-__ (необязательно)"
              autoComplete="tel"
              value={values.phone}
              onChange={set('phone')}
              error={errors.phone}
            />
            <Field
              multiline
              label="Ваш вопрос"
              placeholder="Какую соль выбрать для засолки рыбы?"
              value={values.question}
              onChange={set('question')}
              error={errors.question}
            />
            <label className={[styles.check, errors.agree && styles.checkInvalid].filter(Boolean).join(' ')}>
              <input type="checkbox" checked={values.agree} onChange={set('agree')} />
              <i aria-hidden="true">
                <CheckIcon />
              </i>
              Согласен на обработку персональных данных
            </label>
            <Button type="submit" variant="filled" className={styles.submit} disabled={status === 'sending'}>
              {status === 'sending' ? 'Отправляем…' : 'Отправить вопрос'}
            </Button>
          </form>
        )}
      </Reveal>
    </section>
  );
}
