import type { Metadata } from 'next';
import PressHub from '@/components/press/PressHub';

const title = 'WINDUP Press';
const description = 'Press kits and press releases for the 2027 games from WINDUP and BITPICK';

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: '/press' },
  openGraph: { title, description, url: '/press', locale: 'en_US', type: 'website' },
};

export default function PressPage() {
  return <PressHub />;
}
