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
import {CategorieService} from '../../../services/categorie.service';
import {Categorie} from '../../../models/Categorie';
import {Router} from '@angular/router';
import {MatSnackBar} from '@angular/material/snack-bar';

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
  protected categorieService = inject(CategorieService);
  private router = inject(Router);
  private snackBar = inject(MatSnackBar);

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
  categorie = signal<Categorie[]>([]);
  isNewFacturation = true;

  ngOnInit(): void {
    this.loadAgence();
    this.loadGarantie();
    this.loadOptions();
    this.loadFacturation();
    this.loadCategorie();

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
      if (this.authService.isLoggedIn()) {
        const userId = this.authService.getCurrentUserId();
        const client = await this.authService.getClientByUserID(userId);
        const clientId = client.data.client.id;

        const response = await this.factureService.getFacturation(clientId);
        console.log('Facturation data retrieved:', response);

        if (response) {
          this.isNewFacturation = false;
          this.facturationForm.patchValue({
            numero_rue: response.data.facture.num_rue_facturations,
            nom_rue: response.data.facture.nom_rue_facturations,
            code_postal: response.data.facture.code_postal_facturations,
            ville: response.data.facture.ville_facturations,
            pays: response.data.facture.pays_facturations,
          });
        }
      }
    } catch (error) {
      console.error('Error loading facturation data:', error);
      this.isNewFacturation = true;
    }
  }

  async loadCategorie(){
    try {
      const response = await this.categorieService.getCategories();
      console.log('Voici les categories :', response);
      this.categorie.set(response.data);
    } catch (error) {
      console.error('Erreur lors du chargement des agences :', error);
    }
  }

  async onSubmitFacturation() {
    try {
      const userId = this.authService.getCurrentUserId();
      const client = await this.authService.getClientByUserID(userId);
      const clientId = client.data.client.id;

      const factureData = {
        num_rue_client: this.facturationForm.value.numero_rue,
        nom_rue_client: this.facturationForm.value.nom_rue,
        code_postal_client: this.facturationForm.value.code_postal,
        ville_client: this.facturationForm.value.ville,
        pays_client: this.facturationForm.value.pays,
      };

      if (this.isNewFacturation) {
        await this.factureService.createFacture(clientId, factureData);
      } else {
        await this.factureService.updateFacturation(clientId, factureData);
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


  async onSubmit() {
    const repToken = (await this.authService.me());
    const userTokenCo = repToken;
    console.log("Token : ", userTokenCo);
    console.log(await this.authService.me());

    const userCo = this.authService.getCurrentUserId();
    console.log("USerid : ", userCo);
    const rep = await this.authService.getClientByUserID(userCo);
    const clientCo = rep;

    console.log('Formulaire de dates :', this.datesForm.value);
    console.log('Options sélectionnées :', this.optionsForm.value.options);

    // Find id


    const reservation = {
      liste_location: this.optionsForm.value.options.map((option : OptionReservation) => ({
        id: option.id,
      })),
      debut_location: this.datesForm.value.date_debut,
      fin_location: this.datesForm.value.date_fin,
      client_id: this.authService.isLoggedIn() ? clientCo.data.client.id : 1,
      voiture_id: null,
      retrait_id: null,
      garantie_id: this.garantieForm.value.garantie?.id,
      avenant_id: null,
      categorie_id: this.categorieForm.value.categorie?.id,
      agence_id: this.agenceForm.value.agence.id,
    }

    const data =  {
      success: true,
      data: {
        reservation: reservation,
      },
      message: 'Réservation créée avec succès',
    };

    if (this.agenceForm.invalid || this.datesForm.invalid || this.categorieForm.invalid || this.garantieForm.invalid || this.optionsForm.invalid || this.identificationForm.invalid || this.facturationForm.invalid) {
      return;
    }


    console.log('Données soumises :', data);

    try {
      const response = await this.reservationService.createReservation(data);
      console.log('Réservation créée avec succès :', response)
      this.router.navigate(['/accueil']).then(() => {
        this.snackBar.open('Réservation créée avec succès', 'Fermer', {
          duration: 5000,
          horizontalPosition: 'center',
          verticalPosition: 'top',
        });
      });;
    } catch (error) {
      console.error('Erreur lors de la création de la réservation :', error);
    }
  }

}
