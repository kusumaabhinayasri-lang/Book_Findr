import { Component } from '@angular/core';
import { BookSearchComponent } from './book-search/book-search';
import { HttpClientModule } from '@angular/common/http';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [BookSearchComponent, HttpClientModule],
  template: `<app-book-search></app-book-search>`,
  styleUrls: ['./app.css']
})
export class AppComponent {}
