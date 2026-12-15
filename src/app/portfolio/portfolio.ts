import { Component } from '@angular/core';

@Component({
  selector: 'app-portfolio',
  standalone: true,
  imports: [],
  templateUrl: './portfolio.html',
  styleUrl: './portfolio.css',
})
export class Portfolio {
  portfolioList = [
    { title: 'Visitor Logbook System', description: 'Digital kiosk and guard dashboard.', tech: 'PHP / MySQL', image: '' },
    { title: 'Campus Reservation System', description: 'Online room and facility booking.', tech: 'Laravel', image: '' },
    { title: 'Angular Portfolio', description: 'Component-based personal website.', tech: 'Angular', image: '' },
    { title: 'E-Commerce Store', description: 'Online shopping with cart and checkout.', tech: 'React / Node', image: '' },
  ];
}
