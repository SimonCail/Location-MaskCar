import {Component, inject, OnInit, signal} from '@angular/core';
import {Reservation} from '../../../models/Reservation';
import {ReservationService} from '../../../services/reservation.service';
import {DatePipe} from '@angular/common';
import {RouterLink} from '@angular/router';
import {AuthService} from '../../../services/auth.service';

@Component({
  selector: 'app-liste-reservations',
  imports: [
    DatePipe,
    RouterLink
  ],
  templateUrl: './liste-reservations.component.html',
  standalone: true,
  styleUrl: './liste-reservations.component.css'
})
export class ListeReservationsComponent implements OnInit{

  protected authService = inject(AuthService);


  reservations = signal<Reservation[]>([]);
  private reservationService: ReservationService = inject(ReservationService);

  filters = {
     client_id: '',
     voiture_id: '',
     date_debut: '',
     date_fin: '',
     sort: 'debut_location',
     order: 'asc',
  };

  constructor() { }

  ngOnInit(): void {
    this.loadReservations();
    console.log("test", this.reservations());
  }

  async loadReservations(): Promise<void> {
    try {
      const response = await this.reservationService.getReservations(this.filters);
      this.reservations.set(response.data.reservations);
    } catch (error) {
      console.error('Erreur lors du chargement des réservations :', error);
    }
  }
}
