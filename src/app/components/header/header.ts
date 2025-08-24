import { Component, OnInit, OnDestroy, HostListener, ElementRef, ViewChild } from '@angular/core';

@Component({
  selector: 'app-header',
  imports: [],
  templateUrl: './header.html',
  styleUrl: './header.css'
})
export class HeaderComponent implements OnInit, OnDestroy {
  @ViewChild('header', { static: true }) header!: ElementRef;
  @ViewChild('nav', { static: true }) nav!: ElementRef;

  isMobileMenuOpen = false;
  lastScrollY = 0;
  isDarkTheme = false;

  ngOnInit() {
    this.setupScrollEffects();
    this.setupActiveNavigation();
  }

  ngOnDestroy() {
    // Cleanup if needed
  }

  @HostListener('window:scroll', [])
  onWindowScroll() {
    const currentScrollY = window.scrollY;
    const header = this.header.nativeElement;

    // Add scrolled class for background change
    if (currentScrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }

    // Hide/show header on scroll
    if (currentScrollY > this.lastScrollY && currentScrollY > 100) {
      header.classList.add('hide');
    } else {
      header.classList.remove('hide');
    }

    this.lastScrollY = currentScrollY;
  }

  toggleMobileMenu() {
    this.isMobileMenuOpen = !this.isMobileMenuOpen;
    
    // Prevent body scroll when menu is open
    if (this.isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
  }

  closeMobileMenu() {
    this.isMobileMenuOpen = false;
    document.body.style.overflow = '';
  }

  setActiveLink(event: Event) {
    const clickedLink = event.target as HTMLElement;
    const allLinks = document.querySelectorAll('.nav-link');
    
    // Remove active class from all links
    allLinks.forEach(link => link.classList.remove('active'));
    
    // Add active class to clicked link
    if (clickedLink.classList.contains('nav-link')) {
      clickedLink.classList.add('active');
    }
  }

  toggleTheme() {
    this.isDarkTheme = !this.isDarkTheme;
    const themeIcon = document.querySelector('.theme-icon') as HTMLElement;
    
    if (this.isDarkTheme) {
      themeIcon.textContent = '☀️';
      document.documentElement.setAttribute('data-theme', 'light');
    } else {
      themeIcon.textContent = '🌙';
      document.documentElement.setAttribute('data-theme', 'dark');
    }

    // Add rotation animation
    themeIcon.style.transform = 'rotate(360deg)';
    setTimeout(() => {
      themeIcon.style.transform = '';
    }, 300);
  }

  private setupScrollEffects() {
    // Smooth scroll for navigation links
    const navLinks = document.querySelectorAll('a[href^="#"]');
    
    navLinks.forEach(link => {
      link.addEventListener('click', (e) => {
        e.preventDefault();
        const href = link.getAttribute('href');
        if (href) {
          const target = document.querySelector(href);
          if (target) {
            const headerHeight = this.header.nativeElement.offsetHeight;
            const targetPosition = (target as HTMLElement).offsetTop - headerHeight - 20;
            
            window.scrollTo({
              top: targetPosition,
              behavior: 'smooth'
            });
          }
        }
        
        // Close mobile menu if open
        this.closeMobileMenu();
      });
    });
  }

  private setupActiveNavigation() {
    // Set active navigation based on scroll position
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const sectionId = entry.target.getAttribute('id');
          
          // Remove active from all links
          navLinks.forEach(link => link.classList.remove('active'));
          
          // Add active to corresponding link
          const activeLink = document.querySelector(`a[href="#${sectionId}"]`);
          if (activeLink) {
            activeLink.classList.add('active');
          }
        }
      });
    }, {
      threshold: 0.6,
      rootMargin: '-80px 0px -80px 0px'
    });

    sections.forEach(section => observer.observe(section));
  }
}
