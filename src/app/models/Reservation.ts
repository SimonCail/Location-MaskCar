import {Client} from './Client';
import {Voiture} from './Voiture';

export type Reservation = {
  id: number;
  liste_location: Array<string>;
  debut_location: Date;
  fin_location: Date;
  etat_location: string;
  prix_location: number;
  client: Client;
  voiture: Voiture;
  retrait: Retrait;
  garantie: Garantie;
  avenant: Avenant | null;
  created_at?: string;
  updated_at?: string;
}
