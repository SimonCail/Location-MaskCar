import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { environment } from '../../environments/environment';
import { firstValueFrom } from 'rxjs';
import { Facturation, GetResponseFacture } from '../models/Facturation';
import {Router} from '@angular/router';

@Injectable({
  providedIn: 'root',
})
export class FactureService {
  http = inject(HttpClient);
  router = inject(Router);
  readonly url = `${environment.apiUrl}`;

  private httpOptions = {
    headers: new HttpHeaders({ 'Content-Type': 'application/json', Accept: 'application/json' }),
  };

  constructor() {}

  async createFacture(idClient: number, factureData: any): Promise<GetResponseFacture> {
    console.log('createFacture', idClient, factureData);
    const response$ = this.http.post<GetResponseFacture>(`${this.url}/clients/${idClient}/facturation`, factureData, this.httpOptions);
    const response = await firstValueFrom(response$);
    return response;
  }

  async getFacturation(idClient: number): Promise<GetResponseFacture> {
    const response$ = this.http.get<GetResponseFacture>(`${this.url}/clients/${idClient}/facturation`, this.httpOptions);
    return await firstValueFrom(response$);
  }

  async updateFacturation(idClient: number, factureData: any): Promise<GetResponseFacture> {
    const response$ = this.http.put<GetResponseFacture>(`${this.url}/clients/${idClient}/facturation`, factureData, this.httpOptions);
    return await firstValueFrom(response$);
  }

}
