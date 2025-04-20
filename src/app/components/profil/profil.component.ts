import { Component, OnInit } from '@angular/core';
import {Client} from '../../models/Client';
import {Permis} from '../../models/Permis';
import {Facturation} from '../../models/Facturation';
import {AuthService} from '../../services/auth.service';
import {ClientService} from '../../services/client.service';
import {ReservationService} from '../../services/reservation.service';
import {NgForOf, NgIf} from '@angular/common';
import {FormsModule} from '@angular/forms';


@Component({
  selector: 'app-profil',
  standalone: true,
  imports: [
    NgForOf,
    NgIf,
    FormsModule
  ],
  templateUrl: './profil.component.html',
  styleUrls: ['./profil.component.css']
})
export class ProfilComponent implements OnInit {
  user: any;
  client?: Client;
  permis?: Permis;
  facturation?: Facturation;
  reservations: any[] = [];
  isClient: boolean = false;

  constructor(
    private authService: AuthService,
    private clientService: ClientService,
    private reservationService: ReservationService
  ) {}

  async ngOnInit() {
    try {
      this.user = await this.authService.me();
      console.log('Utilisateur connecté :', this.user.data.user);

      this.isClient = this.user.data.user.role === 'client';
      console.log('Est-ce un client ?', this.isClient);

      if (this.isClient) {
        const clientId = this.authService.getCurrentUserId();
        console.log('ID du client :', clientId);

        const clientRes = await this.clientService.getClientById(clientId);
        console.log('Données client récupérées :', clientRes);
        this.client = clientRes.data.client;

        const permisRes = await this.clientService.getPermisByClientId(clientId);
        console.log('Données permis récupérées :', permisRes);
        this.permis = permisRes.data.permis;

        const facturationRes = await this.clientService.getFacturationByClientId(clientId);
        console.log('Données facturation récupérées :', facturationRes);
        this.facturation = facturationRes.data.facture;

        const reservationsRes = await this.reservationService.getReservationsByClientId(clientId);
        console.log('Réservations récupérées :', reservationsRes);
        this.reservations = reservationsRes.data.reservations;
      }
    } catch (error) {
      console.error('Erreur lors du chargement du profil :', error);
    }
  }
}
