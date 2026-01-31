// Validation pour l'autorisation d'exportation de bétail
import { VisaBetailData } from '../types/visa-betail';

export interface ValidationError {
  field: string;
  message: string;
}

export const validateVisaBetail = (data: VisaBetailData): ValidationError[] => {
  const errors: ValidationError[] = [];

  // Validation des champs obligatoires
  if (!data.structure_id) errors.push({ field: 'structure_id', message: 'La structure exportatrice est requise' });
  if (!data.product_id) errors.push({ field: 'product_id', message: 'Le produit à exporter est requis' });
  if (!data.quantite || data.quantite <= 0) errors.push({ field: 'quantite', message: 'La quantité doit être supérieure à 0' });
  if (!data.pays_destination?.trim()) errors.push({ field: 'pays_destination', message: 'Le pays de destination est requis' });

  // Validation documents
  if (!data.stamped_request) errors.push({ field: 'stamped_request', message: 'La demande timbrée est requise' });
  if (!data.patent_copy) errors.push({ field: 'patent_copy', message: 'La copie de la patente est requise' });
  if (!data.export_license_copy) errors.push({ field: 'export_license_copy', message: 'La copie de la licence d\'exportation est requise' });
  if (!data.national_id_copy) errors.push({ field: 'national_id_copy', message: 'La copie de la CNI est requise' });
  if (!data.medical_certificate) errors.push({ field: 'medical_certificate', message: 'Le certificat médical est requis' });
  if (!data.merchant_authorization) errors.push({ field: 'merchant_authorization', message: 'L\'autorisation d\'exercer est requise' });
  if (!data.professional_card_copy) errors.push({ field: 'professional_card_copy', message: 'La copie de la carte professionnelle est requise' });
  if (!data.exploitation_tax_receipt) errors.push({ field: 'exploitation_tax_receipt', message: 'La quittance de la taxe d\'exploitation est requise' });

  return errors;
};

export const validateFile = (file: File): ValidationError[] => {
  const errors: ValidationError[] = [];
  const maxSize = 10 * 1024 * 1024; // 10MB
  const allowedTypes = ['application/pdf', 'image/jpeg', 'image/png', 'image/jpg'];

  if (file.size > maxSize) {
    errors.push({ field: 'file', message: 'Fichier trop volumineux (max 10MB)' });
  }

  if (!allowedTypes.includes(file.type)) {
    errors.push({ field: 'file', message: 'Type de fichier non autorisé (PDF, JPG, PNG uniquement)' });
  }

  return errors;
};