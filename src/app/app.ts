import { Component, signal } from '@angular/core';
import { Header } from './header/header';
import { AboutMe } from './hero/about-me';
import { Projects } from './projects/projects';
import { Skills } from './skills/skills';
import { Contact } from './contact/contact';
import { Portfolio } from './portfolio/portfolio';

@Component({
  imports: [Header, AboutMe, Projects, Skills, Contact, Portfolio],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('Adrian Kim Hecto');
}
