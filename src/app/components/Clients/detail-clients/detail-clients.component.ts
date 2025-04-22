import {Component, inject, OnInit} from '@angular/core';
import {ClientService} from '../../../services/client.service';
import {ActivatedRoute, Router, RouterLink} from '@angular/router';
import {AuthService} from '../../../services/auth.service';
import {Client, GetResponseClient, GetResponseClientById} from '../../../models/Client';
import {Permis} from '../../../models/Permis';
import {Facturation} from '../../../models/Facturation';
import {ReservationService} from '../../../services/reservation.service';
import {Reservation} from '../../../models/Reservation';
import {DatePipe} from '@angular/common';

@Component({
  selector: 'app-detail-clients',
  imports: [
    RouterLink,
    DatePipe
  ],
  templateUrl: './detail-clients.component.html',
  standalone: true,
  styleUrl: './detail-clients.component.css'
})
export class DetailClientsComponent implements OnInit{

  private route = inject(ActivatedRoute);
  private clientService = inject(ClientService);
  private authService = inject(AuthService);
  private reservationService = inject(ReservationService);
  private router = inject(Router);

  clientId!: number;
  clientData?: Client;

  permis?: Permis;
  facturation?: Facturation;
  reservations: Reservation[] = [];

  ngOnInit(): void {
    this.loadClientDetails();
  }

  private async loadClientDetails() {
    const roles = this.authService.getCurrentUserRoles();
    const currentUserId = this.authService.getCurrentUserId();
    this.clientId = Number(this.route.snapshot.paramMap.get('id'));

    if (!roles.includes('admin') && currentUserId !== this.clientId) {
      this.router.navigate(['/unauthorized']);
      return;
    }

    try {
      const res = await this.clientService.getClientById(this.clientId);
      this.clientData = res.data.client;

      const permisRes = await this.clientService.getPermisByClientId(this.clientId);
      this.permis = permisRes.data.permis;

      const facturationRes = await this.clientService.getFacturationByClientId(this.clientId);
      this.facturation = facturationRes.data.facture;

      const reservationsRes = await this.reservationService.getReservationsByClientId(this.clientId);
      this.reservations = reservationsRes.data.reservations;

    } catch (error) {
      console.error('Erreur lors de la récupération des détails client', error);
    }
  }
}
