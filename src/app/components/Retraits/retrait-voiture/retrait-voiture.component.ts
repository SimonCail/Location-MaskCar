import {Component, inject, OnInit} from '@angular/core';
import {GetResponseReservationById} from '../../../models/Reservation';
import {ReservationService} from '../../../services/reservation.service';
import {ActivatedRoute, Router} from '@angular/router';
import {FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators} from '@angular/forms';
import {RetraitService} from '../../../services/retrait.service';
import {MatStep, MatStepper, MatStepperNext, MatStepperPrevious} from '@angular/material/stepper';
import {join} from '@angular/compiler-cli';
import {MatFormField, MatInput} from '@angular/material/input';
import {MatButton} from '@angular/material/button';
import {MatLabel} from '@angular/material/form-field';
import {NgIf} from '@angular/common';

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
    NgIf
  ],
  templateUrl: './retrait-voiture.component.html',
  standalone: true,
  styleUrl: './retrait-voiture.component.css'
})
export class RetraitVoitureComponent implements OnInit{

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



  reservation!: GetResponseReservationById;
  retraitForm!: FormGroup;

  ngOnInit() {
    const id = this.route.snapshot.params['id'];
    this.reservationService.getReservationById(id).then(res => {
      this.reservation = res;

      this.retraitForm = this.fb.group({
        kilometrage: [''],
        niveau_essence: [''],
        etat_interieur: [''],
        etat_exterieur: [''],
        commentaire: [''],
        date_retrait: [new Date().toISOString().split('T')[0]]
      });
    });
  }

  async soumettreRetrait() {
    const data = this.retraitForm.value;

    await this.retraitService.createRetrait(this.reservation.data.reservation.id, data);
    alert("Retrait enregistré !");
    this.router.navigate(['/listeReservation']);
  }
}
