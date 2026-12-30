'use client';

import { useEffect, useRef, useState } from 'react';
import { usePress } from './usePress';

export default function CopyButton({ value, label, className }: { value: string; label: string; className?: string }) {
  const { text } = usePress();
  const [status, setStatus] = useState<'copy' | 'copied' | 'copyFailed'>('copy');
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(value);
      setStatus('copied');
    } catch {
      setStatus('copyFailed');
    }
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setStatus('copy'), 2000);
  };

  return (
    <button type="button" onClick={copy} className={className} aria-label={`${text.copy}: ${label}`}>
      <span aria-live="polite">{text[status]}</span>
    </button>
  );
}
