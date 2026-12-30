import type { Metadata, Viewport } from 'next';
import PressShell from '@/components/press/PressShell';
import { LanguageProvider } from '@/context/LanguageContext';

export const metadata: Metadata = {
  metadataBase: new URL('https://windup.world'),
};

export const viewport: Viewport = {
  themeColor: '#f8f8f5',
};

// 홈페이지(한국어 기본)와 따로 프레스 페이지만 영어를 기본으로 쓴다
export default function PressLayout({ children }: { children: React.ReactNode }) {
  return (
    <LanguageProvider defaultLanguage="en">
      <PressShell>{children}</PressShell>
    </LanguageProvider>
  );
}
