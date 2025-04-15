import { Component, inject } from '@angular/core';
import {
  AbstractControl,
  FormBuilder,
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  ValidationErrors,
  Validators
} from '@angular/forms';
import {Router, RouterLink} from '@angular/router';
import { AuthService, RegisterRequest } from '../../services/auth.service';
import {MatStep, MatStepper, MatStepperModule, MatStepperNext, MatStepperPrevious} from '@angular/material/stepper';
import {MatFormField, MatInput} from '@angular/material/input';
import {MatLabel} from '@angular/material/form-field';
import {MatButton} from '@angular/material/button';
import {MatIcon} from "@angular/material/icon";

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
      MatIcon,
  ],
  styleUrls: ['./register.component.css']
})
export class RegisterComponent {
  fb = inject(FormBuilder);
  authService = inject(AuthService);
  router = inject(Router);
  isPasswordVisible: boolean = false;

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
    password: new FormControl('', [Validators.required, this.securePasswordValidator]),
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
  togglePasswordVisibility(): void {
    this.isPasswordVisible = !this.isPasswordVisible;
  }
  securePasswordValidator(control: AbstractControl): ValidationErrors | null {
    const password = control.value;
    if (!password) {
      return null;
    }
    const hasUpperCase = /[A-Z]/.test(password);
    const hasLowerCase = /[a-z]/.test(password);
    const hasNumber = /[0-9]/.test(password);
    const hasSymbol = /[!@#$%^&*(),.?":{}|<>]/.test(password);
    const isValidLength = password.length >= 8;
    const typesCount = [hasUpperCase, hasLowerCase, hasNumber, hasSymbol].filter(Boolean).length;
    if (!isValidLength || typesCount < 3) {
      return { insecurePassword: true };
    }
    return null;
  }
}
