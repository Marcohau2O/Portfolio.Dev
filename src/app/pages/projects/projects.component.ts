import { Component, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './projects.component.html',
  styleUrl: './projects.component.css',
})
export class ProjectsComponent {
  activeFilter = 'all';
  navShadow = false;

  setFilter(filter: string): void {
    this.activeFilter = filter;
  }

  @HostListener('window:scroll')
  onWindowScroll(): void {
    this.navShadow = window.scrollY > 20 
  }
}
