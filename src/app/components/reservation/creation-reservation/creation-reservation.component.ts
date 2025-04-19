import {Component, inject, OnInit, signal} from '@angular/core';
import {MatStep, MatStepper, MatStepperNext} from '@angular/material/stepper';
import {FormBuilder, FormGroup, ReactiveFormsModule} from '@angular/forms';
import {MatOption} from '@angular/material/core';
import {MatLabel} from '@angular/material/form-field';
import {MatSelect} from '@angular/material/select';
import {MatFormField} from '@angular/material/input';
import {AgenceService} from '../../../services/agence.service';
import {Agence, GetResponseAgence} from '../../../models/Agence';
import {MatButton} from '@angular/material/button';

@Component({
  selector: 'app-creation-reservation',
  imports: [
    MatStepper,
    MatStep,
    ReactiveFormsModule,
    MatFormField,
    MatSelect,
    MatLabel,
    MatOption,
    MatStepperNext,
    MatButton
  ],
  templateUrl: './creation-reservation.component.html',
  standalone: true,
  styleUrl: './creation-reservation.component.css'
})
export class CreationReservationComponent implements OnInit {

  private fb = inject(FormBuilder);
  private agenceService = inject(AgenceService);

  agenceForm!: FormGroup;
  agence = signal<Agence[]>([]);

  ngOnInit(): void {
    this.loadAgence();



    this.agenceForm = this.fb.group({
      agence: [null],
    });


  }

  async loadAgence(){
    try {
      const response = await this.agenceService.getAgences();
      console.log('Données récupérées :', response);
      this.agence.set(response);
    } catch (error) {
      console.error('Erreur lors du chargement des agences :', error);
    }
  }



}
