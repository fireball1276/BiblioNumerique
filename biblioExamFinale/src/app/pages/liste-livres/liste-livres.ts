import { Component } from '@angular/core';
import { LivreItem } from '../../composant/livre-item/livre-item';
import { Book } from '../../models/books';
import { LivresService } from '../../services/livres-service';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-liste-livres',
  imports: [CommonModule, LivreItem, RouterModule],
  templateUrl: './liste-livres.html',
  styleUrl: './liste-livres.css',
})
export class ListeLivres {
  livres: Book[] = [];

  constructor(private livresService: LivresService, private router: Router) {}

  ngOnInit() {
    this.livres = this.livresService.getAll();
  }

  deleteBook(id: number) {
    this.livresService.delete(id);

    // Met à jour la liste
    this.livres = this.livresService.getAll();
  }

  bookDetails(id: number) {
    this.router.navigate(['/livres', id]);
  }
}
