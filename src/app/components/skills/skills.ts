import { Component, OnInit } from '@angular/core';
import { Title, Meta } from '@angular/platform-browser';

@Component({
  selector: 'app-skills',
  imports: [],
  templateUrl: './skills.html',
  styleUrl: './skills.scss',
})
export class Skills implements OnInit {
  constructor(private title: Title, private meta: Meta) {}

  ngOnInit() {
    this.title.setTitle('Technical Stack & Skills | Muktadeer');
    this.meta.updateTag({ name: 'description', content: 'In-depth look at Muktadeer\'s full-stack architecture skills, including React, Angular, Node.js, Cloud Devops, and Backend infrastructure.' });
    this.meta.updateTag({ property: 'og:title', content: 'Technical Stack & Skills | Muktadeer' });
    this.meta.updateTag({ property: 'og:description', content: 'In-depth look at Muktadeer\'s full-stack architecture skills, including React, Angular, Node.js, Cloud Devops, and Backend infrastructure.' });
  }
}
