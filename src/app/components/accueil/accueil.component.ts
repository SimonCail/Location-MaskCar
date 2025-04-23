import { Component, inject, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CategorieService } from '../../services/categorie.service';
import { Categorie } from '../../models/Categorie';
import {NgForOf} from '@angular/common';

@Component({
  selector: 'app-accueil',
  imports: [RouterLink, NgForOf],
  templateUrl: './accueil.component.html',
  styleUrl: './accueil.component.css',
  standalone: true,
})
export class AccueilComponent implements OnInit {
  private categorieService = inject(CategorieService);

  categories: Categorie[] = [];
  images: string[] = [
    './assets/images/voiture_compact2.png',
    './assets/images/suv_confort.png',
    './assets/images/voiture_sport.png',
    './assets/images/402368-2021-chevrolet-corvette-removebg-preview.png',
    './assets/images/20240604_110451-scaled-removebg-preview.png',
    './assets/images/fourgon-compact-153839-removebg-preview.png',
    './assets/images/break.png',
    './assets/images/monospace-removebg-preview.png',
    './assets/images/pick-up-removebg-preview.png',
    './assets/images/voiture_compact2.png',
    './assets/images/suv_confort.png',
    './assets/images/voiture_sport.png',
    './assets/images/402368-2021-chevrolet-corvette-removebg-preview.png',
    './assets/images/20240604_110451-scaled-removebg-preview.png',
    './assets/images/fourgon-compact-153839-removebg-preview.png',
    './assets/images/break.png',
    './assets/images/monospace-removebg-preview.png',
    './assets/images/pick-up-removebg-preview.png',
    './assets/images/voiture_compact2.png',
    './assets/images/suv_confort.png',
    './assets/images/voiture_sport.png',
    './assets/images/break.png',
    './assets/images/monospace-removebg-preview.png',
    './assets/images/pick-up-removebg-preview.png',
  ];

  currentIndex = 0;
  intervalId: any;

  ngOnInit(): void {
    this.loadCategories();
    this.startAutoSlide();
  }

  // Charger les catégories depuis le service
  async loadCategories(): Promise<void> {
    const response = await this.categorieService.getCategories();
    this.categories = response.data;
  }

  // Obtenir les catégories visibles en fonction de l'index actuel
  get visibleCategories(): Categorie[] {
    return this.categories.slice(this.currentIndex, this.currentIndex + 3);
  }

  // Obtenir les images visibles en fonction de l'index actuel
  get visibleImages(): string[] {
    return this.images.slice(this.currentIndex, this.currentIndex + 3);
  }

  // Fonction pour passer à la catégorie suivante
  next(): void {
    this.currentIndex = (this.currentIndex + 3) % this.categories.length;
  }

  // Fonction pour passer à la catégorie précédente
  prev(): void {
    this.currentIndex =
      (this.currentIndex - 3 + this.categories.length) % this.categories.length;
  }

  // Démarrer le défilement automatique toutes les 3 secondes
  startAutoSlide(): void {
    this.intervalId = setInterval(() => {
      this.next();
    }, 3000); // Défilement toutes les 3 secondes
  }

  // Arrêter l'auto-défilement si nécessaire (par exemple lors d'un changement de page ou une autre interaction)
  stopAutoSlide(): void {
    if (this.intervalId) {
      clearInterval(this.intervalId);
    }
  }

  ngOnDestroy(): void {
    this.stopAutoSlide(); // Nettoyer l'intervalle à la destruction du composant
  }
}
