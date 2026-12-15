import { Component } from '@angular/core';

@Component({
  selector: 'app-projects',
  standalone: true,
  template: `
    <section class="projects-section">
      <h2>My Projects</h2>
      <div class="grid">
        @for (item of projectList; track item.title) {
          <div class="card">
            <h3>{{ item.title }}</h3>
            <p>{{ item.description }}</p>
            <span class="badge">{{ item.tech }}</span>
          </div>
        }
      </div>
    </section>
  `,
  styles: [`
    .projects-section { padding: 2rem; }
    .grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: 1rem; }
    .card { border: 1px solid #ddd; border-radius: 8px; padding: 1rem; }
    .badge { background: #1976d2; color: white; padding: 0.25rem 0.5rem; border-radius: 4px; font-size: 0.8rem; }
  `]
})
export class Projects {
  projectList = [
    { title: 'Visitor Logbook System', description: 'Digital kiosk and guard dashboard.', tech: 'PHP / MySQL' },
    { title: 'Campus Reservation System', description: 'Online room and facility booking.', tech: 'Laravel' },
    { title: 'Angular Portfolio', description: 'Component-based personal website.', tech: 'Angular' }
  ];
}
