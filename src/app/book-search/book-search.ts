import { Component } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-book-search',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './book-search.html',
  styleUrls: ['./book-search.css']
})
export class BookSearchComponent {
  searchTerm = '';
  books: any[] = [];
  loading = false;
  error = '';

  constructor(private http: HttpClient) {}

  searchBooks() {
    if (!this.searchTerm.trim()) return;
    this.loading = true;
    this.error = '';

    const url = `https://openlibrary.org/search.json?title=${encodeURIComponent(this.searchTerm)}`;
    this.http.get(url).subscribe({
      next: (data: any) => {
        this.books = data.docs.slice(0, 10);
        this.loading = false;
      },
      error: () => {
        this.error = 'Error fetching data. Please try again.';
        this.loading = false;
      }
    });
  }

  getCover(book: any) {
    return book.cover_i
      ? `https://covers.openlibrary.org/b/id/${book.cover_i}-M.jpg`
      : 'https://via.placeholder.com/150x200?text=No+Cover';
  }
}
