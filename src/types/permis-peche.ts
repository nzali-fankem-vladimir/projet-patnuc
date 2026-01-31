// Types pour le permis de pêche artisanale

export interface PermisPecheData {
  // Type de permis (requis)
  type_permit: 'continental' | 'maritime';
  
  // Documents requis
  stamped_request: File | null;
  photos: File | null;
  fishing_gear_info: File | null;
  boat_info: File | null;
}

export interface PermisPecheResponse {
  success: boolean;
  reference?: string;
  permit_id?: number;
  error?: string;
  message?: string;
}

export interface PermisPecheStatus {
  id: number;
  reference: string;
  state: 'draft' | 'admin_check' | 'deep_analysis' | 'approved' | 'rejected';
  date_demande: string;
  type_permit: string;
  applicant_name: string;
}