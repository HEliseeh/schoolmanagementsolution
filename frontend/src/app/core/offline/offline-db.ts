import Dexie, { Table } from 'dexie';

/**
 * Hors ligne limite a quatre actions de terrain (CDC 6.5) : appel, saisie des notes,
 * encaissement en especes, prise de photo. Chaque action porte un identifiant unique
 * cree sur le telephone : un envoi repete n'est enregistre qu'une fois cote serveur.
 */
export type PendingActionType = 'APPEL' | 'NOTES' | 'ENCAISSEMENT' | 'PHOTO';

export interface PendingAction {
  /** UUID genere localement, sert de cle d'idempotence. */
  id: string;
  type: PendingActionType;
  etablissementId: string;
  payload: unknown;
  createdAt: number;
  attempts: number;
  lastError?: string;
}

export interface PendingPhoto {
  id: string;
  actionId: string;
  blob: Blob;
  createdAt: number;
}

export class OfflineDb extends Dexie {
  pendingActions!: Table<PendingAction, string>;
  pendingPhotos!: Table<PendingPhoto, string>;

  constructor() {
    super('school-offline');
    this.version(1).stores({
      pendingActions: 'id, type, etablissementId, createdAt',
      pendingPhotos: 'id, actionId, createdAt',
    });
  }
}

export const offlineDb = new OfflineDb();
