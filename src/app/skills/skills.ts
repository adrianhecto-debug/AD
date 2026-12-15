import { Component } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-skills',
  styleUrl: './skills.css',
  templateUrl: './skills.html',
})
export class Skills {
  skills = [
    { name: 'Angular', level: 90 },
    { name: 'TypeScript', level: 85 },
    { name: 'HTML/CSS', level: 80 },
    { name: 'JavaScript', level: 85 },
    { name: 'Node.js', level: 75 },
    { name: 'Laravel', level: 70 },
    { name: 'PHP / MySQL', level: 75 },
    { name: 'Git', level: 80 },
  ];
}
