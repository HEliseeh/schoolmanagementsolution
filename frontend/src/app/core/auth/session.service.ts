import { Injectable, signal } from '@angular/core';

/** Rôles du personnel (realm Keycloak "school", CDC section 2). Les parents n'ont pas de compte. */
export type Role =
  | 'fondateur'
  | 'directeur'
  | 'censeur'
  | 'surveillant_general'
  | 'secretaire'
  | 'comptable'
  | 'enseignant';

export const ROLE_LABELS: Record<Role, string> = {
  fondateur: 'fondateur',
  directeur: 'directeur',
  censeur: 'censeur',
  surveillant_general: 'surveillant général',
  secretaire: 'secrétaire',
  comptable: 'comptable',
  enseignant: 'enseignant',
};

/**
 * Session de l'utilisateur connecté.
 * PROVISOIRE : valeurs fixes tant que la connexion Keycloak n'est pas branchée ;
 * elles viendront ensuite du jeton (rôle par établissement, EF-M12-03).
 */
@Injectable({ providedIn: 'root' })
export class SessionService {
  readonly role = signal<Role>('fondateur');
  readonly etablissementNom = signal('Mon établissement');
  readonly anneeScolaire = signal('2026-2027');
}
