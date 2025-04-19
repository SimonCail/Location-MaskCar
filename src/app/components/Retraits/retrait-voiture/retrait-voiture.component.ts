import {Component, inject, OnInit} from '@angular/core';
import {GetResponseReservationById} from '../../../models/Reservation';
import {ReservationService} from '../../../services/reservation.service';
import {ActivatedRoute, Router} from '@angular/router';
import {FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators} from '@angular/forms';
import {RetraitService} from '../../../services/retrait.service';
import {MatStep, MatStepper, MatStepperModule, MatStepperNext, MatStepperPrevious} from '@angular/material/stepper';
import {join} from '@angular/compiler-cli';
import {MatFormField, MatInput, MatInputModule} from '@angular/material/input';
import {MatButton, MatButtonModule} from '@angular/material/button';
import {MatFormFieldModule, MatLabel} from '@angular/material/form-field';
import {CommonModule, NgClass, NgIf} from '@angular/common';
import {MatOption} from '@angular/material/core';
import {MatSelect, MatSelectModule} from '@angular/material/select';
import {VoitureService} from "../../../services/voiture.service";
import {GetResponseVoiture, Voiture} from "../../../models/Voiture";
import {MatCard, MatCardContent, MatCardHeader, MatCardModule} from "@angular/material/card";
import {MatProgressSpinner, MatProgressSpinnerModule} from "@angular/material/progress-spinner";

@Component({
  selector: 'app-retrait-voiture',
  imports: [
    MatStepper,
    MatStep,
    MatButton,
    MatStepperNext,
    MatFormField,
    MatLabel,
    MatInput,
    MatFormField,
    FormsModule,
    MatButton,
    MatStepperPrevious,
    MatButton,
    MatButton,
    MatButton,
    MatButton,
    ReactiveFormsModule,
    MatButton,
    MatButton,
    MatButton,
    NgIf,
    MatSelect,
    MatOption,
    MatOption,
    NgClass,
    MatCard,
    MatCardHeader,
    MatCardContent,
    MatProgressSpinner,
    MatCard,
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    MatStepperModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatSelectModule,
    MatCardModule,
    MatProgressSpinnerModule
  ],
  templateUrl: './retrait-voiture.component.html',
  standalone: true,
  styleUrl: './retrait-voiture.component.css'
})
export class RetraitVoitureComponent implements OnInit{

  protected readonly niveau_essence_values = [
    { value: 'Vide', viewValue: 'Vide' },
    { value: '1/4 plein', viewValue: '1/4 plein' },
    { value: '1/2 plein', viewValue: '1/2 plein' },
    { value: '3/4 plein', viewValue: '3/4 plein' },
    { value: 'Plein', viewValue: 'Plein' }
  ];

  protected readonly etat_interieur_values = [
    { value: 'Propre', viewValue: 'Propre' },
    { value: 'Sale', viewValue: 'Sale' },
    { value: 'Abimé', viewValue: 'Abimé' }
  ];

  protected readonly etat_exterieur_values = [
    { value: 'Propre', viewValue: 'Propre' },
    { value: 'Sale', viewValue: 'Sale' },
    { value: 'Abimé', viewValue: 'Abimé' }
  ];


  constructor() {
    this.retraitForm = this.fb.group({
      kilometrage: ['', Validators.required],
      niveau_essence: ['', Validators.required],
      etat_interieur: ['', Validators.required],
      etat_exterieur: ['', Validators.required],
      commentaire: [''],
      date_retrait: [new Date().toISOString().split('T')[0], Validators.required]
    });
  }

  // services
  private route = inject(ActivatedRoute);
  private reservationService = inject(ReservationService);
  private fb = inject(FormBuilder);
  private retraitService = inject(RetraitService);
  private router = inject(Router);
  private voitureService = inject(VoitureService);



  reservation!: GetResponseReservationById;
  retraitForm!: FormGroup;
  selectionForm!: FormGroup;
  voituresDisponibles!: GetResponseVoiture;
  voitureSelectionnee?: Voiture;


  ngOnInit() {
    const id = this.route.snapshot.params['id'];
    this.reservationService.getReservationById(id).then(res => {
      console.log('Réservation récupérée :', res);
      this.reservation = res;

      const agenceId = this.reservation.data.reservation.agence.id;

      if (!agenceId) {
        console.error("Aucune agence trouvée dans la réservation");
        return;
      }

      this.voitureService.loadVoituresByAgence(agenceId).then(voitures => {
        console.log('Voitures disponibles :', voitures);
        this.voituresDisponibles = voitures;

        this.selectionForm = this.fb.group({
          voiture: [null, Validators.required]
        });
      });



      this.retraitForm = this.fb.group({
        kilometrage: ['', Validators.required],
        niveau_essence: ['', Validators.required],
        etat_interieur: ['', Validators.required],
        etat_exterieur: ['', Validators.required],
        commentaire: [''],
        date_retrait: [new Date().toISOString().split('T')[0], Validators.required]
      });
    });
  }


  async soumettreRetrait() {
    const data = this.retraitForm.value;
    data.voiture_id = this.voitureSelectionnee?.id;


    await this.retraitService.createRetrait(this.reservation.data.reservation.id, data);
    alert("Retrait enregistré !");
    this.router.navigate(['/listeReservation']);
  }

  selectionnerVoiture(voiture: Voiture) {
    this.voitureSelectionnee = voiture;
    console.log("Voiture sélectionnée :", this.voitureSelectionnee);
  }
}
