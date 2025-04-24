import { Component, inject, OnInit, OnDestroy } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CategorieService } from '../../services/categorie.service';
import { Categorie } from '../../models/Categorie';
import { NgForOf } from '@angular/common';

@Component({
  selector: 'app-accueil',
  imports: [RouterLink, NgForOf],
  templateUrl: './accueil.component.html',
  styleUrls: ['./accueil.component.css'],
  standalone: true,
})
export class AccueilComponent implements OnInit, OnDestroy {
  private categorieService = inject(CategorieService);

  categories: Categorie[] = [];
  images: string[] = [
    './assets/images/voiture_compact2.png',
    './assets/images/v5-removebg-preview.png',
    './assets/images/suv_confort.png',
    './assets/images/monospace-removebg-preview.png',
    './assets/images/fourgon-compact-153839-removebg-preview.png',
    './assets/images/20240604_110451-scaled-removebg-preview.png',
    './assets/images/voiture_sport.png',
    './assets/images/break.png',
    './assets/images/pick-up-removebg-preview.png',
  ];

  currentIndex = 0;
  autoSlideInterval: any;

  ngOnInit(): void {
    this.loadCategories();
    this.startAutoSlide();
  }

  ngOnDestroy(): void {
    if (this.autoSlideInterval) {
      clearInterval(this.autoSlideInterval);
    }
  }

  async loadCategories(): Promise<void> {
    const response = await this.categorieService.getCategories();
    this.categories = response.data;
  }

  get visibleCategories(): Categorie[] {
    return this.categories.slice(this.currentIndex, this.currentIndex + 3);
  }

  get visibleImages(): string[] {
    return this.images.slice(this.currentIndex, this.currentIndex + 3);
  }

  next(): void {
    if (this.currentIndex + 3 >= this.categories.length) {
      this.currentIndex = 0;
    } else {
      this.currentIndex += 3;
    }
  }

  prev(): void {
    if (this.currentIndex === 0) {
      this.currentIndex = this.categories.length - 3;
    } else {
      this.currentIndex -= 3;
    }
  }

  goTo(index: number): void {
    this.currentIndex = index;
  }

  get totalPages(): number[] {
    const pages = Math.ceil(this.categories.length / 3);
    return Array.from({ length: pages }, (_, i) => i);
  }

  startAutoSlide(): void {
    this.autoSlideInterval = setInterval(() => {
      this.next();
    }, 5000);
  }
}
