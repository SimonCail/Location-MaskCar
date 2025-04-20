import {inject, Injectable} from '@angular/core';
import {HttpClient, HttpHeaders, HttpParams} from '@angular/common/http';
import {GetResponseGarantie} from '../models/Garantie';
import {firstValueFrom} from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class GarantieService {

  private url = 'http://localhost:8000/api/garanties';
  private httpClient = inject(HttpClient);
  private httpOptions = {
    headers: new HttpHeaders({'Content-Type': 'application/json', 'Accept': 'application/json'}),
    params: new HttpParams()
  };

  constructor() { }

  async getGarantie(): Promise<GetResponseGarantie> {
    const garanties$ = this.httpClient.get<GetResponseGarantie>(this.url, this.httpOptions);
    const response = await firstValueFrom(garanties$);
    console.log(response);
    return response;
  }
}
