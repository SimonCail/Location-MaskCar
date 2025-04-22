import {Component, inject, OnInit, signal} from '@angular/core';
import {ReservationService} from '../../../services/reservation.service';
import {ActivatedRoute, Router, RouterLink} from '@angular/router';
import {AuthService} from '../../../services/auth.service';
import {Reservation} from '../../../models/Reservation';
import {CommonModule, CurrencyPipe, DatePipe} from '@angular/common';
import {Client} from '../../../models/Client';
import {ClientService} from '../../../services/client.service';
import {Options} from '../../../models/Options';
import {OptionService} from '../../../services/option.service';

@Component({
  selector: 'app-detail-reservation',
  imports: [
    DatePipe,
    CurrencyPipe,
    RouterLink,
    CommonModule
  ],
  templateUrl: './detail-reservation.component.html',
  standalone: true,
  styleUrl: './detail-reservation.component.css'
})
export class DetailReservationComponent implements OnInit{

  private reservationService = inject(ReservationService);
  private optionService = inject(OptionService);
  private clientService = inject(ClientService);
  private route = inject(ActivatedRoute);
  private authService = inject(AuthService);
  private router = inject(Router);

  reservation!: Reservation;
  client!: Client | null;

  reservationId!: number;

  options : Options[] = [];

  constructor() { }

  ngOnInit(): void {
    this.reservationId = Number(this.route.snapshot.paramMap.get('id'));

    //const roles = this.authService.getCurrentUserRoles();
    //const currentUserId = this.authService.getCurrentUserId();

    // Règle d'accès (à ajouter)

    this.loadReservation();
  }

  async loadReservation(): Promise<void> {
    try {
      const res$ = await this.reservationService.getReservationById(this.reservationId);
      this.reservation = res$.data.reservation;
      for (let i = 0; i < this.reservation.liste_location.length; i++) {
        let response = await this.optionService.getOptionById(this.reservation.liste_location[i].id);
        console.log("response", response);
        console.log("option respo", response.data);
        this.options.push(response.data);
        console.log("option DZDZDQZDZQDZQDZQDZQ", this.options[i]);
      }
      console.log("reservation", this.reservation);
      console.log("options", this.options);
    }catch (error) {
      console.error('Erreur lors de la récupération des détails de la réservation', error);
    }
  }

}
