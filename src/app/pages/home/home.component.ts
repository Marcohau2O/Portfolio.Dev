import {
  Component, HostListener, AfterViewInit, ElementRef, QueryList, ViewChildren, OnDestroy
} from '@angular/core';
import { RouterModule, RouterLink, RouterLinkActive, Router } from '@angular/router';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterLink, RouterLinkActive, RouterModule],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css'],
})
export class HomeComponent implements AfterViewInit, OnDestroy {

  constructor(private router: Router) {}

  goToProjects() {
    this.router.navigate(['/projects']);
  }

  goToContact() {
    this.router.navigate(['/contact']);
  }

  showScrollButton = false;

  @ViewChildren('animate') animateElements!: QueryList<ElementRef>;

  private mouseHandler = (e: MouseEvent) => {
    const cards = document.querySelectorAll('.glass-card');

    const x = e.clientX / window.innerWidth - 0.5;
    const y = e.clientY / window.innerHeight - 0.5;

    cards.forEach((card, index) => {
      const depth = (index + 1) * 6;

      (card as HTMLElement).style.transform =
        `translate(${x * depth}px, ${y * depth}px)`;
    });
  };

  @HostListener('window:scroll')
  onWindowScroll(): void {
    this.showScrollButton = window.scrollY > 500;
  }

  scrollToTop(): void {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  ngAfterViewInit(): void {

    window.addEventListener('mousemove', this.mouseHandler);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('animate-fade-up');
            entry.target.classList.remove('opacity-0');
          }
        });
      },
      { threshold: 0.1 }
    );

    this.animateElements.forEach((el) =>
      observer.observe(el.nativeElement)
    );
  }

  ngOnDestroy(): void {
    window.removeEventListener('mousemove', this.mouseHandler);
  }
}