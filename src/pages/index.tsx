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
    <header className={clsx('hero hero--primary', styles.heroBanner)}>
      <div className="container">
        <Heading as="h1" className="hero__title">
          {siteConfig.title}
        </Heading>
        <p className="hero__subtitle">{siteConfig.tagline}</p>
        <p style={{fontSize: '1.25rem', maxWidth: '700px', margin: '0 auto 1.5rem auto'}}>
          Portal & Mitwirkungsplattform des NÖPBV-Jugendreferats
        </p>
        <div className={styles.buttons}>
          <Link
            className="button button--secondary button--lg"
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
