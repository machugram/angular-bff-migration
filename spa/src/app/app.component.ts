import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';

interface NavItem {
  path: string;
  label: string;
  icon: string;
}

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
})
export class AppComponent {
  readonly navItems: NavItem[] = [
    { path: '/dashboard', label: 'Dashboard', icon: '⬡' },
    { path: '/accounts', label: 'Chart of Accounts', icon: '≡' },
    { path: '/transactions', label: 'Journal Entries', icon: '⇄' },
    { path: '/invoices', label: 'Invoices', icon: '◻' },
    { path: '/reports', label: 'Reports', icon: '▤' },
  ];
}
