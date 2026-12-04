import { Component, input } from '@angular/core';

/** Page provisoire affichee pour chaque module tant qu'il n'est pas developpe. */
@Component({
  selector: 'app-placeholder-page',
  template: `
    <section class="p-6">
      <p class="text-sm text-slate-500">{{ code() }}</p>
      <h1 class="text-2xl font-semibold text-slate-800">{{ title() }}</h1>
      <p class="mt-2 text-slate-600">Module à développer.</p>
    </section>
  `,
})
export class PlaceholderPage {
  readonly code = input<string>('');
  readonly title = input<string>('');
}
