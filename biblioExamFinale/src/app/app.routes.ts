import { Routes } from '@angular/router';
import { Accueil } from './pages/accueil/accueil';
import { ListeLivres } from './pages/liste-livres/liste-livres';
import { DetailsLivres } from './pages/details-livres/details-livres';
import { AjoutLivre } from './pages/ajout-livre/ajout-livre';
import { NotFound } from './pages/not-found/not-found';

export const routes: Routes = [
    {
        path: "",
        component: Accueil
    },
    {
        path: "accueil",
        component: Accueil
    },
    {
        path: "livres",
        component: ListeLivres
    },
    {
        path: "livres/:id",
        component: DetailsLivres
    },
    {
        path: "ajout-livre",
        component: AjoutLivre
    },
    {
        path: "**",
        component: NotFound
    }
];
