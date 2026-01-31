// Types pour le certificat sanitaire vétérinaire

export interface CertificatSanitaireData {
  // Type de demande (requis)
  type_demande: 'animaux' | 'denrees' | 'halieutique';
  
  // Documents requis selon le modèle Odoo
  declaration_denrees: File | null;
  carnet_vaccination: File | null; // Uniquement pour type 'animaux'
  photocopie_cni: File | null;
  recu_paiement: File | null;
}

export interface CertificatSanitaireResponse {
  success: boolean;
  reference?: string;
  id?: number;
  error?: string;
  message?: string;
}

export interface CertificatSanitaireStatus {
  id: number;
  reference: string;
  status: 'draft' | 'submitted' | 'in_progress' | 'approved' | 'rejected';
  created_date: string;
  updated_date: string;
  type_demande: 'animaux' | 'denrees' | 'halieutique';
  initiateur_name: string;
  documents: {
    declaration_denrees?: string;
    carnet_vaccination?: string;
    photocopie_cni?: string;
    recu_paiement?: string;
  };
}