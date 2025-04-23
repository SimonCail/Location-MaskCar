import {Component, inject, OnInit} from '@angular/core';
import {FormBuilder, FormGroup, ReactiveFormsModule, Validators} from '@angular/forms';
import {ClientService} from '../../../services/client.service';
import {ActivatedRoute, Router} from '@angular/router';
import {AuthService} from '../../../services/auth.service';
import {Client} from '../../../models/Client';

@Component({
  selector: 'app-update-clients',
  imports: [
    ReactiveFormsModule
  ],
  templateUrl: './update-clients.component.html',
  standalone: true,
  styleUrl: './update-clients.component.css'
})
export class UpdateClientsComponent implements OnInit {
  /**
   * Service de gestion des clients qui permet de récupérer les données des clients
   * @private
   */
  private clientService = inject(ClientService);
  /**
   * Route qui permet de récupérer les paramètres de la route
   * @private
   */
  private route = inject(ActivatedRoute);
  /**
   * FormBuilder qui permet de créer des formulaires réactifs
   * @private
   */
  private fb = inject(FormBuilder);
  /**
   * Service d'authentification qui permet de récupérer les données de l'utilisateur connecté
   * @private
   */
  private authService = inject(AuthService);
  /**
   * Service de gestion des routes qui permet de naviguer entre les différentes pages de l'application
   * @private
   */
  private router = inject(Router);

  /**
   * Formulaire de mise à jour du client
   */
  form!: FormGroup;

  /**
   * ID du client
   */
  clientId!: number;

  /**
   * Données du client
   */
  clientData!: Client;

  /**
   * methode ngOnInit qui est appelée lors de l'initialisation du composant
   * @returns void
   * Cette methode permet de récupérer les données du client à partir de l'ID du client
   * et de les afficher dans le formulaire
   */
  async ngOnInit() {
    console.log("onInit");
    this.clientId = Number(this.route.snapshot.paramMap.get('id'));

    const roles = this.authService.getCurrentUserRoles();
    const currentUserId = this.authService.getCurrentUserId();

    // Règle d'accès
    if (!roles.includes('agent') && !roles.includes('admin') && currentUserId !== this.clientId) {
      this.router.navigate(['/unauthorized']);
      return;
    }

    try {
      this.clientData = (await this.clientService.getClientById(this.clientId)).data.client;
      console.log("Client recuperer" ,this.clientData);
      this.form = this.fb.group({
        nom_client: [this.clientData.nom_client, Validators.required],
        prenom_client: [this.clientData.prenom_client, Validators.required],
        email_client: [this.clientData.email_client, [Validators.required, Validators.email]],
        tel_client: [this.clientData.tel_client],
        nom_rue_client: [this.clientData.nom_rue_client],
        num_rue_client: [this.clientData.num_rue_client],
        code_postal_client: [this.clientData.code_postal_client],
        pays_client: [this.clientData.pays_client],
      });
      console.log("Form initialisé avec :", this.form.value);

    } catch (error) {
      console.error('Erreur lors du chargement du client', error);
    }
  }

  /**
   * Methode onSubmit qui est appelée lors de la soumission du formulaire
   * @returns Promise<void>
   */
  async onSubmit() {
    if (this.form.invalid) return;

    try {
      await this.clientService.updateClient(this.clientId, this.form.value);
      alert('Client mis à jour avec succès');
      this.router.navigate(['/listeClient']);
    } catch (error) {
      console.error('Erreur lors de la mise à jour', error);
    }
  }
}
