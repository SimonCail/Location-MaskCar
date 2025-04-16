import {inject, Injectable} from '@angular/core';
import {HttpClient, HttpHeaders, HttpParams} from '@angular/common/http';
import {GetResponseReservation, Reservation} from '../models/Reservation';
import {firstValueFrom} from 'rxjs';
import {Retrait} from '../models/Retrait';

@Injectable({
  providedIn: 'root'
})
export class ReservationService {

  private url = 'http://localhost:8000/api/reservations';
  private httpClient = inject(HttpClient);
  private httpOptions = {
    headers: new HttpHeaders({'Content-Type': 'application/json', 'Accept': 'application/json'}),
    params: new HttpParams()
  };

  constructor() { }

  async getReservations (filters: any = {}): Promise<GetResponseReservation> {
    this.httpOptions.params = new HttpParams();

      if (filters.client_id) {
        this.httpOptions.params = this.httpOptions.params.append('client_id', filters.client_id);
      }

      if (filters.voiture_id) {
        this.httpOptions.params = this.httpOptions.params.append('voiture_id', filters.voiture_id);
      }

      if (filters.date_debut && filters.date_fin) {
        this.httpOptions.params = this.httpOptions.params.append('date_debut', filters.date_debut);
        this.httpOptions.params = this.httpOptions.params.append('date_fin', filters.date_fin);
      }

      const reservations$ = this.httpClient.get<GetResponseReservation>(this.url, this.httpOptions);

      const response = await firstValueFrom(reservations$);
      console.log(response);
      return response;
  }

  getByNomPrenom(nom: string, prenom: string): Promise<Reservation> {
    return firstValueFrom(this.httpClient.get<Reservation>(`/api/reservation?nom=${nom}&prenom=${prenom}`));
  }

  getByNumero(numero: string): Promise<Reservation> {
    return firstValueFrom(this.httpClient.get<Reservation>(`/api/reservation/${numero}`));
  }

  retirerVoiture(id: number, retrait: Retrait): Promise<void> {
    return firstValueFrom(this.httpClient.post<void>(`/api/reservation/${id}/retrait`, retrait));
  }

  changerStatutVoiture(voitureId: number, statut: string): Promise<void> {
    return firstValueFrom(this.httpClient.post<void>(`/api/voitures/${voitureId}/statut`, { statut }));
  }
}
