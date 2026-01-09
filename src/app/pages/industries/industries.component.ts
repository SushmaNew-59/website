import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-industries',
  standalone: true,
  imports: [],
  templateUrl: './industries.component.html',
  styleUrl: './industries.component.css'
})
export class IndustriesComponent {

  
  private router=inject(Router);

  goToHome() {
    this.router.navigate(['/home']);
  }


}
