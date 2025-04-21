import {Component, inject, OnInit} from '@angular/core';
import {VoitureService} from '../../../services/voiture.service';
import {ActivatedRoute, Router} from '@angular/router';
import {FormBuilder, FormGroup, ReactiveFormsModule} from '@angular/forms';
import {Voiture} from '../../../models/Voiture';

@Component({
  selector: 'app-update-voiture',
  imports: [
    ReactiveFormsModule
  ],
  templateUrl: './update-voiture.component.html',
  standalone: true,
  styleUrl: './update-voiture.component.css'
})
export class UpdateVoitureComponent implements OnInit {

  constructor() {
    this.form = this.fb.group({
      etat: [''],
      kilometrage: [''],
    });
  }

  private voitureService = inject(VoitureService);
  private route = inject(ActivatedRoute);
  private fb = inject(FormBuilder);
  private router = inject(Router);

  form!: FormGroup;
  voitureId!: number;
  voitureData!: Voiture;

  ngOnInit(): void {
    this.voitureId = Number(this.route.snapshot.paramMap.get('id'));

    this.voitureService.getVoitureById(this.voitureId).then(response => {
      this.voitureData = response.data;
      console.log("Voiture recuperer", this.voitureData);

      this.form.patchValue({
        etat: this.voitureData.etat,
        kilometrage: this.voitureData.kilometrage,
      });
    }).catch(error => {
      console.error('Erreur lors du chargement de la voiture', error);
    });
  }

  async onSubmit() {
    this.voitureId = Number(this.route.snapshot.paramMap.get('id'));

    try {
      this.voitureData = (await this.voitureService.getVoitureById(this.voitureId)).data;
      console.log("Voiture recuperer", this.voitureData);

      const updatedVoiture: Voiture = {
        ...this.voitureData,
        etat: this.form.value.etat,
        kilometrage: this.form.value.kilometrage,
      };

      await this.voitureService.updateVoiture(this.voitureId, updatedVoiture);
      console.log("Voiture mise à jour avec succès");
      await this.router.navigate(['/listeVoituresAgence', this.voitureData.agence.id]);
    } catch (error) {
      console.error('Erreur lors de la mise à jour de la voiture', error);
    }
  }


}


