// Utilitaires de validation pour le certificat sanitaire
import { CertificatSanitaireData } from '../types/certificat-sanitaire';

export interface ValidationError {
  field: string;
  message: string;
}

export const validateCertificatSanitaire = (data: CertificatSanitaireData): ValidationError[] => {
  const errors: ValidationError[] = [];

  // Validation du type de demande
  if (!data.type_demande) {
    errors.push({ field: 'type_demande', message: 'Le type de demande est requis' });
  } else if (!['animaux', 'denrees', 'halieutique'].includes(data.type_demande)) {
    errors.push({ field: 'type_demande', message: 'Type de demande invalide' });
  }

  // Validation des documents requis
  if (!data.declaration_denrees) {
    errors.push({ field: 'declaration_denrees', message: 'La déclaration des denrées est requise' });
  }
  
  if (!data.photocopie_cni) {
    errors.push({ field: 'photocopie_cni', message: 'La photocopie de la CNI est requise' });
  }
  
  if (!data.recu_paiement) {
    errors.push({ field: 'recu_paiement', message: 'Le reçu de paiement est requis' });
  }

  // Validation spécifique pour les animaux
  if (data.type_demande === 'animaux' && !data.carnet_vaccination) {
    errors.push({ field: 'carnet_vaccination', message: 'Le carnet de vaccination est requis pour les animaux' });
  }

  return errors;
};

export const validateFile = (file: File, maxSizeMB: number = 10): ValidationError[] => {
  const errors: ValidationError[] = [];
  const allowedTypes = ['application/pdf', 'image/jpeg', 'image/png', 'image/jpg'];
  const maxSize = maxSizeMB * 1024 * 1024;

  if (!allowedTypes.includes(file.type)) {
    errors.push({ 
      field: 'file', 
      message: 'Type de fichier non autorisé. Seuls les PDF et images (JPG, PNG) sont acceptés.' 
    });
  }

  if (file.size > maxSize) {
    errors.push({ 
      field: 'file', 
      message: `Le fichier est trop volumineux. Taille maximum: ${maxSizeMB}MB` 
    });
  }

  if (file.size === 0) {
    errors.push({ 
      field: 'file', 
      message: 'Le fichier est vide' 
    });
  }

  return errors;
};

export const isFormStepValid = (step: number, data: CertificatSanitaireData): boolean => {
  const errors = validateCertificatSanitaire(data);
  
  switch (step) {
    case 1:
      return !errors.some(e => e.field === 'type_demande');
    case 2:
      const requiredDocs = ['declaration_denrees', 'photocopie_cni', 'recu_paiement'];
      if (data.type_demande === 'animaux') {
        requiredDocs.push('carnet_vaccination');
      }
      return !errors.some(e => requiredDocs.includes(e.field));
    default:
      return false;
  }
};