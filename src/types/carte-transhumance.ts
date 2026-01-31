// Types pour la carte de transhumance du bétail

export interface CarteTranshumanceData {
  // Informations spécifiques transhumance (requis)
  proprietaire: string;
  destination: string;
  
  // Documents requis
  demande_timbree: File | null;
  photocopie_cni_proprietaire: File | null;
  photocopie_cni_berger: File | null;
  certificat_sanitaire: File | null;
  laisser_passer_sanitaire: File | null;
  recu_paiement_taxe: File | null;
}

export interface CarteTranshumanceResponse {
  success: boolean;
  reference?: string;
  certificate_id?: number;
  user_id?: number;
  login?: string;
  error?: string;
  message?: string;
}

export interface CarteTranshumanceStatus {
  id: number;
  reference: string;
  state: 'draft' | 'admin_check' | 'deep_check' | 'approved' | 'rejected';
  date_demande: string;
  proprietaire: string;
  destination: string;
  initiateur_name: string;
  documents: {
    demande_timbree?: string;
    photocopie_cni_proprietaire?: string;
    photocopie_cni_berger?: string;
    certificat_sanitaire?: string;
    laisser_passer_sanitaire?: string;
    recu_paiement_taxe?: string;
  };
}