import { Component, OnInit } from '@angular/core';
import { Title, Meta } from '@angular/platform-browser';

@Component({
  selector: 'app-work',
  imports: [],
  templateUrl: './work.html',
  styleUrl: './work.scss',
})
export class Work implements OnInit {
  constructor(private title: Title, private meta: Meta) {}

  ngOnInit() {
    this.title.setTitle('Featured Work & Projects | Muktadeer');
    this.meta.updateTag({ name: 'description', content: 'Discover Muktadeer\'s featured enterprise-grade solutions, architectural pipelines, and technical project implementations.' });
    this.meta.updateTag({ property: 'og:title', content: 'Featured Work & Projects | Muktadeer' });
    this.meta.updateTag({ property: 'og:description', content: 'Discover Muktadeer\'s featured enterprise-grade solutions, architectural pipelines, and technical project implementations.' });
  }
}
