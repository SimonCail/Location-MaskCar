import {Component, inject, OnInit} from '@angular/core';
import {VoitureService} from '../../../services/voiture.service';
import {ActivatedRoute, Router} from '@angular/router';
import {Voiture} from '../../../models/Voiture';

@Component({
  selector: 'app-detail-voiture',
  imports: [],
  templateUrl: './detail-voiture.component.html',
  standalone: true,
  styleUrl: './detail-voiture.component.css'
})
export class DetailVoitureComponent implements OnInit {
  private route = inject(ActivatedRoute);
  private voitureService = inject(VoitureService);
  private router = inject(Router);

  voitureId!: number;
  voitureData?: Voiture;

  ngOnInit(): void {
    this.loadVoitureDetails();
  }

  private async loadVoitureDetails() {
    console.log('Chargement des détails de la voiture...');
    this.voitureId = Number(this.route.snapshot.paramMap.get('id'));

    try {
      const res = await this.voitureService.getVoitureById(this.voitureId);
      console.log('Réponse de la voiture:', res.data);
      this.voitureData = res.data;
      console.log('Détails de la voiture:', this.voitureData);
    } catch (error) {
      console.error('Erreur lors de la récupération des détails de la voiture', error);
    }
  }
}
