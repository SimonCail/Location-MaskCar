import {inject, Injectable} from '@angular/core';
import {HttpClient, HttpHeaders, HttpParams} from '@angular/common/http';
import {firstValueFrom} from 'rxjs';
import {GetResponseOptions, GetResponseOptionsById} from '../models/Options';

@Injectable({
  providedIn: 'root'
})
export class OptionService {

  private url = 'http://localhost:8000/api/options';
  private httpClient = inject(HttpClient);
  private httpOptions = {
    headers: new HttpHeaders({'Content-Type': 'application/json', 'Accept': 'application/json'}),
    params: new HttpParams()
  };

  constructor() { }

    async getOption(): Promise<GetResponseOptions> {
        const options$ = this.httpClient.get<GetResponseOptions>(this.url, this.httpOptions);
        const response = await firstValueFrom(options$);
        console.log(response);
        return response;
    }

    async getOptionById(id: number): Promise<GetResponseOptionsById> {
        const options$ = this.httpClient.get<GetResponseOptionsById>(`${this.url}/${id}`, this.httpOptions);
        const response = await firstValueFrom(options$);
        console.log(response);
        return response;
    }
}
