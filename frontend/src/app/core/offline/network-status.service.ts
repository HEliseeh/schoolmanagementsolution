import { Injectable, signal } from '@angular/core';

/** Etat du reseau, utilise pour le bandeau rouge hors ligne (ENF-01). */
@Injectable({ providedIn: 'root' })
export class NetworkStatusService {
  readonly online = signal(navigator.onLine);

  constructor() {
    window.addEventListener('online', () => this.online.set(true));
    window.addEventListener('offline', () => this.online.set(false));
  }
}
