import { Injectable } from '@angular/core';
import { Book, books } from '../models/books';

@Injectable({
  providedIn: 'root',
})
export class LivresService {
  private _books: Book[] = books;

  getAll(): Book[] {
    return this._books;
  }

  getById(livreId: number): Book | undefined {
    return this._books.find(b => b.id === livreId);
  }

  add(livre: Book): void {
    livre.id = this._books.length + 1;
    this._books.push(livre);
  }

  delete(livreId: number): Book[] {
    this._books = this._books.filter(b => b.id !== livreId);
    return this._books;
  }
}
