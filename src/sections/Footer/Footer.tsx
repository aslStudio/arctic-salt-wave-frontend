import { contacts, footerColumns, legalLinks, socials } from '../../mocks/content';
import styles from './Footer.module.scss';

export function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.brandCol}>
        <div className={styles.brand}>Соль Русского Севера</div>
        <div className={styles.legal}>
          {legalLinks.map((l) => (
            <a key={l.label} href={l.href}>
              {l.label}
            </a>
          ))}
        </div>
        <div className={styles.mContacts}>
          <a href={contacts.phoneHref}>{contacts.phone}</a> · <a href={`mailto:${contacts.email}`}>{contacts.email}</a>
        </div>
      </div>

      {footerColumns.map((col) => (
        <div key={col.title} className={styles.col}>
          <h4>{col.title}</h4>
          {col.links.map((l) => (
            <a key={l.label} href={l.href}>
              {l.label}
            </a>
          ))}
        </div>
      ))}

      <div className={styles.col}>
        <h4>Контакты</h4>
        <a href={contacts.phoneHref}>{contacts.phone}</a>
        <a href={`mailto:${contacts.email}`}>{contacts.email}</a>
        <span>{contacts.hours}</span>
      </div>

      <div className={styles.copy}>
        <span>© 2026 Соль Русского Севера · Сделано в Карелии</span>
        <span className={styles.socials}>
          {socials.map((s, i) => (
            <span key={s.id}>
              {i > 0 && ' · '}
              <a href={s.href} target="_blank" rel="noreferrer">
                {s.label}
              </a>
            </span>
          ))}
        </span>
      </div>
    </footer>
  );
}
