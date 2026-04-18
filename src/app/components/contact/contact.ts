import { Component, OnInit } from '@angular/core';
import { Title, Meta } from '@angular/platform-browser';

@Component({
  selector: 'app-contact',
  imports: [],
  templateUrl: './contact.html',
  styleUrl: './contact.scss',
})
export class Contact implements OnInit {
  constructor(private title: Title, private meta: Meta) {}

  ngOnInit() {
    this.title.setTitle('Contact Muktadeer | Professional Resume');
    this.meta.updateTag({ name: 'description', content: 'Get in touch with Muktadeer for architectural project consulting, freelance opportunities, or download my resume.' });
    this.meta.updateTag({ property: 'og:title', content: 'Contact Muktadeer | Professional Resume' });
    this.meta.updateTag({ property: 'og:description', content: 'Get in touch with Muktadeer for architectural project consulting, freelance opportunities, or download my resume.' });
  }
}
