import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-home',
  standalone: true,          // ✅ REQUIRED
  imports: [CommonModule],   // ✅ safe default
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent {

  onViewMore() {
    console.log('Explore More');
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


}
