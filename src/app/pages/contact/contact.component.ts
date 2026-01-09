import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [],
  templateUrl: './contact.component.html',
  styleUrl: './contact.component.css'
})
export class ContactComponent {

  //constructor(private router: Router) {}

  private router=inject(Router);

  goToHome() {
    this.router.navigate(['/home']);
  }
}
