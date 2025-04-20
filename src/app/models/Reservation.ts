import {Client} from './Client';
import {Voiture} from './Voiture';
import {Retrait} from './Retrait';
import {Garantie} from './Garantie';
import {Avenant} from './Avenant';
import {Categorie} from "./Categorie";
import {Agence} from "./Agence";

export type Reservation = {
  id: number;
  liste_location: Array<OptionReservation>;
  debut_location: Date;
  fin_location: Date;
  etat_location: string;
  prix_location: number;
  client: Client;
  voiture: Voiture | null;
  retrait: Retrait | null;
  garantie: Garantie;
  avenant: Avenant | null;
  categorie: Categorie;
  agence: Agence;
  created_at?: string;
  updated_at?: string;
}

export type OptionReservation = {
  id: number;
  designation: string;
  montant: number;
}

export type GetResponseReservation = {
  success: boolean;
  data: {
    reservations: Reservation[];
  };
  message: string;
}

export type GetResponseReservationById = {
  success: boolean;
  data: {
    reservation: Reservation;
  };
  message: string;
}

export type CreateReservation = {
    success: boolean;
    data: {
        reservation: ReservationCreate;
    };
    message: string;
}

export type ReservationCreate = {
  liste_location: Array<OptionReservation>;
  debut_location: string;
  fin_location: string;
  etat_location: string;
  prix_location: number;
  client: {
    nom_client: string;
    prenom_client: string;
    email_client: string;
    tel_client: string;
    nom_rue_client: string;
    num_rue_client: string;
    ville_client: string;
    code_postal_client: string;
    pays_client: string;
    date_naissance_client: string;
  };
  voiture: null;
  retrait: null;
  garantie: {
    montant_garantie: number;
  };
  avenant: null;
  categorie: {
    type_categorie: string;
    description: string;
  };
  agence: {
    nom_agence: string;
    code_postal_agence: string;
    nom_rue_agence: string;
    num_rue_agence: string;
    ville_agence: string;
    note: number;
  };
  created_at?: string;
  updated_at?: string;
}
