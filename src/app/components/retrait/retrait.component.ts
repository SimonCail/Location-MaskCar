import { Component, inject } from '@angular/core';
import {FormBuilder, FormGroup, ReactiveFormsModule, Validators} from '@angular/forms';
import { ReservationService } from '../../services/reservation.service';
import { Reservation } from '../../models/Reservation';
import { Retrait } from '../../models/Retrait';
import {DatePipe, NgIf} from '@angular/common';

@Component({
  selector: 'app-retrait',
  templateUrl: './retrait.component.html',
  styleUrls: ['./retrait.component.css'],
  imports: [
    ReactiveFormsModule,
    DatePipe,
    NgIf
  ],
  standalone: true
})
export class RetraitComponent {
  private fb = inject(FormBuilder);
  private reservationService = inject(ReservationService);

  searchForm: FormGroup = this.fb.group({
    nom: [''],
    prenom: [''],
    id: [''],
    date_debut: [''],
    date_fin: [''],
    voiture_id: [''],
    options: [''],
  });


  retraitForm: FormGroup = this.fb.group({
    kilometrage: ['', Validators.required],
    niveau_essence: ['', Validators.required],
    etat_interieur: ['', Validators.required],
    etat_exterieur: ['', Validators.required],
    commentaire: ['']
  });

  reservation: Reservation | null = null;
  message: string = '';
  retraitEffectue = false;

  async rechercherReservation() {
    this.message = '';
    this.reservation = null;

    const { nom, prenom, id } = this.searchForm.value;

    if (id) {
      // Search by reservation number
      try {
        this.reservation = await this.reservationService.getByNumero(id);
      } catch (error) {
        this.message = 'Erreur lors de la recherche par numéro.';
        console.error(error);
      }
    } else if (nom && prenom) {
      // Search by name and surname
      try {
        this.reservation = await this.reservationService.getByNomPrenom(nom, prenom);
      } catch (error) {
        this.message = 'Erreur lors de la recherche par nom et prénom.';
        console.error(error);
      }
    } else {
      // Validation message if no input is provided
      this.message = 'Veuillez renseigner le nom et le prénom ou le numéro de réservation.';
    }

    if (!this.reservation) {
      this.message = 'Aucune réservation trouvée.';
    }
  }
}
