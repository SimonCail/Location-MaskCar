import {Component, inject, OnInit, signal} from '@angular/core';
import {Agence} from '../../../models/Agence';
import {AgenceService} from '../../../services/agence.service';
import {RouterLink} from '@angular/router';

@Component({
  selector: 'app-liste-agence',
  imports: [
    RouterLink
  ],
  templateUrl: './liste-agence.component.html',
  standalone: true,
  styleUrl: './liste-agence.component.css'
})
export class ListeAgenceComponent implements OnInit {
  /**
   * Liste des agences
   */
  agences = signal<Agence[]>([]);
  /**
   * Service d'agence
   * @private
   */
  private agenceService = inject(AgenceService);

  /**
   * Filtres de recherche pour les agences avec les champs suivants :
   * - nom_agence
   * - ville_agence
   * - code_postal_agence
   * @private
   */
  filters = {
    nom_agence: '',
    ville_agence: '',
    code_postal_agence: '',
  };

  /**
   * methode ngOnInit qui est appelée lors de l'initialisation du composant
   * @returns void
   */
  ngOnInit(): void {
    this.loadAgences();
  }
  /**
   * Methode pour charger les agences
   * @returns Promise<void>
   */
  async loadAgences(): Promise<void> {
    try {
      const response = await this.agenceService.getAgences(this.filters);
      console.log('Données récupérées :', response);
      this.agences.set(response);
    } catch (error) {
      console.error('Erreur lors du chargement des agences :', error);
    }
  }
}
