import {Component, ElementRef, inject, OnInit, ViewChild} from '@angular/core';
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
import { MatInput} from '@angular/material/input';
import {MatLabel} from '@angular/material/form-field';
import {MatIcon} from "@angular/material/icon";
import * as countries from 'i18n-iso-countries';
import * as frLocale from 'i18n-iso-countries/langs/fr.json';

@Component({
  standalone: true,
  selector: 'app-register',
  templateUrl: './register.component.html',
  imports: [
    MatStepperModule,
    MatStepper,
    MatStep,
    ReactiveFormsModule,
    RouterLink,
    MatStepperPrevious,
    MatStepperNext,
      MatIcon,
  ],
  styleUrls: ['./register.component.css']
})
export class RegisterComponent implements OnInit {
  fb = inject(FormBuilder);
  authService = inject(AuthService);
  router = inject(Router);
  isPasswordVisible: boolean = false;
  @ViewChild('paysList', { static: true }) paysListRef!: ElementRef<HTMLDataListElement>;
  @ViewChild('paysPermisList', { static: true }) paysPermisListRef!: ElementRef<HTMLDataListElement>;

  ngOnInit(): void {
    countries.registerLocale(frLocale);
  }

  ngAfterViewInit(): void {
    const countryNamesFr = countries.getNames('fr', { select: 'official' });

    for (const name of Object.values(countryNamesFr)) {
      const option = document.createElement('option');
      option.value = name;
      this.paysListRef.nativeElement.appendChild(option);
    }
    for (const name of Object.values(countryNamesFr)) {
      const option = document.createElement('option');
      option.value = name;
      this.paysPermisListRef.nativeElement.appendChild(option);
    }
  }
  validCountry(control: AbstractControl): ValidationErrors | null {
    const selectedCountry = control.value;
    const countryNamesFr = countries.getNames('fr', { select: 'official' });
    if (selectedCountry && !Object.values(countryNamesFr).includes(selectedCountry)) {
      return { invalidCountry: true };
    }
    return null;
  }


  firstFormGroup: FormGroup = this.fb.group({
    nom_client: new FormControl('', [Validators.required]),
    prenom_client: new FormControl('', [Validators.required]),
    tel_client: new FormControl('', [Validators.required,Validators.pattern(/^\d{10}$/)]),
    email_client: new FormControl('', [Validators.required, Validators.pattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/)]),
    code_postal_client: new FormControl('', [Validators.required]),
    ville_client: new FormControl('', [Validators.required]),
    pays_client: new FormControl('', [Validators.required, this.validCountry]),
    nom_rue_client: new FormControl('', [Validators.required]),
    num_rue_client: new FormControl('', [Validators.required]),
    date_naissance_client: new FormControl('', [Validators.required]),
    password: new FormControl('', [Validators.required, this.securePasswordValidator]),
  });

  secondFormGroup: FormGroup = this.fb.group({
    num_permis_client: new FormControl('',[ Validators.required]),
    date_permis_client: new FormControl('', [Validators.required]),
    pays_permis_client: new FormControl('', [Validators.required, this.validCountry]),
  });

  message: string = '';

  async register() {
    if (this.firstFormGroup.valid && this.secondFormGroup.valid) {
      try {
        const userRequest: RegisterRequest = {
          ...this.firstFormGroup.value
        };

        console.log('userRequest', userRequest);

        const userResponse = await this.authService.register(userRequest);


        const licenseRequest = {
          id_client: userResponse.clientId,
          date_naissance_client: this.firstFormGroup.value.date_naissance_client,
          ...this.secondFormGroup.value
        };

        console.log('licenseRequest', licenseRequest);

        await this.authService.createPermisClient(licenseRequest.id_client, licenseRequest);

        this.message = 'Inscription réussie. Redirection...';
        await this.router.navigate(['/accueil']);
      } catch (error) {
        console.error('Erreur lors de l\'inscription', error);
        this.message = 'Erreur lors de l\'inscription. Veuillez réessayer.';
      }
    } else {
      this.markFormGroupTouched(this.firstFormGroup);
      this.markFormGroupTouched(this.secondFormGroup);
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
  markFormGroupTouched(formGroup: FormGroup) {
    Object.keys(formGroup.controls).forEach((key) => {
      const control = formGroup.get(key);
      if (control) {
        control.markAsTouched();
      }
    });
  }

  onNextStep(formGroup: FormGroup): void {
    if (!formGroup.valid) {
      this.markFormGroupTouched(formGroup);
    }
  }
}
