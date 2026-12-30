import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import PressKit from '@/components/press/PressKit';
import { pressGames, pressImage } from '@/data/press';

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return pressGames.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const game = pressGames.find((g) => g.slug === slug);
  if (!game) return {};

  const title = `${game.name} Press Kit | ${game.studio.name}`;
  const cover = game.images[0];
  return {
    title,
    description: game.short.en,
    alternates: { canonical: `/press/${slug}` },
    openGraph: {
      title,
      description: game.tagline.en,
      url: `/press/${slug}`,
      locale: 'en_US',
      type: 'website',
      images: [{ url: pressImage(game, cover), width: cover.width, height: cover.height, alt: `${game.name} key art` }],
    },
    twitter: { card: 'summary_large_image' },
  };
}

export default async function PressGamePage({ params }: Props) {
  const { slug } = await params;
  const game = pressGames.find((g) => g.slug === slug);
  if (!game) notFound();
  return <PressKit game={game} />;
}
