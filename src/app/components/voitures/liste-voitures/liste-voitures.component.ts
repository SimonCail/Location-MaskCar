import {Component, inject, OnInit, signal} from '@angular/core';
import {Voiture} from '../../../models/Voiture';
import {ActivatedRoute, RouterLink} from '@angular/router';
import {VoitureService} from '../../../services/voiture.service';

@Component({
  selector: 'app-liste-voitures',
  imports: [
    RouterLink
  ],
  templateUrl: './liste-voitures.component.html',
  standalone: true,
  styleUrl: './liste-voitures.component.css'
})
export class ListeVoituresComponent implements OnInit {
  /**
   * Signal pour stocker les voitures
   */
  voitures = signal<Voiture[]>([]);
  /**
   * Service de voitures qui permet de récupérer les données des voitures
   * @private
   */
  private voitureService = inject(VoitureService);
  /**
   * Route qui permet de récupérer les paramètres de la route
   * @private
   */
  private route = inject(ActivatedRoute);

  /**
   * Méthode ngOnInit qui est appelée lors de l'initialisation du composant
   */
  ngOnInit(): void {
    const agenceId = this.route.snapshot.paramMap.get('id');
    if (agenceId) {
      this.loadVoitures(parseInt(agenceId, 10));
    }
  }

  /**
   * Méthode pour charger les voitures d'une agence
   * @param agenceId
   */
  async loadVoitures(agenceId: number): Promise<void> {
    try {
      const result = await this.voitureService.getVoituresByAgenceId(agenceId);
      console.log('Voitures récupérées :', result);
      this.voitures.set(result);
    } catch (error) {
      console.error('Erreur lors du chargement des voitures :', error);
    }
  }
}
