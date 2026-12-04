import { Component, computed, inject } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

import { ROLE_LABELS, SessionService } from '../auth/session.service';
import { LOCK_ICON, LOGOUT_ICON, NAVIGATION } from '../navigation/navigation';

/** Menu latéral : reprise du composant "Menu latéral" du canevas (Sidebar.dc.html). */
@Component({
  selector: 'app-sidebar',
  imports: [RouterLink, RouterLinkActive],
  host: { class: 'block' },
  template: `
    <nav aria-label="Navigation principale" class="flex flex-col pt-[30px] pb-[28px] text-ink">
      <div class="mb-[26px] flex flex-col gap-0.5 pr-6 pl-8">
        <span class="text-[17px] leading-[1.2] font-bold tracking-[-0.01em]">School Management Solution</span>
        <span class="text-caption text-ink-muted">
          {{ session.etablissementNom() }} · {{ session.anneeScolaire() }}
        </span>
      </div>

      @for (section of sections(); track $index) {
        @if (section.title) {
          <span
            class="mt-[14px] mr-6 mb-1 ml-8 block border-t border-line pt-3 text-[11px] font-semibold tracking-[0.06em] text-ink-muted uppercase"
          >
            {{ section.title }}
          </span>
        }
        @for (item of section.links; track item.id) {
          @if (item.allowed) {
            <a
              [routerLink]="item.path"
              routerLinkActive="is-active"
              ariaCurrentWhenActive="page"
              class="nav-link group relative flex min-h-[38px] items-center gap-3 pr-5 pl-8 text-nav text-ink-muted no-underline hover:bg-[rgba(127,140,137,0.08)]"
            >
              <span aria-hidden="true" class="nav-bar absolute top-2 bottom-2 left-0 w-1 rounded-r-[4px]"></span>
              <svg class="shrink-0" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                   stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path [attr.d]="item.icon" />
              </svg>
              <span class="min-w-0 flex-1 leading-[1.25]">{{ item.label }}</span>
            </a>
          } @else {
            <span
              aria-disabled="true"
              [title]="item.why"
              class="flex min-h-[38px] cursor-not-allowed items-center gap-3 pr-5 pl-8 text-nav text-ink-locked"
            >
              <svg class="shrink-0" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                   stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path [attr.d]="item.icon" />
              </svg>
              <span class="min-w-0 flex-1 leading-[1.25]">{{ item.label }}</span>
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"
                   stroke-linecap="round" stroke-linejoin="round" role="img" aria-label="Accès réservé">
                <path [attr.d]="lockIcon" />
              </svg>
            </span>
          }
        }
      }

      <button
        type="button"
        class="mt-[22px] flex cursor-pointer items-center gap-3 border-0 bg-transparent pr-5 pl-[26px] text-left text-nav font-medium text-ink"
      >
        <span class="grid h-9 w-9 place-items-center rounded-full bg-action text-on-action">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"
               stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path [attr.d]="logoutIcon" />
          </svg>
        </span>
        Déconnexion
      </button>
    </nav>
  `,
  styles: `
    .nav-link.is-active {
      color: var(--sms-ink);
      font-weight: 600;
    }
    .nav-link.is-active .nav-bar {
      background: var(--sms-nav-active);
    }
    .nav-link:focus-visible {
      outline: 2px solid var(--sms-accent);
      outline-offset: -2px;
      border-radius: 10px;
    }
  `,
})
export class Sidebar {
  protected readonly session = inject(SessionService);
  protected readonly lockIcon = LOCK_ICON;
  protected readonly logoutIcon = LOGOUT_ICON;

  protected readonly sections = computed(() => {
    const role = this.session.role();
    return NAVIGATION.map((section) => ({
      title: section.title,
      links: section.links.map((link) => ({
        ...link,
        allowed: link.roles.includes(role),
        why: 'Réservé au profil ' + link.roles.map((r) => ROLE_LABELS[r]).join(', '),
      })),
    }));
  });
}
