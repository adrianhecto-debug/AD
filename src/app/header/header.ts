import { Component, input } from '@angular/core';

@Component({
  selector: 'app-header',
  standalone: true,
  template: `
    <header class="top-bar">
      <h1>{{ title() }}</h1>
    </header>
  `,
  styles: [`
    .top-bar { background: #1976d2; color: white; padding: 1rem; }
  `]
})
export class Header {
  title = input<string>('Adrian Kim Hecto');
}
