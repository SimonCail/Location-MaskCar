import {Agence} from './Agence';
import {Categorie} from './Categorie';

export type Voiture = {
  id: number;
  immatriculation: string;
  marque: string;
  modele: string;
  kilometrage: number;
  etat: string;
  image: string;
  agence: Agence;
  categorie: Categorie;
  created_at?: string;
  updated_at?: string;
}
