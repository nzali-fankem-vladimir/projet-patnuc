// Validation pour les permis de pêche artisanale
import { PermisPecheData } from '../types/permis-peche';

export interface ValidationError {
  field: string;
  message: string;
}

export const validatePermisPeche = (data: PermisPecheData): ValidationError[] => {
  const errors: ValidationError[] = [];

  // Validation type de permis
  if (!data.type_permit) errors.push({ field: 'type_permit', message: 'Le type de permis est requis' });
  if (data.type_permit && !['continental', 'maritime'].includes(data.type_permit)) {
    errors.push({ field: 'type_permit', message: 'Type de permis invalide' });
  }

  // Validation documents
  if (!data.stamped_request) errors.push({ field: 'stamped_request', message: 'La demande timbrée est requise' });
  if (!data.photos) errors.push({ field: 'photos', message: 'Les photos d\'identité sont requises' });
  if (!data.fishing_gear_info) errors.push({ field: 'fishing_gear_info', message: 'La désignation des engins est requise' });
  if (!data.boat_info) errors.push({ field: 'boat_info', message: 'La désignation des embarcations est requise' });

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