import {Component, inject, OnInit, signal} from '@angular/core';
import {Client, GetResponseClient} from '../../../models/Client';
import {ClientService} from '../../../services/client.service';
import {RouterLink} from '@angular/router';

@Component({
  selector: 'app-liste-clients',
  imports: [
    RouterLink
  ],
  templateUrl: './liste-clients.component.html',
  standalone: true,
  styleUrl: './liste-clients.component.css'
})
export class ListeClientsComponent implements OnInit {

  /**
   * Signal pour la liste des clients
   */
  clients = signal<Client[]>([]);
  /**
   * Service pour la gestion des clients qui permet de récupérer les données des clients
   * @private
   */
  private clientService: ClientService = inject(ClientService);

  /**
   * Filtres de recherche pour les clients avec les champs suivants :
   * - nom
   * - prenom
   * - email
   * - telephone
   * - sort
   * - order
   * @private
   */
  filters = {
    nom: '',
    prenom: '',
    email: '',
    telephone: '',
    sort: 'nom',
    order: 'asc',
  };

  constructor() {}

  /**
   * Methode ngOnInit qui est appelée lors de l'initialisation du composant
   * @returns void
   */

  ngOnInit(): void {
    this.loadClients();
  }

  /**
   * Methode pour charger les clients
   * @returns Promise<void>
   */
  async loadClients(): Promise<void> {
    try {
      const response = await this.clientService.getClients(this.filters);
      this.clients.set(response.data.clients);
    } catch (error) {
      console.error('Erreur lors du chargement des clients :', error);
    }
  }
}
