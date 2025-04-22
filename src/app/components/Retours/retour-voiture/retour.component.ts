import {Component, inject, OnInit, signal} from '@angular/core';
import {ReservationService} from '../../../services/reservation.service';
import {ActivatedRoute, Router} from '@angular/router';
import {FormBuilder, FormGroup, ReactiveFormsModule, Validators} from '@angular/forms';
import {RetourService} from '../../../services/retour.service';
import {GetResponseReservationById} from '../../../models/Reservation';
import {MatStep, MatStepper, MatStepperNext, MatStepperPrevious} from '@angular/material/stepper';
import {MatFormField, MatInput, MatLabel} from '@angular/material/input';
import {MatButton} from '@angular/material/button';
import {MatSelect} from "@angular/material/select";
import {MatOption} from "@angular/material/core";
import {VoitureService} from '../../../services/voiture.service';
import {Voiture} from '../../../models/Voiture';
import {MatSlideToggle} from '@angular/material/slide-toggle';
import {AvenantService} from '../../../services/avenant.service';

@Component({
  selector: 'app-retour-voiture',
  imports: [
    MatStepper,
    MatStep,
    MatStepperNext,
    MatButton,
    MatButton,
    MatButton,
    MatButton,
    MatFormField,
    MatInput,
    MatLabel,
    MatStepperPrevious,
    ReactiveFormsModule,
    MatFormField,
    MatButton,
    MatButton,
    MatButton,
    MatButton,
    MatOption,
    MatSelect,
    MatSlideToggle,
  ],
  templateUrl: './retour.component.html',
  standalone: true,
  styleUrl: './retour.component.css'
})
export class RetourComponent implements OnInit {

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

  // services
  private route = inject(ActivatedRoute);
  private reservationService = inject(ReservationService);
  private fb = inject(FormBuilder);
  private retourService = inject(RetourService);
  private router = inject(Router);
  protected voitureService = inject(VoitureService);
  protected avenantService = inject(AvenantService);

  voitureSignal = signal<Voiture[]>([]);

  constructor() {
    this.vehiculeEtat = this.fb.group({
      etat_vehicule: ['', Validators.required],
      remarques: ['']
    });

    this.retourForm = this.fb.group({
      kilometrage: [''],
      niveau_essence: [''],
      etat_interieur: [''],
      etat_exterieur: [''],
      commentaire: [''],
      date_retour: [new Date().toISOString().split('T')[0]]
    });

    this.avenantForm = this.fb.group({
      creerAvenant: [false],
      detail_penalite_avenant: ['', Validators.required],
      montant_a_payer_avenant: ['', Validators.required]
    });
  }


  reservation!: GetResponseReservationById;
  retourForm!: FormGroup;
  vehiculeEtat!: FormGroup;
  avenantForm!: FormGroup;

  ngOnInit() {
    const id = this.route.snapshot.params['id'];
    this.reservationService.getReservationById(id).then(res => {
      this.reservation = res;

      this.loadVoiture();
    });
  }

  async soumettreRetour() {
    const data = this.retourForm.value;

    await this.retourService.createRetour(this.reservation.data.reservation.id, data);
    alert('Retour enregistré avec succès');
    this.router.navigate(['/listeReservation']);
  }

  async loadVoiture() {
    const response = await this.voitureService.getVoituresByAgenceId(this.reservation.data.reservation.id);
    this.voitureSignal.set(response);
  }

  getUniqueEtats(voitures: Voiture[]): string[] {
    const etatsSet = new Set<string>();
    voitures.forEach(voiture => etatsSet.add(voiture.etat));
    return Array.from(etatsSet);
  }

  async soumettreAvenant(){
    const data = this.avenantForm.value;
    const idReservation = this.reservation.data.reservation.id;
    if(data.creerAvenant) {
      await this.avenantService.createAvenant(data, idReservation);
      console.log("Avenant créé avec succès");
    }
    else{
      console.log("Pas d'avenant");
    }

  }
}
