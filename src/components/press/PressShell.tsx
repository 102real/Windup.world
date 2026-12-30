'use client';

import Link from 'next/link';
import LanguageToggle from '@/components/ui/LanguageToggle';
import { PRESS_UPDATED } from '@/data/press';
import styles from './press.module.css';
import { usePress } from './usePress';

export default function PressShell({ children }: { children: React.ReactNode }) {
  const { language, text } = usePress();

  return (
    <div id="top" lang={language} className={styles.shell}>
      <header className={styles.header}>
        <div className={styles.brand}>
          <Link href="/">WINDUP</Link>
          <Link href="/press" className={styles.kicker}>PRESS</Link>
        </div>
        <nav className={styles.nav} aria-label={text.nav.label}>
          <Link href="/press" className={styles.navLink}>{text.nav.all}</Link>
          <a href="#contact" className={styles.navLink}>{text.nav.contact} ↓</a>
          <LanguageToggle englishFirst />
        </nav>
      </header>
      <main className={styles.main}>{children}</main>
      <footer className={styles.footer}>
        <span>© WINDUP. {text.updated} {PRESS_UPDATED}</span>
        <a href="#top">{text.top} ↑</a>
      </footer>
    </div>
  );
}
