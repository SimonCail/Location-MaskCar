import {Component, inject, OnInit, signal} from '@angular/core';
import {ReservationService} from '../../../services/reservation.service';
import {ActivatedRoute, Router, RouterLink} from '@angular/router';
import {AuthService} from '../../../services/auth.service';
import {Reservation} from '../../../models/Reservation';
import {CommonModule, CurrencyPipe, DatePipe} from '@angular/common';
import {Client} from '../../../models/Client';
import {ClientService} from '../../../services/client.service';

@Component({
  selector: 'app-detail-reservation',
  imports: [
    DatePipe,
    CurrencyPipe,
    RouterLink,
    CommonModule
  ],
  templateUrl: './detail-reservation.component.html',
  styleUrl: './detail-reservation.component.css'
})
export class DetailReservationComponent implements OnInit{

  private reservationService = inject(ReservationService);
  private clientService = inject(ClientService);
  private route = inject(ActivatedRoute);
  private authService = inject(AuthService);
  private router = inject(Router);

  reservation!: Reservation;
  client!: Client | null;

  reservationId!: number;

  constructor() { }

  ngOnInit(): void {
    this.reservationId = Number(this.route.snapshot.paramMap.get('id'));

    //const roles = this.authService.getCurrentUserRoles();
    //const currentUserId = this.authService.getCurrentUserId();

    // Règle d'accès (à ajouter)

    this.loadReservation();
    console.log("redeqdzdzqdzq", this.reservation);
  }

  async loadReservation(): Promise<void> {
    try {
      const response = await this.reservationService.getReservationById(this.reservationId);
      this.reservation = response.data.reservation;
      this.client = this.reservation.client.id ? await this.clientService.getClientById(this.reservation.client.id) : null;
      console.log("teeeeeeeest", response);
      console.log("Reservation loaded:", this.reservation);
      console.log("client", this.client);
    } catch (error) {
      console.error('Erreur lors du chargement de la réservation :', error);
    }
  }

}
