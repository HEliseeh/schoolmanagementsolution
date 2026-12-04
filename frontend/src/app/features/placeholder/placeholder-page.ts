import { Component, input } from '@angular/core';

/** Page provisoire affichée pour chaque module tant qu'il n'est pas développé. */
@Component({
  selector: 'app-placeholder-page',
  template: `
    <section class="rounded-lg bg-surface p-s4">
      <p class="text-caption text-ink-muted">{{ code() }} · écran de référence : {{ screen() }}</p>
      <h1 class="mt-s1 text-page-title">{{ title() }}</h1>
      <p class="mt-s2 text-body text-ink-muted">Module à développer.</p>
    </section>
  `,
})
export class PlaceholderPage {
  readonly code = input<string>('');
  readonly title = input<string>('');
  readonly screen = input<string>('');
}
