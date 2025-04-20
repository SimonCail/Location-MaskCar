import {Component, inject, OnInit, signal, ViewChild} from '@angular/core';
import {MatStep, MatStepper, MatStepperNext, MatStepperPrevious} from '@angular/material/stepper';
import {FormBuilder, FormGroup, ReactiveFormsModule} from '@angular/forms';
import {MatOption, provideNativeDateAdapter} from '@angular/material/core';
import {MatHint, MatLabel} from '@angular/material/form-field';
import {MatSelect} from '@angular/material/select';
import {MatFormField, MatInput} from '@angular/material/input';
import {AgenceService} from '../../../services/agence.service';
import {Agence, GetResponseAgence} from '../../../models/Agence';
import {MatButton} from '@angular/material/button';
import {
  MatDatepicker,
  MatDatepickerInput,
  MatDatepickerToggle, MatDateRangeInput,
  MatDateRangePicker, MatEndDate,
  MatStartDate
} from '@angular/material/datepicker';
import {GarantieService} from '../../../services/garantie.service';
import {Garantie} from '../../../models/Garantie';
import {Options} from '../../../models/Options';
import {OptionService} from '../../../services/option.service';
import {AuthService} from '../../../services/auth.service';

@Component({
  selector: 'app-creation-reservation',
  imports: [
    MatStepper,
    MatStep,
    ReactiveFormsModule,
    MatFormField,
    MatSelect,
    MatLabel,
    MatOption,
    MatStepperNext,
    MatButton,
    MatDatepickerToggle,
    MatDatepicker,
    MatDatepickerInput,
    MatInput,
    MatStepperPrevious,
    MatHint,
    MatDateRangePicker,
    MatStartDate,
    MatEndDate,
    MatDateRangeInput,
  ],
  providers: [
    provideNativeDateAdapter()
  ],
  templateUrl: './creation-reservation.component.html',
  standalone: true,
  styleUrl: './creation-reservation.component.css'
})
export class CreationReservationComponent implements OnInit {

  @ViewChild('stepper') stepper!: MatStepper;

  private fb = inject(FormBuilder);
  private agenceService = inject(AgenceService);
  private garantieService = inject(GarantieService);
  private optionService = inject(OptionService);
  protected authService = inject(AuthService);

  agenceForm!: FormGroup;
  datesForm!: FormGroup;
  categorieForm!: FormGroup;
  garantieForm!: FormGroup;
  optionsForm!: FormGroup;
  identificationForm!: FormGroup;
  facturationForm!: FormGroup;

  agence = signal<Agence[]>([]);
  garantie = signal<Garantie[]>([]);
  options = signal<Options[]>([]);

  ngOnInit(): void {
    this.loadAgence();
    this.loadGarantie();
    this.loadOptions();

    this.agenceForm = this.fb.group({
      agence: [null],
    });

    this.datesForm = this.fb.group({
      date_debut: [null],
      date_fin: [null],
    });

    this.categorieForm = this.fb.group({
      categorie: [null],
    });

    this.garantieForm = this.fb.group({
      garantie: [null],
    });

    this.optionsForm = this.fb.group({
      options: [null],
    });

    this.identificationForm = this.fb.group({
      email: [null],
      password: [null],
    });

    this.facturationForm = this.fb.group({
      nom: [null],
      prenom: [null],
      numero_rue: [null],
      nom_rue: [null],
      code_postal: [null],
      ville: [null],
      pays: [null],
    });



  }

  async loadAgence(){
    try {
      const response = await this.agenceService.getAgences();
      console.log('Données récupérées :', response);
      this.agence.set(response);
    } catch (error) {
      console.error('Erreur lors du chargement des agences :', error);
    }
  }

  async loadGarantie(){
    try {
      const response = await this.garantieService.getGarantie();
      console.log('Voici les garanties :', response);
      this.garantie.set(response.data);
    } catch (error) {
      console.error('Erreur lors du chargement des agences :', error);
    }
  }

  async loadOptions(){
    try {
      const response = await this.optionService.getOption();
      console.log('Voici les options :', response);
      this.options.set(response.data);
    } catch (error) {
      console.error('Erreur lors du chargement des agences :', error);
    }
  }

  onLogin() {
    const email = this.identificationForm.get('email')?.value;
    const password = this.identificationForm.get('password')?.value;

    this.authService.login({email, password}).then(() => {
      console.log('Connexion réussie');
      this.stepper.next();
    }
    ).catch((error) => {
      return false
    });
  }


  async onSubmit() {
    if (this.agenceForm.invalid || this.datesForm.invalid || this.categorieForm.invalid || this.garantieForm.invalid || this.optionsForm.invalid || this.identificationForm.invalid || this.facturationForm.invalid) {
      return;
    }

    const formData = {
      agence: this.agenceForm.value,
      dates: this.datesForm.value,
      categorie: this.categorieForm.value,
      garantie: this.garantieForm.value,
      options: this.optionsForm.value,
      identification: this.identificationForm.value,
      facturation: this.facturationForm.value
    };

    console.log('Données soumises :', formData);



  }


}
