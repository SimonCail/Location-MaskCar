import {Component, inject, OnInit} from '@angular/core';
import {ReservationService} from '../../../services/reservation.service';
import {ActivatedRoute, Router} from '@angular/router';
import {FormBuilder, FormGroup, ReactiveFormsModule, Validators} from '@angular/forms';
import {RetourService} from '../../../services/retour.service';
import {GetResponseReservationById} from '../../../models/Reservation';
import {MatStep, MatStepper, MatStepperNext, MatStepperPrevious} from '@angular/material/stepper';
import {MatFormField, MatInput, MatLabel} from '@angular/material/input';
import {MatButton} from '@angular/material/button';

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
    MatButton
  ],
  templateUrl: './retour.component.html',
  standalone: true,
  styleUrl: './retour.component.css'
})
export class RetourComponent implements OnInit {

  private readonly niveau_essence_values = [
    { value: 'vide', viewValue: 'Vide' },
    { value: 'quart', viewValue: '1/4 plein' },
    { value: 'moitie', viewValue: '1/2 plein' },
    { value: 'trois-quarts', viewValue: '3/4 plein' },
    { value: 'plein', viewValue: 'Plein' }
  ];

  private readonly etat_interieur_values = [
    { value: 'propre', viewValue: 'Propre' },
    { value: 'sale', viewValue: 'Sale' },
    { value: 'abime', viewValue: 'Abimé' }
  ];

  private readonly etat_exterieur_values = [
    { value: 'propre', viewValue: 'Propre' },
    { value: 'sale', viewValue: 'Sale' },
    { value: 'abime', viewValue: 'Abimé' }
  ];


  constructor() {
    this.retourForm = this.fb.group({
      kilometrage: ['', Validators.required],
      niveau_essence: ['', Validators.required],
      etat_interieur: ['', Validators.required],
      etat_exterieur: ['', Validators.required],
      commentaire: [''],
      date_retour: [new Date().toISOString().split('T')[0], Validators.required]
    });
  }

  // services
  private route = inject(ActivatedRoute);
  private reservationService = inject(ReservationService);
  private fb = inject(FormBuilder);
  private retourService = inject(RetourService);
  private router = inject(Router);

  reservation!: GetResponseReservationById;
  retourForm!: FormGroup;

  ngOnInit() {
    const id = this.route.snapshot.params['id'];
    this.reservationService.getReservationById(id).then(res => {
      this.reservation = res;

      this.retourForm = this.fb.group({
        kilometrage: [''],
        niveau_essence: [''],
        etat_interieur: [''],
        etat_exterieur: [''],
        commentaire: [''],
        date_retour: [new Date().toISOString().split('T')[0]]
      });
    });
  }

  async soumettreRetour() {
    const data = this.retourForm.value;

    await this.retourService.createRetour(this.reservation.data.reservation.id, data);
    alert('Retour enregistré avec succès');
    this.router.navigate(['/listeReservation']);
  }
}
