import { Role } from '../auth/session.service';

/**
 * Menu latéral, repris du composant "Menu latéral" du canevas (Sidebar.dc.html) :
 * mêmes sections, ordre, libellés et icônes.
 * Le menu est identique pour tous : une entrée non autorisée reste visible, grisée avec un
 * cadenas (CDC 2). Les rôles ci-dessous ne servent qu'à l'affichage ; les droits réels sont
 * vérifiés côté serveur (ENF-06).
 */
export interface NavLink {
  id: string;
  path: string;
  label: string;
  /** Chemin SVG (viewBox 0 0 24 24, trait). */
  icon: string;
  roles: readonly Role[];
  /** Module du cahier des charges. */
  code: string;
  /** Écran de référence dans le canevas. */
  screen: string;
}

export interface NavSection {
  title?: string;
  links: NavLink[];
}

const ICONS = {
  dash: 'M3 3h8v8H3zM13 3h8v8h-8zM3 13h8v8H3zM13 13h8v8h-8z',
  add: 'M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8M19 8v6M22 11h-6',
  users:
    'M16 20v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M9 10a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7M22 20v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75',
  check: 'M9 11l3 3 8-8M20 12v7a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h9',
  flag: 'M4 22V4M4 4h13l-2 4 2 4H4',
  grid: 'M3 3h18v18H3zM3 9h18M3 15h18M9 3v18M15 3v18',
  doc: 'M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9zM14 3v6h6M8 13h8M8 17h5',
  cal: 'M8 2v4M16 2v4M3 9h18M5 4h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2',
  book: 'M2 4h7a3 3 0 0 1 3 3v14a2 2 0 0 0-2-2H2zM22 4h-7a3 3 0 0 0-3 3v14a2 2 0 0 1 2-2h8z',
  pen: 'M12 20h9M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z',
  chat: 'M21 12a8.5 8.5 0 0 1-12.6 7.4L3 21l1.6-5.2A8.5 8.5 0 1 1 21 12z',
  cash: 'M2 7h20v12H2zM2 11h20M6 15h4',
  ledger: 'M4 20V10M10 20V4M16 20v-7M2 20h20',
  team: 'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8M4 21v-1a6 6 0 0 1 6-6h4a6 6 0 0 1 6 6v1',
  school: 'M3 21h18M5 21V10l7-5 7 5v11M10 21v-5h4v5M12 10h.01',
  stats: 'M3 3v18h18M7 15l4-4 3 3 5-6',
  download: 'M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3',
  help: 'M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20M9.1 9a3 3 0 0 1 5.8 1c0 2-3 3-3 3M12 17h.01',
  gear: 'M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6M4 12h2M18 12h2M12 4v2M12 18v2M6.3 6.3l1.4 1.4M16.3 16.3l1.4 1.4M6.3 17.7l1.4-1.4M16.3 7.7l1.4-1.4',
} as const;

export const LOCK_ICON = 'M6 11h12v10H6zM8 11V7a4 4 0 0 1 8 0v4';
export const LOGOUT_ICON = 'M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4M10 17l-5-5 5-5M5 12h11';

// Rôles par entrée, d'après le tableau de la section 2 du CDC.
// Le directeur a tout sauf les statistiques financières ; au primaire il cumule
// censeur et surveillant général.
const ALL: readonly Role[] = [
  'fondateur',
  'directeur',
  'censeur',
  'surveillant_general',
  'secretaire',
  'comptable',
  'enseignant',
];
const DIRECTION: readonly Role[] = ['fondateur', 'directeur'];

export const NAVIGATION: NavSection[] = [
  {
    links: [
      { id: 'dashboard', path: 'tableau-de-bord', label: 'Tableau de bord', icon: ICONS.dash, roles: DIRECTION, code: 'S3', screen: 'Dashboard' },
    ],
  },
  {
    title: 'Élèves',
    links: [
      { id: 'inscriptions', path: 'inscriptions', label: 'Inscriptions', icon: ICONS.add, roles: [...DIRECTION, 'secretaire'], code: 'M1', screen: 'Inscription' },
      { id: 'eleves', path: 'eleves', label: 'Liste des élèves', icon: ICONS.users, roles: ALL, code: 'M2', screen: 'ListeEleves, FicheEleve' },
      { id: 'absences', path: 'absences', label: 'Absences', icon: ICONS.check, roles: [...DIRECTION, 'surveillant_general', 'enseignant'], code: 'M4', screen: 'Absences' },
      { id: 'conduite', path: 'conduite', label: 'Conduite et sanctions', icon: ICONS.flag, roles: [...DIRECTION, 'censeur', 'surveillant_general', 'enseignant'], code: 'M7', screen: 'Conduite' },
      { id: 'documents', path: 'documents', label: 'Documents officiels', icon: ICONS.doc, roles: [...DIRECTION, 'secretaire'], code: 'S1', screen: 'Documents' },
    ],
  },
  {
    title: 'Pédagogie',
    links: [
      { id: 'notes', path: 'notes', label: 'Saisie des notes', icon: ICONS.grid, roles: [...DIRECTION, 'censeur', 'enseignant'], code: 'M6', screen: 'Notes' },
      { id: 'bulletins', path: 'bulletins', label: 'Bulletins', icon: ICONS.doc, roles: [...DIRECTION, 'censeur'], code: 'M6', screen: 'ConseilClasse, Bulletin' },
      { id: 'edt', path: 'emploi-du-temps', label: 'Emploi du temps', icon: ICONS.cal, roles: [...DIRECTION, 'censeur', 'enseignant'], code: 'M5', screen: 'EmploiDuTemps' },
      { id: 'cahier', path: 'cahier-de-textes', label: 'Cahier de textes', icon: ICONS.book, roles: [...DIRECTION, 'censeur', 'enseignant'], code: 'M13', screen: 'CahierTextes' },
      { id: 'examens', path: 'devoirs-examens', label: 'Devoirs et examens', icon: ICONS.pen, roles: [...DIRECTION, 'censeur', 'enseignant'], code: 'M11', screen: 'Devoirs, Examens' },
    ],
  },
  {
    title: 'Communication',
    links: [
      { id: 'messages', path: 'messages', label: 'Messages et rapports', icon: ICONS.chat, roles: [...DIRECTION, 'surveillant_general', 'secretaire'], code: 'M8', screen: 'Messages' },
    ],
  },
  {
    title: 'Finances',
    links: [
      { id: 'paiements', path: 'paiements', label: 'Paiements', icon: ICONS.cash, roles: [...DIRECTION, 'comptable'], code: 'M9', screen: 'Paiements, ParamFrais' },
      { id: 'compta', path: 'entrees-sorties', label: 'Entrées et sorties', icon: ICONS.ledger, roles: ['fondateur', 'comptable'], code: 'M10', screen: 'Tresorerie' },
    ],
  },
  {
    title: 'Pilotage',
    links: [
      { id: 'etablissements', path: 'etablissements', label: 'Mes établissements', icon: ICONS.school, roles: ['fondateur'], code: 'M12', screen: 'MultiEcoles' },
      { id: 'equipe', path: 'personnel', label: 'Personnel et rôles', icon: ICONS.team, roles: DIRECTION, code: 'S3', screen: 'Personnel' },
      { id: 'stats', path: 'statistiques', label: 'Statistiques', icon: ICONS.stats, roles: DIRECTION, code: 'S3', screen: 'Statistiques' },
      { id: 'exports', path: 'exports', label: 'Exports de données', icon: ICONS.download, roles: [...DIRECTION, 'secretaire', 'comptable'], code: 'M3', screen: 'Exports, ImportExcel' },
      { id: 'reglages', path: 'reglages', label: 'Réglages', icon: ICONS.gear, roles: DIRECTION, code: 'S4', screen: 'Reglages' },
      { id: 'aide', path: 'aide', label: 'Aide et support', icon: ICONS.help, roles: ALL, code: 'S4', screen: 'Support' },
    ],
  },
];

export const NAV_LINKS: NavLink[] = NAVIGATION.flatMap((s) => s.links);
