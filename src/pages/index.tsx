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
          src="/img/noepbv-logo.png"
          alt="NÖPBV Logo"
          className={styles.heroLogo}
        />
        <Heading as="h1" className={styles.heroSubtitle}>
          {siteConfig.tagline}
        </Heading>
        <p className={styles.heroLead}>
          Jugendförderung: Aufgaben & Mitwirkungsmöglichkeiten
        </p>
      </div>
    </header>
  );
}

export default function Home(): ReactNode {
  return (
    <Layout
      title="NÖPBV Jugendförderung – Aufgaben & Mitwirkung"
      description="Übersicht der Aufgaben und Mitwirkungsmöglichkeiten in der Jugendförderung des Niederösterreichischen Pool Billard Verbands (NÖPBV).">
      <HomepageHeader />
      <main className="container padding-vert--xl" style={{maxWidth: '960px'}}>
        <div style={{marginBottom: '2rem'}}>
          <Heading as="h2" style={{marginBottom: '0.5rem'}}>
            Aufgabenbereiche der Jugendförderung
          </Heading>
          <p>
            Die Aufgaben in der Jugendförderung sind in modulare Arbeitspakete unterteilt – mit konkreten Tätigkeiten und Ansprechpartnern.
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
              <p style={{marginBottom: 0}}>
                Verbandsbekleidung und Ausstattung der NÖPBV-Jugendlichen bei Turnieren und Verbandseinsätzen.
              </p>
            </div>
            <div style={{marginTop: '1.5rem'}}>
              <Link
                className="button button--primary"
                to="/jugendreferat/ausstattung-bekleidung">
                Details
              </Link>
            </div>
          </div>

          <div className="card" style={{border: '1px solid var(--ifm-color-emphasis-300)', borderRadius: '8px', padding: '1.5rem', backgroundColor: 'var(--ifm-card-background-color)', display: 'flex', flexDirection: 'column', justifyContent: 'space-between'}}>
            <div>
              <div style={{marginBottom: '0.75rem'}}>
                <span className="badge--blue">Aufgabenbereich</span>
              </div>
              <Heading as="h3" style={{marginTop: 0, marginBottom: '0.75rem'}}>
                🎱 Jugendlandeskadertraining
              </Heading>
              <p style={{marginBottom: 0}}>
                Organisation und Durchführung von Kadertrainings sowie Leitung einzelner Trainingseinheiten.
              </p>
            </div>
            <div style={{marginTop: '1.5rem'}}>
              <Link
                className="button button--primary"
                to="/jugendreferat/landeskadertraining">
                Details
              </Link>
            </div>
          </div>

          <div className="card" style={{border: '1px solid var(--ifm-color-emphasis-300)', borderRadius: '8px', padding: '1.5rem', backgroundColor: 'var(--ifm-card-background-color)', display: 'flex', flexDirection: 'column', justifyContent: 'space-between'}}>
            <div>
              <div style={{marginBottom: '0.75rem'}}>
                <span className="badge--blue">Aufgabenbereich</span>
              </div>
              <Heading as="h3" style={{marginTop: 0, marginBottom: '0.75rem'}}>
                📢 Öffentlichkeitsarbeit
              </Heading>
              <p style={{marginBottom: 0}}>
                Websitebetreuung für noepbv.at, Social Media und regionale Pressearbeit für den Jugendbereich.
              </p>
            </div>
            <div style={{marginTop: '1.5rem'}}>
              <Link
                className="button button--primary"
                to="/jugendreferat/oeffentlichkeitsarbeit">
                Details
              </Link>
            </div>
          </div>
        </div>
      </main>
    </Layout>
  );
}
