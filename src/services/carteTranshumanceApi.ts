// Service API spécifique pour les cartes de transhumance
import { API_CONFIG } from '../config/api';
import { CarteTranshumanceData, CarteTranshumanceResponse } from '../types/carte-transhumance';
import { validateCarteTranshumance, validateFile } from '../utils/carteTranshumanceValidation';

// Fonction pour créer une demande de carte de transhumance
export const createCarteTranshumance = async (
  data: CarteTranshumanceData
): Promise<CarteTranshumanceResponse> => {
  try {
    // Validation des données avant soumission
    const validationErrors = validateCarteTranshumance(data);
    if (validationErrors.length > 0) {
      return {
        success: false,
        error: validationErrors.map(e => e.message).join(', ')
      };
    }

    // Validation des fichiers
    const filesToValidate = [
      { file: data.demande_timbree, name: 'Demande timbrée' },
      { file: data.photocopie_cni_proprietaire, name: 'Photocopie CNI Propriétaire' },
      { file: data.photocopie_cni_berger, name: 'Photocopie CNI Berger' },
      { file: data.certificat_sanitaire, name: 'Certificat sanitaire' },
      { file: data.laisser_passer_sanitaire, name: 'Laisser-passer sanitaire' },
      { file: data.recu_paiement_taxe, name: 'Reçu de paiement' }
    ];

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
    formData.append('initiateur_id', '1'); // ID utilisateur fixe pour le moment
    formData.append('proprietaire', data.proprietaire);
    formData.append('destination', data.destination);
    
    // Documents requis selon le modèle Odoo
    if (data.demande_timbree) {
      formData.append('demande_timbree', data.demande_timbree);
    }
    
    if (data.photocopie_cni_proprietaire) {
      formData.append('photocopie_cni_proprietaire', data.photocopie_cni_proprietaire);
    }
    
    if (data.photocopie_cni_berger) {
      formData.append('photocopie_cni_berger', data.photocopie_cni_berger);
    }
    
    if (data.certificat_sanitaire) {
      formData.append('certificat_sanitaire', data.certificat_sanitaire);
    }
    
    if (data.laisser_passer_sanitaire) {
      formData.append('laisser_passer_sanitaire', data.laisser_passer_sanitaire);
    }
    
    if (data.recu_paiement_taxe) {
      formData.append('recu_paiement_taxe', data.recu_paiement_taxe);
    }

    const response = await fetch(`${API_CONFIG.BASE_URL}/api/carte_transhumance/create`, {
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
      reference: result.reference,
      certificate_id: result.certificate_id,
      user_id: result.user_id,
      message: result.message || 'Carte de transhumance créée avec succès'
    };
    
  } catch (error) {
    console.error('Erreur lors de la création de la carte de transhumance:', error);
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Erreur inconnue'
    };
  }
};

// Fonction pour obtenir le statut d'une demande
export const getCarteTranshumanceStatus = async (reference: string): Promise<CarteTranshumanceResponse> => {
  try {
    // Validation du paramètre reference
    if (!reference || typeof reference !== 'string' || !/^[a-zA-Z0-9_-]+$/.test(reference)) {
      return { success: false, error: 'Référence invalide' };
    }
    
    const response = await fetch(`${API_CONFIG.BASE_URL}/api/carte_transhumance/${encodeURIComponent(reference)}`, {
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
export const listCartesTranshumance = async (initiateurId: string): Promise<CarteTranshumanceResponse> => {
  try {
    // Validation du paramètre initiateurId
    if (!initiateurId || typeof initiateurId !== 'string' || !/^[0-9]+$/.test(initiateurId)) {
      return { success: false, error: 'ID initiateur invalide' };
    }
    
    const response = await fetch(`${API_CONFIG.BASE_URL}/api/carte_transhumance/list/${encodeURIComponent(initiateurId)}`, {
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