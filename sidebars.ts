import type {SidebarsConfig} from '@docusaurus/plugin-content-docs';

/**
 * Dreistufige Navigationsstruktur für die NÖPBV-Jugendförderung:
 * Stufe 1: Übersicht Aufgabenbereiche (docs/index.md)
 * Stufe 2: Übersicht Aufgaben im Aufgabenbereich (z.B. docs/ausstattung-bekleidung/index.md)
 * Stufe 3: Detailansicht der konkreten Aufgabe (z.B. docs/ausstattung-bekleidung/trikots-trainingsjacken.md)
 */
const sidebars: SidebarsConfig = {
  jugendreferatSidebar: [
    {
      type: 'doc',
      id: 'index',
      label: 'Übersicht Aufgabenbereiche',
    },
    {
      type: 'category',
      label: 'Ausstattung & Verbandsbekleidung',
      collapsed: false,
      link: {
        type: 'doc',
        id: 'ausstattung-bekleidung/index',
      },
      items: [
        'ausstattung-bekleidung/trikots-trainingsjacken',
      ],
    },
    {
      type: 'category',
      label: 'Jugendlandeskadertraining',
      collapsed: false,
      link: {
        type: 'doc',
        id: 'landeskadertraining/index',
      },
      items: [
        'landeskadertraining/veranstaltung-kadertraining',
        'landeskadertraining/trainingseinheit-leiten',
        'landeskadertraining/mittagessen-vorbereiten',
      ],
    },
    {
      type: 'category',
      label: 'Öffentlichkeitsarbeit',
      collapsed: false,
      link: {
        type: 'doc',
        id: 'oeffentlichkeitsarbeit/index',
      },
      items: [
        'oeffentlichkeitsarbeit/technische-implementierung-website',
        'oeffentlichkeitsarbeit/technische-websitebetreuung',
        'oeffentlichkeitsarbeit/redaktionelle-betreuung-website',
        'oeffentlichkeitsarbeit/social-media',
        'oeffentlichkeitsarbeit/pressearbeit',
      ],
    },
  ],
};

export default sidebars;
