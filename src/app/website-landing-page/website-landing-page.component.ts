import { Component, ElementRef, HostListener, inject, QueryList, ViewChildren } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet,RouterLink, RouterLinkActive } from '@angular/router';
import { Router } from '@angular/router';


@Component({
  selector: 'app-website-landing-page',
  standalone: true,
  imports: [CommonModule,RouterOutlet,RouterLink, RouterLinkActive],
  templateUrl: './website-landing-page.component.html',
  styleUrls: ['./website-landing-page.component.css']
})
export class WebsiteLandingPageComponent {

  private router=inject(Router);

  // Use ONE property consistently
  isDropdownOpen = false;


  isServicesOpen = false; isCompanyOpen = false;
   toggleDropdown(menu: 'services' | 'company', event: MouseEvent) 
   { event.preventDefault(); if (menu === 'services') 
    { this.isServicesOpen = !this.isServicesOpen; this.isCompanyOpen = false; } 
    else if (menu === 'company')
       { this.isCompanyOpen = !this.isCompanyOpen; this.isServicesOpen = false; }
   }

  @ViewChildren('reveal') revealElements!: QueryList<ElementRef>;

  /*toggleDropdown(event: MouseEvent) {
    event.preventDefault();
    this.isDropdownOpen = !this.isDropdownOpen;   // ✅ matches HTML binding
  }*/

  @HostListener('window:scroll')
  onScroll() {
    this.revealElements.forEach(el => {
      const rect = el.nativeElement.getBoundingClientRect();
      if (rect.top < window.innerHeight - 100) {
        el.nativeElement.classList.add('active');
      }
    });
  }

  openAdminModule() {
    console.log('Admin Module clicked');
    // Example: this.router.navigate(['/admin']);
  }

  activeIndex: number | null = null;

  accordionItems = [
    { title: '01. Agile Software Development', content: 'Accelerate innovation with adaptive, sprint-driven software solutions tailored to your evolving business needs.' },
    { title: '02. Custom eCommerce Development', content: 'Build scalable, secure, and conversion-optimized eCommerce platforms tailored to your business model.' },
    { title: '03. Mobile Application Development', content: 'Launch high-performance, cross-platform mobile apps that connect, engage, and convert users on the go.' },
    { title: '04. Node.js Development', content: 'Build fast, scalable backend systems using Node.js and modern JavaScript frameworks.' },
    { title: '05. CMS Development', content: 'Deliver flexible content management systems tailored to your business workflows and branding.' },
    { title: '06. MVP Development', content: 'Validate your product idea quickly with lean MVP development focused on core features and user feedback.' },
    { title: '07. Enterprise Application Development', content: 'Design and deploy robust enterprise-grade applications that scale with your organization’s growth.' }
  ];

  toggleAccordion(index: number): void {
    this.activeIndex = this.activeIndex === index ? null : index;
  }

  onViewMore(): void {
    console.log('Explore More clicked');
  }

  onSendMessage(event: Event): void {
    event.preventDefault();
    console.log('Message sent');
  }

   goToContact() {
    this.router.navigate(['/contact']);
  }
}
