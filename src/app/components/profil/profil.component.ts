import { Component, OnInit } from '@angular/core';
import { Client } from '../../models/Client';
import { Permis } from '../../models/Permis';
import { Facturation } from '../../models/Facturation';
import { AuthService } from '../../services/auth.service';
import { ClientService } from '../../services/client.service';
import { ReservationService } from '../../services/reservation.service';
import {DatePipe, NgForOf, NgIf} from '@angular/common';
import { FormsModule } from '@angular/forms';
import {RouterLink} from '@angular/router';
import {Reservation} from '../../models/Reservation';

@Component({
  selector: 'app-profil',
  standalone: true,
  imports: [
    FormsModule,
    RouterLink,
    DatePipe
  ],
  templateUrl: './profil.component.html',
  styleUrls: ['./profil.component.css']
})
export class ProfilComponent implements OnInit {
  user: any;
  client?: Client;
  permis?: Permis;
  facturation?: Facturation;
  reservations: Reservation[] = [];
  isClient: boolean = false;

  constructor(
    private authService: AuthService,
    private clientService: ClientService,
    private reservationService: ReservationService
  ) {}

  async ngOnInit() {
    try {
      // On récupère l'utilisateur via la méthode `me`
      this.user = await this.authService.user();
      console.log('Utilisateur connecté :', this.user);

      if (this.user?.role === 'client') {
        console.log('C\'est un client !');
        this.isClient = true;

        // Tu peux maintenant récupérer les données spécifiques au client
        const clientRes = await this.clientService.getClientByUserId(this.user.id);
        this.client = clientRes.data?.client;

        const clientId = this.client?.id;

        // Récupère les informations du client (permis, facturation, etc.)
        const permisRes = await this.clientService.getPermisByClientId(clientId);
        this.permis = permisRes.data.permis;

        const facturationRes = await this.clientService.getFacturationByClientId(clientId);
        this.facturation = facturationRes.data.facture;

        const reservationsRes = await this.reservationService.getReservationsByClientId(clientId);
        this.reservations = reservationsRes.data.reservations;

      } else if (this.user?.role === 'admin') {
        console.log('C\'est un admin !');
        // Gère le cas où l'utilisateur est un admin
        // Par exemple, afficher des informations d'admin ou autre logique spécifique
      }
    } catch (error) {
      console.error('Erreur lors du chargement du profil :', error);
    }
  }

}
