import { Component, PLATFORM_ID, Inject, signal, OnInit } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { RouterOutlet } from '@angular/router';
import { Meta, Title } from '@angular/platform-browser';
import AOS from 'aos';
import { Navbar } from './components/navbar/navbar';
import { Footer } from './components/footer/footer';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Navbar, Footer],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App implements OnInit {
  protected readonly title = signal('Muktadeer | Digital Architect');

  constructor(
    private titleService: Title,
    private metaService: Meta,
    @Inject(PLATFORM_ID) private platformId: Object
  ) {
    this.addSEOTags();
  }

  ngOnInit() {
    if (isPlatformBrowser(this.platformId)) {
      AOS.init({
        duration: 1000,
        once: true,
        offset: 50,
      });
    }
  }

  private addSEOTags() {
    this.titleService.setTitle('Muktadeer | Digital Architect');
    this.metaService.addTags([
      { name: 'description', content: 'Muktadeer is a Full Stack Developer crafting engineered experiences through code and architecture.' },
      { name: 'keywords', content: 'Muktadeer, Portfolio, Full Stack Developer, Digital Architect, Angular, Tailwind, Web Development, Software Engineer' },
      { name: 'author', content: 'Muktadeer' },
      { property: 'og:title', content: 'Muktadeer | Digital Architect' },
      { property: 'og:description', content: 'Full Stack Developer crafting engineered experiences through code and architecture.' },
      { property: 'og:type', content: 'website' },
      { name: 'twitter:card', content: 'summary_large_image' },
      { name: 'twitter:title', content: 'Muktadeer | Digital Architect' },
      { name: 'twitter:description', content: 'Full Stack Developer crafting engineered experiences through code and architecture.' }
    ]);
  }
}
