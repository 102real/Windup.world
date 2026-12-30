'use client';

import Link from 'next/link';
import { PRESS_UPDATED, pressGames, pressImage, studios } from '@/data/press';
import styles from './press.module.css';
import { usePress } from './usePress';

export default function PressHub() {
  const { text, l } = usePress();
  const t = text.hub;
  const releases = pressGames
    .flatMap((game) => game.releases.map((release) => ({ ...release, game: game.name })))
    .sort((a, b) => b.date.localeCompare(a.date));

  return (
    <>
      <div className={styles.top}>
        <div>
          <h1>WINDUP <span>{t.title}</span></h1>
          <p className={styles.lead}>{t.lead}</p>
        </div>
        <p className={styles.date}>{PRESS_UPDATED}</p>
      </div>

      <section aria-labelledby="games">
        <div className={styles.secHead}>
          <h2 id="games">{t.games}</h2>
          <span>{t.gamesSub}</span>
        </div>
        <div className={styles.picks}>
          {pressGames.map((game) => (
            <Link key={game.slug} href={`/press/${game.slug}`} className={`${styles.pick} ${styles[game.tone]}`}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={pressImage(game, game.images[0])} alt="" width={game.images[0].width} height={game.images[0].height} />
              <div className={styles.pickBody}>
                <p className={styles.small}>{game.studio.name} &nbsp;/&nbsp; {l(game.release)}</p>
                <h3>{game.name} <span aria-hidden="true">→</span></h3>
                <p>{l(game.tagline)}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section aria-labelledby="releases">
        <div className={styles.secHead}>
          <h2 id="releases">{t.releases}</h2>
          <span>{t.releasesSub}</span>
        </div>
        {releases.length > 0 ? (
          <ul className={styles.releases}>
            {releases.map((release) => (
              <li key={release.href}>
                <time>{release.date}</time>
                <Link href={release.href}>{l(release.title)}</Link>
                <span>{release.game}</span>
              </li>
            ))}
          </ul>
        ) : (
          <p className={styles.empty}>{t.noReleases}</p>
        )}
      </section>

      <section id="contact" className={styles.advice} aria-label={text.nav.contact}>
        <div>
          <strong>{t.windupTitle}</strong>
          {t.windupBody}<br />
          <a href={`mailto:${studios.windup.email}`}>{studios.windup.email}</a>
        </div>
        <div>
          <strong>{t.bitpickTitle}</strong>
          {t.bitpickBody}<br />
          <a href={`mailto:${studios.bitpick.email}`}>{studios.bitpick.email}</a>
        </div>
      </section>
    </>
  );
}
