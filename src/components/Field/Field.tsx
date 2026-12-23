import { useId, type InputHTMLAttributes, type TextareaHTMLAttributes } from 'react';
import styles from './Field.module.scss';

interface Base {
  label: string;
  error?: string;
  className?: string;
}

type InputProps = Base & InputHTMLAttributes<HTMLInputElement> & { multiline?: false };
type TextareaProps = Base & TextareaHTMLAttributes<HTMLTextAreaElement> & { multiline: true };

/** Поле с подписью «в разрыве рамки», как в макете консультации. */
export function Field(props: InputProps | TextareaProps) {
  const { label, error, className, multiline, ...rest } = props;
  const id = useId();
  const errId = `${id}-err`;
  const cls = [styles.field, multiline && styles.multiline, error && styles.invalid, className].filter(Boolean).join(' ');

  return (
    <div className={cls}>
      <label htmlFor={id} className={styles.label}>
        {label}
      </label>
      {multiline ? (
        <textarea
          id={id}
          className={styles.control}
          aria-invalid={!!error}
          aria-describedby={error ? errId : undefined}
          {...(rest as TextareaHTMLAttributes<HTMLTextAreaElement>)}
        />
      ) : (
        <input
          id={id}
          className={styles.control}
          aria-invalid={!!error}
          aria-describedby={error ? errId : undefined}
          {...(rest as InputHTMLAttributes<HTMLInputElement>)}
        />
      )}
      {error && (
        <span id={errId} className={styles.error} role="alert">
          {error}
        </span>
      )}
    </div>
  );
}
