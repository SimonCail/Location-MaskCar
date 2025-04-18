import {inject, Injectable} from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {Voiture} from '../models/Voiture';
import {firstValueFrom} from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class VoitureService {

  private httpClient = inject(HttpClient);
  private baseUrl = 'http://localhost:8000/api';

  async getVoituresByAgenceId(agenceId: number): Promise<Voiture[]> {
    const url = `${this.baseUrl}/voitures/agence/${agenceId}`;
    const response = await firstValueFrom(this.httpClient.get<{ data: Voiture[] }>(url));
    return response.data;
  }

}
