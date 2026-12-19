import { Component } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-skills',
  styleUrl: './skills.css',
  templateUrl: './skills.html',
})
export class Skills {
  skills = [
    { name: 'Angular', level: 20 },
    { name: 'TypeScript', level: 25 },
    { name: 'HTML/CSS', level: 20 },
    { name: 'JavaScript', level: 25 },
    { name: 'Node.js', level: 25 },
    { name: 'Laravel', level: 20 },
    { name: 'PHP / MySQL', level: 35 },
    { name: 'Git', level: 10 },
  ];
}
