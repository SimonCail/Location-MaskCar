import {Client} from './Client';

export type Facture = {
  id: number;
  nom_rue_facture: string;
  num_rue_facture: string;
  code_postal_facture: string;
  ville_facture: string;
  pays_facture: string;
  client_id: Client;
  created_at?: string;
  updated_at?: string;
}

export type GetResponsesFacture = {
  success: boolean;
  data: {
    facture: Facture[];
  };
  message: string;
}

export type GetResponseFacture = {
  success: boolean;
  data: {
    facture: Facture;
  };
  message: string;
}
