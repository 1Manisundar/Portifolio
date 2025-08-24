import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-hero',
  imports: [],
  templateUrl: './hero.html',
  styleUrl: './hero.css'
})
export class HeroComponent implements OnInit {

  ngOnInit() {
    // Simple initialization - no heavy animations
    this.setupSmoothScrolling();
  }

  private setupSmoothScrolling() {
    // Simple smooth scroll for navigation links
    const buttons = document.querySelectorAll('.hero-btn[href^="#"]');
    
    buttons.forEach(button => {
      button.addEventListener('click', (e) => {
        e.preventDefault();
        const href = button.getAttribute('href');
        if (href) {
          const target = document.querySelector(href);
          if (target) {
            target.scrollIntoView({
              behavior: 'smooth',
              block: 'start'
            });
          }
        }
      });
    });
  }
}