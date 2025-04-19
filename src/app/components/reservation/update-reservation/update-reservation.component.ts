import {Component, inject, OnInit} from '@angular/core';
import {ActivatedRoute, Router} from '@angular/router';
import {ReservationService} from '../../../services/reservation.service';
import {FormBuilder, FormGroup, ReactiveFormsModule, Validators} from '@angular/forms';
import {Reservation} from '../../../models/Reservation';

@Component({
  selector: 'app-update-reservation',
  imports: [
    ReactiveFormsModule
  ],
  templateUrl: './update-reservation.component.html',
  standalone: true,
  styleUrl: './update-reservation.component.css'
})
export class UpdateReservationComponent implements OnInit {

  constructor() {
    this.form = this.fb.group({
      debut_location: ['', Validators.required],
      fin_location: ['', Validators.required],
      voiture: ['', Validators.required],
      options: [[], Validators.required],
      garantie: ['', Validators.required],
      client: ['', Validators.required],
    });
  }

  private reservationService = inject(ReservationService);
  private route = inject(ActivatedRoute);
  private fb = inject(FormBuilder);
  private router = inject(Router);

  form!: FormGroup;
  reservationId!: number;
  reservationData!: Reservation;

  async ngOnInit() {
    this.reservationId = Number(this.route.snapshot.paramMap.get('id'));

    try {
      this.reservationData = (await this.reservationService.getReservationById(this.reservationId)).data.reservation;
      console.log("Reservation recuperer", this.reservationData);

      const formatDate = (dateInput: string | Date): string => {
        const date = dateInput instanceof Date ? dateInput : new Date(dateInput);
        return date.toISOString().split('T')[0];
      };

      this.form = this.fb.group({
        debut_location: [formatDate(this.reservationData.debut_location), Validators.required],
        fin_location: [formatDate(this.reservationData.fin_location), Validators.required],
        voiture: [this.reservationData.voiture?.marque, Validators.required],
        options: [this.reservationData.liste_location.map(options => options.designation), Validators.required],
        garantie: [this.reservationData.garantie?.montant_garantie, Validators.required],
        client: [this.reservationData.client.prenom_client, Validators.required],
      });
    } catch (error) {
      console.error('Erreur lors du chargement de la réservation', error);
    }
  }

  async onSubmit() {
    if(this.form.invalid) return;
    try {
      await this.reservationService.updateReservation(this.reservationId, this.form.value);
      alert("Reservation modifiée avec succès");
      this.router.navigate(['/reservations']);
    } catch (error) {
      console.error('Erreur lors de la mise à jour de la réservation', error);
      alert("Erreur lors de la mise à jour de la réservation");
    }
  }
}
