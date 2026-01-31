// Types pour l'autorisation d'exportation de bétail

export interface VisaBetailData {
  // Informations de base
  structure_id: number | null;
  product_id: number | null;
  quantite: number | null;
  pays_destination: string;
  
  // Documents requis (8 documents)
  stamped_request: File | null;
  patent_copy: File | null;
  export_license_copy: File | null;
  national_id_copy: File | null;
  medical_certificate: File | null;
  merchant_authorization: File | null;
  professional_card_copy: File | null;
  exploitation_tax_receipt: File | null;
}

export interface VisaBetailResponse {
  success: boolean;
  reference?: string;
  authorization_id?: number;
  error?: string;
  message?: string;
}

export interface VisaBetailStatus {
  id: number;
  reference: string;
  state: 'draft' | 'admin_check' | 'inspection' | 'conformity_check' | 'signed' | 'delivered' | 'rejected';
  date_demande: string;
  pays_destination: string;
  quantite: number;
  applicant_name: string;
}

export interface ExportStructure {
  id: number;
  name: string;
  nif: string;
  agrement_numero: string;
}

export interface ExportProduct {
  id: number;
  name: string;
  type_produit: 'bovin' | 'ovin' | 'caprin' | 'volaille' | 'autre';
  description: string;
}