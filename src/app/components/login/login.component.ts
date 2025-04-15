import { Component, inject } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService} from '../../services/auth.service';
import {NgIf} from "@angular/common";
import {MatSnackBar} from "@angular/material/snack-bar";
import {HeaderComponent} from "../header/header.component";
import {FooterComponent} from "../footer/footer.component";
import {Identite} from '../../models/User';


@Component({
  standalone: true,
  selector: 'app-login',
  templateUrl: './login.component.html',
  imports: [
    RouterLink,
    ReactiveFormsModule,
    NgIf,
    HeaderComponent,
    FooterComponent,
  ],
  styleUrls: ['./login.component.css']
})
export class LoginComponent {
  fb = inject(FormBuilder);
  authService = inject(AuthService);
  router = inject(Router);
  snackBar = inject(MatSnackBar);
  form: FormGroup = this.fb.group({
    email: new FormControl('', [Validators.required, Validators.email]),
    password: new FormControl('', [Validators.required]),
  });

  message: string = '';

  constructor() {
  }

  get email() {
    return this.form.get('email');
  }

  get password() {
    return this.form.get('password');
  }

  async login() {
    const credentials: Identite = {...this.form.value};
    try {
      await this.authService.login(credentials);
      await this.router.navigate(['/']);
      console.log(`User connected`, this.authService.user());
      this.snackBar.open(`Bienvenue, ${this.authService.user().nom} ${this.authService.user().prenom}`, 'Close', {
        duration: 2000, horizontalPosition: 'left', verticalPosition: 'top'
      })
    } catch (error) {
      console.error(`Error while logging in`, error);
      this.snackBar.open('Connexion invalide', 'Close', {
        duration: 2000, horizontalPosition: 'right', verticalPosition: 'top'
      })
    }
  }
}
