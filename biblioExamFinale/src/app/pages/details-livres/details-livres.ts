import { Component } from '@angular/core';
import { Book } from '../../models/books';
import { ActivatedRoute } from '@angular/router';
import { LivresService } from '../../services/livres-service';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-details-livres',
  imports: [RouterModule],
  templateUrl: './details-livres.html',
  styleUrl: './details-livres.css',
})
export class DetailsLivres {
  livre?: Book;

  constructor(private route: ActivatedRoute, private livresService: LivresService) {}

  ngOnInit() {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.livre = this.livresService.getById(id);
  }
}
