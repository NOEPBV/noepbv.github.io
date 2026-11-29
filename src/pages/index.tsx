import type {ReactNode} from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Layout from '@theme/Layout';
import HomepageFeatures from '@site/src/components/HomepageFeatures';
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
          Offizielles Informations- und Mitwirkungsportal des Jugendreferats
        </p>
        <div className={styles.buttons}>
          <Link
            className="button button--gold button--lg"
            to="/jugendreferat">
            Zu den Aufgaben & Mitwirkungsmöglichkeiten 🎱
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
      <main>
        <HomepageFeatures />
      </main>
    </Layout>
  );
}
