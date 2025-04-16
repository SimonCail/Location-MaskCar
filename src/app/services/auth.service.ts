import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Router } from '@angular/router';
import { environment } from '../../environments/environment';
import { firstValueFrom } from 'rxjs';
import { signal, computed } from '@angular/core';


export type getResponseLogin = {
  success: boolean;
  data: {
    user: {
      id: number;
      name: string;
      email: string;
      admin: boolean;
    };
    token: string;
    token_type: string;
  };
  message: string;
};

export type User = {
  id: number;
  name: string;
  email: string;
  admin: boolean;
  role: 'admin' | 'client' | 'agent';
  token: string;
};

export type Identite = {
  email: string;
  password: string;
};

export type RegisterRequest = {
  nom_client: string;
  prenom_client: string;
  tel_client: string;
  code_postal_client: string;
  ville_client: string;
  pays_client: string;
  nom_rue_client: string;
  num_rue_client: string;
  email_client: string;
  password: string;
};


export type GetResponseRegister = {
  success: boolean;
  data: {
    token: string;
    token_type: string;
    clients: {
      id: number;
      nom_client: string;
      prenom_client: string;
      tel_client: string;
      code_postal_client: string;
      ville_client: string;
      pays_client: string;
      nom_rue_client: string;
      num_rue_client: string;
      email_client: string;
      date_naissance_client: string;
      user: {
        id: number;
        name: string;
        email: string;
        admin: boolean;
      }
    }
  },
  message: string;
}

export const ANONYMOUS_USER: User = <User>{
  id: 0,
  name: '',
  email: '',
  admin: false,
  token: '',
};

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  http = inject(HttpClient);
  router = inject(Router);
  readonly url = `${environment.apiUrl}`;

  private httpOptions = {
    headers: new HttpHeaders({ 'Content-Type': 'application/json', Accept: 'application/json' }),
  };

  readonly #userSignal = signal(ANONYMOUS_USER);
  user = this.#userSignal.asReadonly();
  isLoggedIn = computed(() => this.user().id !== 0);

  constructor() {}

  async login(credential: Identite): Promise<User> {
    const response$ = this.http.post<getResponseLogin>(`${this.url}/login`, credential, this.httpOptions);
    const response = await firstValueFrom(response$);
    const user = <User>{ ...response.data.user, token: response.data.token };
    this.#userSignal.set(user);
    return user;
  }

  async register(request: RegisterRequest): Promise<User> {
    const response$ = this.http.post<GetResponseRegister>(`${this.url}/register`, request, this.httpOptions);
    const response = await firstValueFrom(response$);
    const user = { ...response.data.clients.user, token: response.data.token } as User;
    this.#userSignal.set(user);
    return user;
  }

  async logout(): Promise<void> {
    const response$ = this.http.post<any>(`${this.url}/logout`, {}, this.httpOptions);
    await firstValueFrom(response$);
    this.#userSignal.set(ANONYMOUS_USER);
    await this.router.navigateByUrl('/');
  }

  async me(): Promise<User> {
    const response$ = this.http.get<{ data: { user: User } }>(`${this.url}/me`, this.httpOptions);
    const response = await firstValueFrom(response$);
    const user = { ...response.data.user };
    this.#userSignal.set(user);
    return user;
  }

  async refresh(): Promise<void> {
    const response$ = this.http.post<any>(`${this.url}/refresh`, {}, this.httpOptions);
    const response = await firstValueFrom(response$);
    const user = { ...this.user(), token: response.token } as User;
    this.#userSignal.set(user);
  }

  getCurrentUserId(): number {
    return this.#userSignal().id;
  }

  getCurrentUserRoles(): string[] {
    const user = this.#userSignal();
    return [user.role];
  }
}
