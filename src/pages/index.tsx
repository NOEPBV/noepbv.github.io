import type {ReactNode} from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Layout from '@theme/Layout';
import Heading from '@theme/Heading';

import styles from './index.module.css';

function HomepageHeader() {
  const {siteConfig} = useDocusaurusContext();
  return (
    <header className={clsx('hero', styles.heroBanner)}>
      <div className="container">
        <img
          src="/img/logo.svg"
          alt="NÖPBV Logo"
          className={styles.heroLogo}
        />
        <Heading as="h1" className="hero__title" style={{color: '#ffffff', fontWeight: 900}}>
          {siteConfig.title}
        </Heading>
        <p className={styles.heroSubtitle}>{siteConfig.tagline}</p>
        <p className={styles.heroLead}>
          Jugendreferat: Aufgaben & Mitwirkungsmöglichkeiten
        </p>
      </div>
    </header>
  );
}

export default function Home(): ReactNode {
  return (
    <Layout
      title="NÖPBV Jugendreferat – Aufgaben & Mitwirkung"
      description="Übersicht der Aufgaben und Mitwirkungsmöglichkeiten im Jugendreferat des Niederösterreichischen Pool Billard Verbands (NÖPBV).">
      <HomepageHeader />
      <main className="container padding-vert--xl" style={{maxWidth: '960px'}}>
        <div style={{marginBottom: '2rem'}}>
          <Heading as="h2" style={{marginBottom: '0.5rem'}}>
            Aufgabenbereiche des Jugendreferats
          </Heading>
          <p style={{fontSize: '1.05rem', color: 'var(--ifm-color-emphasis-700)'}}>
            <strong>Jugendreferent:</strong> Johannes „Hannes“ Lichtenwallner · E-Mail: <a href="mailto:jugend@noepbv.at">jugend@noepbv.at</a>
          </p>
          <p>
            Die Aufgaben im Jugendreferat sind in modulare Arbeitspakete unterteilt – mit konkreten Tätigkeiten, Ansprechpartnern und realistischen Zeitaufwänden.
          </p>
        </div>

        <div className="card-container" style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '1.5rem', marginBottom: '2.5rem'}}>
          <div className="card" style={{border: '1px solid var(--ifm-color-emphasis-300)', borderRadius: '8px', padding: '1.5rem', backgroundColor: 'var(--ifm-card-background-color)', display: 'flex', flexDirection: 'column', justifyContent: 'space-between'}}>
            <div>
              <div style={{marginBottom: '0.75rem'}}>
                <span className="badge--blue">Aufgabenbereich</span>
              </div>
              <Heading as="h3" style={{marginTop: 0, marginBottom: '0.75rem'}}>
                👕 Ausstattung & Verbandsbekleidung
              </Heading>
              <p>
                Verbandsbekleidung und Ausstattung der NÖPBV-Jugendlichen bei Turnieren und Verbandseinsätzen.
              </p>
              <p style={{fontSize: '0.9rem', color: 'var(--ifm-color-emphasis-700)'}}>
                <strong>Aktuelle Aufgabe:</strong> Organisation von NÖPBV-Trikots & Trainingsjacken (Jugend Grands Prix)
              </p>
            </div>
            <div style={{marginTop: '1.5rem'}}>
              <Link
                className="button button--primary button--block"
                to="/jugendreferat/ausstattung-bekleidung">
                Zum Aufgabenbereich & den Paketen →
              </Link>
            </div>
          </div>
        </div>

        <div style={{borderTop: '1px solid var(--ifm-color-emphasis-200)', paddingTop: '1.5rem'}}>
          <Heading as="h3" style={{marginBottom: '0.5rem'}}>Kontakt & Mitwirkung</Heading>
          <p style={{marginBottom: 0}}>
            Wenn du ein Aufgabenpaket übernehmen oder mitwirken möchtest, melde dich direkt bei:<br />
            <strong>Johannes „Hannes“ Lichtenwallner</strong> (Jugendreferent NÖPBV) · E-Mail: <a href="mailto:jugend@noepbv.at">jugend@noepbv.at</a>
          </p>
        </div>
      </main>
    </Layout>
  );
}
