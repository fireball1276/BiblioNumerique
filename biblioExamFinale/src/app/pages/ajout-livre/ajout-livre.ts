import { Component } from '@angular/core';
import { FormControl, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { LivresService } from '../../services/livres-service';
import { Book } from '../../models/books';
import { Router } from '@angular/router';
import { RouterModule } from '@angular/router';


@Component({
  selector: 'app-ajout-livre',
  imports: [ReactiveFormsModule, CommonModule, RouterModule],
  templateUrl: './ajout-livre.html',
  styleUrl: './ajout-livre.css',
})
export class AjoutLivre {
  livre: Book = {
    id: 0,
    title: '',
    subtitle: '',
    authors: '',
    image: '',
    url: ''
  };

  constructor(private livresService: LivresService, private router: Router) {}

  ajoutForm = new FormGroup({
    titre: new FormControl('', [Validators.required, Validators.minLength(2), Validators.pattern('^[A-Za-zÀ-ÖØ-öø-ÿ\\s-]+$')]), // Auncun chiffres autorisés
    auteur: new FormControl('', [Validators.required, Validators.minLength(2), Validators.pattern('^[A-Za-zÀ-ÖØ-öø-ÿ\\s-]+$')]), // Auncun chiffres autorisés
    image: new FormControl('', [Validators.pattern('https?://.+')]), // Doit être un lien (commençant par http:// ou https://)
    sousTitre: new FormControl(''),
    url: new FormControl('', [Validators.pattern('https?://.+')]), // Doit être un lien (commençant par http:// ou https://)
  });

  onSubmit() {
    // Pas besoinn de vérification ici, le bouton d'envoi est désactivé si le formulaire est invalide
    this.livre.title = this.ajoutForm.value.titre || '';
    this.livre.subtitle = this.ajoutForm.value.sousTitre || '';
    this.livre.authors = this.ajoutForm.value.auteur || '';
    this.livre.image = this.ajoutForm.value.image || '';
    this.livre.url = this.ajoutForm.value.url || '';
    this.livresService.add(this.livre);

    // Retour à la liste des livres
    this.router.navigate(['/livres']);
  }
}
