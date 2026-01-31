// Service API spécifique pour les certificats sanitaires vétérinaires
import { API_CONFIG } from '../config/api';
import { CertificatSanitaireData, CertificatSanitaireResponse } from '../types/certificat-sanitaire';
import { validateCertificatSanitaire, validateFile } from '../utils/certificatValidation';

// Fonction pour créer une demande de certificat sanitaire
export const createCertificatSanitaire = async (
  data: CertificatSanitaireData, 
  initiateurId: string = '1'
): Promise<CertificatSanitaireResponse> => {
  try {
    // Validation des données avant soumission
    const validationErrors = validateCertificatSanitaire(data);
    if (validationErrors.length > 0) {
      return {
        success: false,
        error: validationErrors.map(e => e.message).join(', ')
      };
    }

    // Validation des fichiers
    const filesToValidate = [
      { file: data.declaration_denrees, name: 'Déclaration des denrées' },
      { file: data.photocopie_cni, name: 'Photocopie CNI' },
      { file: data.recu_paiement, name: 'Reçu de paiement' }
    ];
    
    if (data.type_demande === 'animaux' && data.carnet_vaccination) {
      filesToValidate.push({ file: data.carnet_vaccination, name: 'Carnet de vaccination' });
    }

    for (const { file, name } of filesToValidate) {
      if (file) {
        const fileErrors = validateFile(file);
        if (fileErrors.length > 0) {
          return {
            success: false,
            error: `${name}: ${fileErrors.map(e => e.message).join(', ')}`
          };
        }
      }
    }

    // Créer un FormData pour envoyer les fichiers
    const formData = new FormData();
    
    // Mapper les données selon le modèle Odoo
    formData.append('initiateur_id', initiateurId);
    formData.append('type_demande', data.type_demande); // 'animaux', 'denrees', ou 'halieutique'
    
    // Documents requis selon le modèle Odoo
    if (data.declaration_denrees) {
      formData.append('declaration_denrees', data.declaration_denrees);
    }
    
    if (data.carnet_vaccination && data.type_demande === 'animaux') {
      formData.append('carnet_vaccination', data.carnet_vaccination);
    }
    
    if (data.photocopie_cni) {
      formData.append('photocopie_cni', data.photocopie_cni);
    }
    
    if (data.recu_paiement) {
      formData.append('recu_paiement', data.recu_paiement);
    }

    const response = await fetch(`${API_CONFIG.BASE_URL}/api/vet_certificate/create`, {
      method: 'POST',
      body: formData,
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(errorData.message || `Erreur HTTP: ${response.status}`);
    }

    const result = await response.json();
    
    return {
      success: true,
      reference: result.reference || result.id,
      id: result.id,
      message: result.message || 'Certificat sanitaire créé avec succès'
    };
    
  } catch (error) {
    console.error('Erreur lors de la création du certificat sanitaire:', error);
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Erreur inconnue'
    };
  }
};

// Fonction pour obtenir le statut d'une demande
export const getCertificatStatus = async (reference: string): Promise<CertificatSanitaireResponse> => {
  try {
    // Validation du paramètre reference
    if (!reference || typeof reference !== 'string' || !/^[a-zA-Z0-9_-]+$/.test(reference)) {
      return { success: false, error: 'Référence invalide' };
    }
    
    const response = await fetch(`${API_CONFIG.BASE_URL}/api/vet_certificate/${encodeURIComponent(reference)}`, {
      method: 'GET',
      headers: API_CONFIG.DEFAULT_HEADERS,
    });

    if (!response.ok) {
      throw new Error(`Erreur HTTP: ${response.status}`);
    }

    const result = await response.json();
    return {
      success: true,
      ...result
    };
  } catch (error) {
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Erreur inconnue'
    };
  }
};

// Fonction pour lister les demandes d'un utilisateur
export const listCertificats = async (initiateurId: string): Promise<CertificatSanitaireResponse> => {
  try {
    // Validation du paramètre initiateurId
    if (!initiateurId || typeof initiateurId !== 'string' || !/^[0-9]+$/.test(initiateurId)) {
      return { success: false, error: 'ID initiateur invalide' };
    }
    
    const response = await fetch(`${API_CONFIG.BASE_URL}/api/vet_certificate/list/${encodeURIComponent(initiateurId)}`, {
      method: 'GET',
      headers: API_CONFIG.DEFAULT_HEADERS,
    });

    if (!response.ok) {
      throw new Error(`Erreur HTTP: ${response.status}`);
    }

    const result = await response.json();
    return {
      success: true,
      ...result
    };
  } catch (error) {
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Erreur inconnue'
    };
  }
};