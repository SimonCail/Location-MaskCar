import {Component, inject} from '@angular/core';
import {GetResponseReservationById} from '../../../models/Reservation';
import {ReservationService} from '../../../services/reservation.service';
import {ActivatedRoute} from '@angular/router';
import {FormBuilder, FormGroup} from '@angular/forms';

@Component({
  selector: 'app-retrait-voiture',
  imports: [],
  templateUrl: './retrait-voiture.component.html',
  standalone: true,
  styleUrl: './retrait-voiture.component.css'
})
export class RetraitVoitureComponent {

  // services
  private route = inject(ActivatedRoute);
  private reservationService = inject(ReservationService);
  private fb = inject(FormBuilder);


  reservation!: GetResponseReservationById;
  retraitForm!: FormGroup;

  ngOnInit() {
    const id = this.route.snapshot.params['id']; // récupère l'id dans l'URL
    this.reservationService.getReservationById(id).then(res => {
      this.reservation = res;

      this.retraitForm = this.fb.group({
        kilometrage: [''],
        niveau_essence: [''],
        etat_interieur: [''],
        etat_exterieur: [''],
        commentaire: ['']
      });
    });
  }

  async soumettreRetrait() {
    const data = this.retraitForm.value;

    await this.retraitService.createRetrait(this.reservation.id, data);
    alert("Retrait enregistré !");
  }


}
