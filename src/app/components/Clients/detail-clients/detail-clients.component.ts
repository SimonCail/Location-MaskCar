import {Component, inject, OnInit} from '@angular/core';
import {ClientService} from '../../../services/client.service';
import {ActivatedRoute, Router} from '@angular/router';
import {AuthService} from '../../../services/auth.service';
import {Client, GetResponseClient, GetResponseClientById} from '../../../models/Client';

@Component({
  selector: 'app-detail-clients',
  imports: [],
  templateUrl: './detail-clients.component.html',
  standalone: true,
  styleUrl: './detail-clients.component.css'
})
export class DetailClientsComponent implements OnInit{

  private route = inject(ActivatedRoute);
  private clientService = inject(ClientService);
  private authService = inject(AuthService);
  private router = inject(Router);

  clientId!: number;
  clientData?: Client;

  ngOnInit(): void {
    this.loadClientDetails();
  }

  private async loadClientDetails() {
    const roles = this.authService.getCurrentUserRoles();

    if (!roles.includes('Admin') && !roles.includes('Agent')) {
      this.router.navigate(['/unauthorized']);
      return;
    }

    this.clientId = Number(this.route.snapshot.paramMap.get('id'));

    try {
      const res = await this.clientService.getClientById(this.clientId);
      this.clientData = res.data.client;
    } catch (error) {
      console.error('Erreur lors de la récupération des détails client', error);
    }
  }
}
