import { Component, Input } from '@angular/core';
import { NgClass } from '@angular/common';

type Status = 'DRAFT' | 'POSTED' | 'VOID' | 'SENT' | 'PAID' | 'OVERDUE' | 'ACTIVE' | 'INACTIVE';

@Component({
  selector: 'app-status-badge',
  standalone: true,
  imports: [NgClass],
  template: `
    <span class="badge" [ngClass]="badgeClass">{{ status }}</span>
  `,
})
export class StatusBadgeComponent {
  @Input() status: Status = 'DRAFT';

  get badgeClass(): string {
    const map: Record<Status, string> = {
      DRAFT:    'badge--neutral',
      POSTED:   'badge--success',
      VOID:     'badge--neutral',
      SENT:     'badge--info',
      PAID:     'badge--success',
      OVERDUE:  'badge--danger',
      ACTIVE:   'badge--success',
      INACTIVE: 'badge--neutral',
    };
    return map[this.status] ?? 'badge--neutral';
  }
}
