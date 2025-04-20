import {inject, Injectable} from '@angular/core';
import {HttpClient, HttpHeaders, HttpParams} from '@angular/common/http';
import {
  CreateReservation,
  GetResponseReservation,
  GetResponseReservationById,
  Reservation
} from '../models/Reservation';
import {firstValueFrom} from 'rxjs';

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

  async getReservationById(id: number): Promise<GetResponseReservationById> {
    const url = `${this.url}/${id}`;
    const response$ = this.httpClient.get<GetResponseReservationById>(url, this.httpOptions);
    console.log("reservation", response$);
    return await firstValueFrom(response$);
  }

  async updateReservation(id: number, data: Reservation): Promise<GetResponseReservationById> {
    const url = `${this.url}/${id}`;
    const response$ = this.httpClient.put<GetResponseReservationById>(url, data, this.httpOptions);
    return await firstValueFrom(response$);
  }

  async createReservation(data: CreateReservation): Promise<CreateReservation> {
    const response$ = this.httpClient.post<CreateReservation>(this.url, data.data.reservation, this.httpOptions);
    return await firstValueFrom(response$);
  }
  async getReservationsByClientId(clientId: number): Promise<{ data: { reservations: any[] } }> {
    const url = `http://localhost:8000/api/clients/${clientId}/reservations`;
    const response$ = this.httpClient.get<{ data: { reservations: any[] } }>(url, this.httpOptions);
    return await firstValueFrom(response$);
  }
}
