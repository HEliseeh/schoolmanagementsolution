/**
 * Menu identique pour tous les roles (CDC 2) : un module non autorise reste visible,
 * grise avec un cadenas. Les droits reels sont verifies cote serveur (ENF-06).
 */
export type Role =
  | 'fondateur'
  | 'directeur'
  | 'censeur'
  | 'surveillant_general'
  | 'secretaire'
  | 'comptable'
  | 'enseignant';

export interface AppModule {
  code: string;
  path: string;
  label: string;
  icon: string;
}

export const APP_MODULES: AppModule[] = [
  { code: 'S3', path: 'tableau-de-bord', label: 'Tableau de bord', icon: 'pi pi-chart-bar' },
  { code: 'M1', path: 'inscriptions', label: 'Inscriptions', icon: 'pi pi-user-plus' },
  { code: 'M2', path: 'eleves', label: 'Fiches élèves', icon: 'pi pi-id-card' },
  { code: 'M3', path: 'import-export', label: 'Import / export', icon: 'pi pi-file-import' },
  { code: 'M4', path: 'absences', label: 'Absences', icon: 'pi pi-calendar-times' },
  { code: 'M5', path: 'emploi-du-temps', label: 'Emploi du temps', icon: 'pi pi-calendar' },
  { code: 'M6', path: 'notes', label: 'Notes et bulletins', icon: 'pi pi-pencil' },
  { code: 'M7', path: 'conduite', label: 'Conduite et sanctions', icon: 'pi pi-exclamation-triangle' },
  { code: 'M8', path: 'messages', label: 'Messages', icon: 'pi pi-envelope' },
  { code: 'M9', path: 'paiements', label: 'Paiements', icon: 'pi pi-wallet' },
  { code: 'M10', path: 'comptabilite', label: 'Comptabilité', icon: 'pi pi-calculator' },
  { code: 'M11', path: 'devoirs-examens', label: 'Devoirs et examens', icon: 'pi pi-book' },
  { code: 'M13', path: 'cahier-de-textes', label: 'Cahier de textes', icon: 'pi pi-list-check' },
  { code: 'S1', path: 'documents', label: 'Documents officiels', icon: 'pi pi-file-pdf' },
  { code: 'S2', path: 'examens-officiels', label: 'Examens officiels', icon: 'pi pi-graduation-cap' },
  { code: 'M12', path: 'etablissements', label: 'Établissements', icon: 'pi pi-building' },
  { code: 'S3', path: 'personnel', label: 'Personnel et rôles', icon: 'pi pi-users' },
];
