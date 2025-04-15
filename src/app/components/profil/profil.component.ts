import {Component, inject} from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {AuthService} from '../../services/auth.service';
import {FormsModule} from '@angular/forms';

@Component({
  selector: 'app-profil',
  imports: [
    FormsModule
  ],
  templateUrl: './profil.component.html',
  standalone: true,
  styleUrl: './profil.component.css'
})
export class ProfilComponent {
  http = inject(HttpClient);
  authService = inject(AuthService);
  me?: any;
  isClient: boolean = false;

  async ngOnInit() {
    await this.loadMe();
  }

  async loadMe() {
    const user = await this.authService.me();
    console.log("User:", user);
    this.me = user;
    this.isClient = this.me && this.me.role === 'client';
  }

  async saveClientDetails(updatedDetails: any) {
    if (!this.isClient) {
      console.error('Only clients can update their details.');
      return;
    }

    try {
      const response = await this.http.put('/api/clients/' + this.me.id, updatedDetails).toPromise();
      console.log('Client details updated successfully:', response);
      alert('Les informations du client ont été mises à jour avec succès.');
    } catch (error) {
      console.error('Error updating client details:', error);
      alert('Une erreur est survenue lors de la mise à jour des informations.');
    }
  }
}
