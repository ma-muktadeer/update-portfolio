import { Component, OnInit } from '@angular/core';
import { Title, Meta } from '@angular/platform-browser';

@Component({
  selector: 'app-home',
  imports: [],
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class Home implements OnInit {
  constructor(private title: Title, private meta: Meta) { }

  ngOnInit() {
    this.title.setTitle('Muktadeer - Senior Software Developer | Professional Portfolio');
    this.meta.updateTag({ name: 'description', content: 'Explore the portfolio of Muktadeer, a Senior Software Developer showcasing enterprise-grade solutions and modern web applications.' });
    this.meta.updateTag({ property: 'og:title', content: 'Muktadeer - Senior Software Developer | Professional Portfolio' });
    this.meta.updateTag({ property: 'og:description', content: 'Explore the portfolio of Muktadeer, a Senior Software Developer showcasing enterprise-grade solutions and modern web applications.' });
  }
}
