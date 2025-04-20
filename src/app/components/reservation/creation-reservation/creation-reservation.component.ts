import {Component, inject, OnInit, signal, ViewChild} from '@angular/core';
import {MatStep, MatStepper, MatStepperNext, MatStepperPrevious} from '@angular/material/stepper';
import {FormBuilder, FormGroup, ReactiveFormsModule, Validators} from '@angular/forms';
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
import {ReservationService} from '../../../services/reservation.service';
import {OptionReservation} from '../../../models/Reservation';
import {of} from 'rxjs';
import {FactureService} from '../../../services/facture.service';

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
  private factureService = inject(FactureService);
  protected authService = inject(AuthService);
  protected reservationService = inject(ReservationService);

  agenceForm!: FormGroup;
  datesForm!: FormGroup;
  categorieForm!: FormGroup;
  garantieForm!: FormGroup;
  optionsForm!: FormGroup;
  identificationForm!: FormGroup;
  facturationForm!: FormGroup;
  countries = ['France', 'Belgique', 'Suisse', 'Canada', 'Espagne' , 'Allemagne', 'Italie', 'Portugal', 'Royaume-Uni' , 'Autriche', 'Pays-Bas', 'Danemark', 'Suède', 'Norvège', 'Finlande', 'Irlande', 'Grèce', 'Pologne', 'République tchèque', 'Hongrie', 'Roumanie', 'Bulgarie', 'Slovénie', 'Slovaquie', 'Croatie', 'Estonie', 'Lettonie', 'Lituanie'];

  agence = signal<Agence[]>([]);
  garantie = signal<Garantie[]>([]);
  options = signal<Options[]>([]);
  isNewFacturation = true;

  ngOnInit(): void {
    this.loadAgence();
    this.loadGarantie();
    this.loadOptions();
    this.loadFacturation();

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
      nom: [null],
      prenom: [null],
      telephone: [null],
      code_postal: [null],
      ville: [null],
      pays: [null],
      nom_rue: [null],
      numero_rue: [null],
      date_naissance: [null],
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

  async loadFacturation() {
    try {
      console.log('Loading facturation data...');
      const idClient = this.authService.getCurrentUserId();
      const response = await this.factureService.getFacturation(idClient);
      console.log('Facturation data retrieved:', response);
      this.facturationForm.patchValue({
        numero_rue: response.num_rue_facturations,
        nom_rue: response.nom_rue_facturations,
        code_postal: response.code_postal_facturations,
        ville: response.ville_facturations,
        pays: response.pays_facturations,
      });
    } catch (error) {
      console.error('Error loading facturation data:', error);
    }
  }

  async onSubmitFacturation() {
    try {
      const idClient = this.authService.getCurrentUserId();
      const factureData = {
        num_rue_facturations: this.facturationForm.value.numero_rue,
        nom_rue_facturations: this.facturationForm.value.nom_rue,
        code_postal_facturations: this.facturationForm.value.code_postal,
        ville_facturations: this.facturationForm.value.ville,
        pays_facturations: this.facturationForm.value.pays,
      };

      if (this.isNewFacturation) {
        await this.factureService.createFacture(idClient, factureData);
      } else {
        await this.factureService.updateFacturation(idClient, factureData);
      }

      console.log('Facturation data saved successfully');
    } catch (error) {
      console.error('Error saving facturation data:', error);
    }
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


  async onSubmit() { // Faut bien refaire dans l'html et le form l'identification du client et la facturation (je pense faut register et moi je fait que le login plz help et la facturation faut soit remprendre les infos du client acutellement co sinon il remplit à la main)
    const reservation =  {
      liste_location: this.optionsForm.value.options.map((option : OptionReservation) => ({
        id: option.id,
        designation: option.designation,
        montant: option.montant,
      })),
      debut_location: new Date(this.datesForm.value.date_debut),
      fin_location: new Date(this.datesForm.value.date_fin),
      etat_location: 'en attente',
      prix_location: 0,
      client: {
        id: this.identificationForm.value.client_id,
        nom_client : this.facturationForm.value.nom,
        prenom_client : this.facturationForm.value.prenom,
        email_client : this.identificationForm.value.email,
        tel_client : this.facturationForm.value.tel,
        nom_rue_client : this.facturationForm.value.nom_rue,
        num_rue_client : this.facturationForm.value.numero_rue,
        ville_client : this.facturationForm.value.ville,
        code_postal_client : this.facturationForm.value.code_postal,
        pays_client : this.facturationForm.value.pays,
        date_naissance_client: new Date().toISOString().split('T')[0],
        user : {
          id: this.authService.getCurrentUserId(),
          nom: this.facturationForm.value.nom,
          prenom: this.facturationForm.value.prenom,
          email: this.identificationForm.value.email,
          password: this.identificationForm.value.password,
          roles: this.authService.getCurrentUserRoles(),
          //token: this.authService.getCurrentUserToken(),
        },
      },
      voiture: null,
      retrait: {
        id: null,
      },
      garantie: {
        id: this.garantieForm.value.garantie_id,
      },
      avenant: null,
      categorie: {
        id: this.categorieForm.value.categorie_id,
      },
      agence: {
        id: this.agenceForm.value.agence_id,
      },
    };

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

    //this.reservationService.createReservation(reservation);
  }


  protected readonly of = of;
}
