import { Component, OnInit, AfterViewInit } from '@angular/core';

@Component({
  selector: 'app-skills',
  imports: [],
  templateUrl: './skills.html',
  styleUrl: './skills.css'
})
export class SkillsComponent implements OnInit, AfterViewInit {

  ngOnInit() {
    this.setupIntersectionObserver();
  }

  ngAfterViewInit() {
    // Initial setup
  }

  private setupIntersectionObserver() {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          if (entry.target.classList.contains('main-skills')) {
            this.animateProgressBars();
          }
        }
      });
    }, {
      threshold: 0.3
    });

    // Observe main skills section
    const skillsSection = document.querySelector('.main-skills');
    if (skillsSection) {
      observer.observe(skillsSection);
    }
  }

  private animateProgressBars() {
    const progressBars = document.querySelectorAll('.progress-fill');
    
    progressBars.forEach((bar, index) => {
      const targetWidth = (bar as HTMLElement).getAttribute('data-width');
      if (targetWidth) {
        setTimeout(() => {
          (bar as HTMLElement).style.width = targetWidth + '%';
        }, index * 200); // Stagger the animations
      }
    });
  }
}
