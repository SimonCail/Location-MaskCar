import {inject, Injectable} from '@angular/core';
import {HttpClient, HttpHeaders} from '@angular/common/http';
import {GetResponseRetourById} from '../models/Retour';
import {firstValueFrom} from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class RetourService {
  private http = inject(HttpClient);
  private url = 'http://localhost:8000/api/reservations';

  private httpOptions = {
    headers: new HttpHeaders({'Content-Type': 'application/json', 'Accept': 'application/json'})
  };

  async createRetour(idLocation: number, data:any): Promise<GetResponseRetourById> {
    const requete$ = this.http.post<GetResponseRetourById>(`${this.url}/${idLocation}/retour`, data, this.httpOptions);
    const response = await firstValueFrom(requete$);
    console.log(response);
    return response;
  }

}
