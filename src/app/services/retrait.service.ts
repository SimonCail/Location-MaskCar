import {inject, Injectable} from '@angular/core';
import {HttpClient, HttpHeaders} from '@angular/common/http';
import {firstValueFrom} from 'rxjs';
import {GetResponseReservationById} from '../models/Reservation';

@Injectable({
  providedIn: 'root'
})
export class RetraitService {

  private http = inject(HttpClient);
  private url = 'http://localhost:8000/api/reservations';

  private httpOptions = {
    headers: new HttpHeaders({'Content-Type': 'application/json', 'Accept': 'application/json'})
  };

  async createRetrait(idLocation: number, data: any): Promise<GetResponseReservationById> {
    const requete$ = this.http.post<GetResponseReservationById>(`${this.url}/${idLocation}/retrait`, data, this.httpOptions);
    const response = await firstValueFrom(requete$);
    console.log(response);
    return response;
  }
}
