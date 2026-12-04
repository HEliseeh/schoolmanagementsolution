import { Component, inject } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';

import { APP_MODULES } from './core/navigation/modules';
import { NetworkStatusService } from './core/offline/network-status.service';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  templateUrl: './app.html',
})
export class App {
  protected readonly modules = APP_MODULES;
  protected readonly network = inject(NetworkStatusService);
}
