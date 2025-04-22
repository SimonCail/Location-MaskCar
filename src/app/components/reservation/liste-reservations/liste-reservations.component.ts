import {Component, inject, OnInit, signal} from '@angular/core';
import {Reservation} from '../../../models/Reservation';
import {ReservationService} from '../../../services/reservation.service';
import {DatePipe} from '@angular/common';
import {RouterLink} from '@angular/router';
import {AuthService} from '../../../services/auth.service';
import {FormsModule} from "@angular/forms";
import {MatIcon} from '@angular/material/icon';

@Component({
  selector: 'app-liste-reservations',
  imports: [
    DatePipe,
    RouterLink,
    FormsModule,
    MatIcon

  ],
  templateUrl: './liste-reservations.component.html',
  standalone: true,
  styleUrl: './liste-reservations.component.css'
})
export class ListeReservationsComponent implements OnInit{

  protected authService = inject(AuthService);


  reservations = signal<Reservation[]>([]);
  private reservationService: ReservationService = inject(ReservationService);
  filteredReservations = signal<Reservation[]>([]);
  searchTerm: string = '';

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
      this.filteredReservations.set(response.data.reservations);
    } catch (error) {
      console.error('Erreur lors du chargement des réservations :', error);
    }
  }

  applyFilter(): void {
    if (!this.searchTerm || this.searchTerm.trim() === '') {
      this.filteredReservations.set(this.reservations());
      return;
    }

    const term = this.searchTerm.toLowerCase().trim();
    const filtered = this.reservations().filter(reservation => {

      if (reservation.id.toString().includes(term)) {
        return true;
      }

      if (reservation.client &&
          (reservation.client.nom_client?.toLowerCase().includes(term) ||
              reservation.client.prenom_client?.toLowerCase().includes(term))) {
        return true;
      }

      return false;
    });

    this.filteredReservations.set(filtered);
  }

  resetFilters(): void {
    this.searchTerm = '';
    this.filteredReservations.set(this.reservations());
  }


}
