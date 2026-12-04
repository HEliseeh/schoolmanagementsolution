import { Component, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';

import { Sidebar } from './core/layout/sidebar';
import { NetworkStatusService } from './core/offline/network-status.service';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Sidebar],
  templateUrl: './app.html',
})
export class App {
  protected readonly network = inject(NetworkStatusService);
}
