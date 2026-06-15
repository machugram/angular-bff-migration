import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-page-header',
  standalone: true,
  template: `
    <header class="page-header">
      <div class="page-header__text">
        <h1>{{ title }}</h1>
        @if (subtitle) { <p class="page-header__sub">{{ subtitle }}</p> }
      </div>
      <div class="page-header__actions">
        <ng-content />
      </div>
    </header>
  `,
  styles: [`
    .page-header {
      display: flex; align-items: flex-start; justify-content: space-between;
      margin-bottom: 1.75rem;
    }
    h1 { font-size: 1.375rem; font-weight: 700; color: var(--color-text); }
    .page-header__sub { color: var(--color-text-muted); font-size: .875rem; margin-top: .25rem; }
    .page-header__actions { display: flex; gap: .5rem; }
  `],
})
export class PageHeaderComponent {
  @Input() title = '';
  @Input() subtitle = '';
}
