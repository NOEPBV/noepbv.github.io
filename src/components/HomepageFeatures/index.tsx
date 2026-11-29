import type {ReactNode} from 'react';
import clsx from 'clsx';
import Heading from '@theme/Heading';
import styles from './styles.module.css';

type FeatureItem = {
  title: string;
  icon: string;
  description: ReactNode;
};

const FeatureList: FeatureItem[] = [
  {
    title: 'Transparente Aufgaben',
    icon: '📋',
    description: (
      <>
        Klare Arbeitspakete mit konkreten To-dos und realistischen Zeitaufwänden.
        Kein Beschönigen – du weißt genau, worauf du dich einlässt.
      </>
    ),
  },
  {
    title: 'Modulare Mitwirkung',
    icon: '🤝',
    description: (
      <>
        Niemand muss ein ganzes Referat alleine stemmen. Übernimm genau das
        Aufgabenpaket, das zeitlich und thematisch zu dir passt.
      </>
    ),
  },
  {
    title: 'Starker Nachwuchs',
    icon: '🎱',
    description: (
      <>
        Gemeinsam sorgen wir für professionelle Rahmenbedingungen, einheitliches
        Auftreten und beste Förderung unserer Jugendlichen in ganz Niederösterreich.
      </>
    ),
  },
];

function Feature({title, icon, description}: FeatureItem) {
  return (
    <div className={clsx('col col--4')}>
      <div className="text--center" style={{fontSize: '3rem', marginBottom: '1rem'}}>
        {icon}
      </div>
      <div className="text--center padding-horiz--md">
        <Heading as="h3">{title}</Heading>
        <p>{description}</p>
      </div>
    </div>
  );
}

export default function HomepageFeatures(): ReactNode {
  return (
    <section className={styles.features}>
      <div className="container">
        <div className="row">
          {FeatureList.map((props, idx) => (
            <Feature key={idx} {...props} />
          ))}
        </div>
      </div>
    </section>
  );
}
