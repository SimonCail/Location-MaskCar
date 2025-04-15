import { Component, inject } from '@angular/core';
import {FormBuilder, FormControl, FormGroup, ReactiveFormsModule, Validators} from '@angular/forms';
import {Router, RouterLink} from '@angular/router';
import { AuthService, RegisterRequest } from '../../services/auth.service';
import {MatStep, MatStepper, MatStepperModule, MatStepperNext, MatStepperPrevious} from '@angular/material/stepper';
import {MatFormField, MatInput} from '@angular/material/input';
import {MatLabel} from '@angular/material/form-field';
import {MatButton} from '@angular/material/button';

@Component({
  standalone: true,
  selector: 'app-register',
  templateUrl: './register.component.html',
  imports: [
    MatButton,
    MatStepperModule,
    MatStepper,
    MatStep,
    ReactiveFormsModule,
    MatFormField,
    MatButton,
    RouterLink,
    MatStepperPrevious,
    MatStepperNext,
  ],
  styleUrls: ['./register.component.css']
})
export class RegisterComponent {
  fb = inject(FormBuilder);
  authService = inject(AuthService);
  router = inject(Router);

  firstFormGroup: FormGroup = this.fb.group({
    nom_client: new FormControl('', [Validators.required]),
    prenom_client: new FormControl('', [Validators.required]),
    tel_client: new FormControl('', [Validators.required]),
    email_client: new FormControl('', [Validators.required, Validators.email]),
    code_postal_client: new FormControl('', [Validators.required]),
    ville_client: new FormControl('', [Validators.required]),
    pays_client: new FormControl('', [Validators.required]),
    nom_rue_client: new FormControl('', [Validators.required]),
    num_rue_client: new FormControl('', [Validators.required]),
    date_naissance_client: new FormControl('', [Validators.required]),
    password: new FormControl('', [Validators.required, Validators.minLength(6)]),
  });

  secondFormGroup: FormGroup = this.fb.group({
    date_naissance: new FormControl('', [Validators.required]),
    permis: new FormControl('',[ Validators.required]),
    date_permis: new FormControl('', [Validators.required]),
    pays_permis: new FormControl('', [Validators.required]),
  });

  message: string = '';

  async register() {
    if (this.firstFormGroup.valid && this.secondFormGroup.valid) {
      const request: RegisterRequest = {
        ...this.firstFormGroup.value,
        ...this.secondFormGroup.value,
      };
      try {
        await this.authService.register(request);
        this.message = 'Inscription réussie. Redirection...';
        setTimeout(() => {
          this.router.navigate(['/login']);
        }, 2000);
      } catch (error) {
        console.error('Erreur lors de l\'inscription', error);
        this.message = 'Erreur lors de l\'inscription. Veuillez réessayer.';
      }
    } else {
      this.message = 'Veuillez remplir tous les champs requis.';
    }
  }
}
