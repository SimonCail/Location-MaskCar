import {inject, Injectable} from '@angular/core';
import {HttpClient} from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class ClientService {

  private url = 'http://localhost:8000/api/clients';
  private httpClient = inject(HttpClient);

  constructor() { }



}
