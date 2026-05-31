import { Component, } from '@angular/core';
import { RouterModule, RouterLink, RouterLinkActive, Router } from '@angular/router';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [RouterLink, RouterLinkActive, RouterModule],
  templateUrl: './about.component.html',
  styleUrl: './about.component.css',
})
export class AboutComponent {

  constructor(private router: Router) {}

  goToContact() {
    this.router.navigate(['/contact']);
  }
}
