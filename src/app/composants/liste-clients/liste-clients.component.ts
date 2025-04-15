import {Component, inject, OnInit} from '@angular/core';
import {Client, GetResponseClient} from '../../models/Client';
import {ClientService} from '../../services/client.service';

@Component({
  selector: 'app-liste-clients',
  imports: [],
  templateUrl: './liste-clients.component.html',
  standalone: true,
  styleUrl: './liste-clients.component.css'
})
export class ListeClientsComponent implements OnInit {

  clients: Client[] = [];
  private clientService: ClientService = inject(ClientService);

  filters = {
    nom: '',
    prenom: '',
    email: '',
    telephone: '',
    sort: 'nom',
    order: 'asc',
  };

  constructor() {}

  ngOnInit(): void {
    this.loadClients();
  }

  loadClients(): void {
    this.clientService.getClients(this.filters).subscribe({
      next: (res: GetResponseClient) => {
        this.clients = res.data.clients;
      },
      error: (err) => {
        console.error('Erreur lors du chargement des clients', err);
      },
    });
  }
}
