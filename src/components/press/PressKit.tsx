'use client';

import Link from 'next/link';
import { pressGames, pressImage, type PressGame } from '@/data/press';
import type { PressText } from '@/data/pressText';
import CopyButton from './CopyButton';
import styles from './press.module.css';
import { usePress } from './usePress';

const sectionIds = ['info', 'copy', 'video', 'images', 'releases', 'contact'] as const satisfies (keyof PressText['kit']['sections'])[];

function Pending() {
  const { text } = usePress();
  return <span className={styles.pending}>{text.pending}</span>;
}

/** 주소가 있으면 버튼, 없으면 '준비 중' 표시 */
function Action({ href, label, external }: { href: string | null; label: string; external?: boolean }) {
  const { text } = usePress();
  if (!href) return <span className={styles.actionOff}>{label} <small>{text.pending}</small></span>;
  return (
    <a href={href} className={styles.action} {...(external && { target: '_blank', rel: 'noopener noreferrer' })}>
      {label} {external && <span aria-hidden="true">↗</span>}
    </a>
  );
}

function Section({ id, children }: { id: (typeof sectionIds)[number]; children: React.ReactNode }) {
  const { text } = usePress();
  return (
    <section id={id} className={styles.block} aria-labelledby={`${id}-title`}>
      <h2 id={`${id}-title`}>{text.kit.sections[id]}</h2>
      <div>{children}</div>
    </section>
  );
}

export default function PressKit({ game }: { game: PressGame }) {
  const { language, text, l } = usePress();
  const t = text.kit;
  const cover = game.images[0];
  const mailto = `mailto:${game.studio.email}?subject=${encodeURIComponent(`[${t.mailSubject}] ${game.name}`)}`;
  const facts: [string, string | null][] = [
    [t.facts.title, language === 'ko' ? `${game.name} (${game.nameKo})` : game.name],
    [t.facts.developer, game.studio.name],
    [t.facts.publisher, game.facts.publisher],
    [t.facts.genre, l(game.genre)],
    [t.facts.platform, game.facts.platform],
    [t.facts.release, l(game.release)],
    [t.facts.price, game.facts.price],
    [t.facts.players, game.facts.players && l(game.facts.players)],
    [t.facts.languages, game.facts.languages && l(game.facts.languages)],
  ];
  const copies: [string, string | null][] = [
    [t.oneLine, l(game.tagline)],
    [t.short, l(game.short)],
    [t.long, game.long && l(game.long)],
  ];

  return (
    <>
      <p className={styles.crumb}><Link href="/press">← {text.nav.all}</Link></p>

      <div className={`${styles.hero} ${styles[game.tone]}`}>
        <div className={styles.heroBody}>
          <p className={styles.small}>{game.studio.name} &nbsp;/&nbsp; {l(game.release)}</p>
          <h1>{game.name}</h1>
          <p>{l(game.tagline)}</p>
        </div>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={pressImage(game, cover)} alt={`${game.name}: ${l(cover.caption)}`} width={cover.width} height={cover.height} />
      </div>

      <div className={styles.actions}>
        <Action href={game.kitUrl} label={t.zip} external />
        <Action href={game.steamUrl} label="Steam" external />
        <Action href={game.trailerId && `https://youtu.be/${game.trailerId}`} label={t.trailer} external />
        <Action href={mailto} label={t.contact} />
      </div>

      <nav className={styles.menu} aria-label={t.contents}>
        {sectionIds.map((id) => <a key={id} href={`#${id}`}>{t.sections[id]}</a>)}
      </nav>

      <Section id="info">
        <dl className={styles.facts}>
          {facts.map(([label, value]) => (
            <div key={label}><dt>{label}</dt><dd>{value ?? <Pending />}</dd></div>
          ))}
        </dl>
      </Section>

      <Section id="copy">
        {copies.map(([label, value]) => (
          <div key={label} className={styles.copy}>
            <div className={styles.copyHead}>
              <h3>{label}</h3>
              {value && <CopyButton value={value} label={label} className={styles.copyButton} />}
            </div>
            {value ? <p>{value}</p> : <Pending />}
          </div>
        ))}
        <div className={styles.copy}>
          <div className={styles.copyHead}><h3>{t.quote}</h3></div>
          {game.quote ? (
            <blockquote>{l(game.quote.text)}<cite>{l(game.quote.by)}</cite></blockquote>
          ) : <Pending />}
        </div>
      </Section>

      <Section id="video">
        {game.trailerId ? (
          <iframe
            className={styles.video}
            src={`https://www.youtube-nocookie.com/embed/${game.trailerId}`}
            title={`${game.name}: ${t.trailer}`}
            allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
            loading="lazy"
          />
        ) : <Pending />}
        <div className={styles.fileRow}>
          <span>{t.videoFile}</span>
          {game.videoFileUrl ? <a href={game.videoFileUrl} target="_blank" rel="noopener noreferrer">{t.get} ↗</a> : <Pending />}
        </div>
      </Section>

      <Section id="images">
        <ul className={styles.images}>
          {game.images.map((image) => (
            <li key={image.file}>
              <a href={pressImage(game, image)} target="_blank" rel="noopener noreferrer">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={pressImage(game, image)} alt={`${game.name}: ${l(image.caption)}`} width={image.width} height={image.height} loading="lazy" />
              </a>
              <div>
                <p>{l(image.caption)}<small>JPG {image.width}×{image.height}</small></p>
                <a href={pressImage(game, image)} download={image.file} aria-label={`${t.save}: ${l(image.caption)}`}>{t.save} ↓</a>
              </div>
            </li>
          ))}
        </ul>
        <div className={styles.fileRow}>
          <span>{t.logo}</span>
          {game.logoUrl ? <a href={game.logoUrl} download>{t.save} ↓</a> : <Pending />}
        </div>
      </Section>

      <Section id="releases">
        {game.releases.length > 0 ? (
          <ul className={styles.releases}>
            {game.releases.map((release) => (
              <li key={release.href}><time>{release.date}</time><Link href={release.href}>{l(release.title)}</Link></li>
            ))}
          </ul>
        ) : <Pending />}
      </Section>

      <Section id="contact">
        <div className={styles.copy}>
          <div className={styles.copyHead}><h3>{t.usage}</h3></div>
          {game.usage ? <p>{l(game.usage)}</p> : <Pending />}
        </div>
        <div className={styles.copy}>
          <div className={styles.copyHead}><h3>{t.requests}</h3></div>
          <p>{t.requestsBody} <a className={styles.link} href={mailto}>{game.studio.email}</a></p>
        </div>
      </Section>

      <nav className={styles.others} aria-label={t.otherGames}>
        {pressGames.filter((g) => g.slug !== game.slug).map((g) => (
          <Link key={g.slug} href={`/press/${g.slug}`}><span>{g.studio.name}</span>{g.name} →</Link>
        ))}
      </nav>
    </>
  );
}
