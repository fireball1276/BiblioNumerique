import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Book } from '../../models/books';
import {MatButtonModule} from '@angular/material/button';
import {MatCardModule} from '@angular/material/card';

@Component({
  selector: 'app-livre-item',
  imports: [MatButtonModule, MatCardModule],
  templateUrl: './livre-item.html',
  styleUrl: './livre-item.css',
})
export class LivreItem {
  @Input() livre!: Book;
  @Output() deleteEmitter = new EventEmitter<number>();
  @Output() detailsEmitter = new EventEmitter<number>();

  onDelete() {
    this.deleteEmitter.emit(this.livre.id);
  }

  onDetails() {
    this.detailsEmitter.emit(this.livre.id);
  }
}
