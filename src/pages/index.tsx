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
        <div className={styles.buttons}>
          <Link
            className="button button--gold button--lg"
            to="/jugendreferat">
            Jugendreferat: Aufgaben & Mitwirkung →
          </Link>
        </div>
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
      <main className="container padding-vert--lg" style={{maxWidth: '800px'}}>
        <div className="card" style={{padding: '2rem', border: '1px solid var(--ifm-color-emphasis-200)', borderRadius: '8px'}}>
          <Heading as="h2" style={{marginTop: 0}}>NÖPBV Jugendreferat</Heading>
          <p>
            <strong>Jugendreferent:</strong> Johannes „Hannes“ Lichtenwallner
          </p>
          <p>
            Hier werden die anfallenden Aufgaben und Mitwirkungsmöglichkeiten des Jugendreferats im Niederösterreichischen Pool-Billard-Verband strukturiert aufgeführt – aufgeteilt in modulare Arbeitspakete mit konkreten Tätigkeiten, Ansprechpartnern und Zeitaufwänden.
          </p>
          <div style={{marginTop: '1.5rem'}}>
            <Link
              className="button button--primary"
              to="/jugendreferat">
              Zu den Aufgabenbereichen
            </Link>
          </div>
        </div>
      </main>
    </Layout>
  );
}
