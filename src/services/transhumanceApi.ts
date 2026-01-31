// Service API pour les cartes de transhumance
import { API_CONFIG } from '../config/api';
import { CarteTranshumanceData, CarteTranshumanceResponse } from '../types/carte-transhumance';
import { validateCarteTranshumance, validateFile } from '../utils/transhumanceValidation';

export const createCarteTranshumance = async (
  data: CarteTranshumanceData, 
  initiateurId: string = '1'
): Promise<CarteTranshumanceResponse> => {
  try {
    // Validation des données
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
      { file: data.photocopie_cni_proprietaire, name: 'CNI Propriétaire' },
      { file: data.photocopie_cni_berger, name: 'CNI Berger' },
      { file: data.certificat_sanitaire, name: 'Certificat sanitaire' },
      { file: data.laisser_passer_sanitaire, name: 'Laisser passer sanitaire' },
      { file: data.recu_paiement_taxe, name: 'Reçu paiement taxe' }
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

    // Créer FormData
    const formData = new FormData();
    
    formData.append('initiateur_id', initiateurId);
    formData.append('proprietaire', data.proprietaire);
    formData.append('destination', data.destination);
    
    // Documents
    if (data.demande_timbree) formData.append('demande_timbree', data.demande_timbree);
    if (data.photocopie_cni_proprietaire) formData.append('photocopie_cni_proprietaire', data.photocopie_cni_proprietaire);
    if (data.photocopie_cni_berger) formData.append('photocopie_cni_berger', data.photocopie_cni_berger);
    if (data.certificat_sanitaire) formData.append('certificat_sanitaire', data.certificat_sanitaire);
    if (data.laisser_passer_sanitaire) formData.append('laisser_passer_sanitaire', data.laisser_passer_sanitaire);
    if (data.recu_paiement_taxe) formData.append('recu_paiement_taxe', data.recu_paiement_taxe);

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
      message: result.message || 'Carte de transhumance créée avec succès'
    };
    
  } catch (error) {
    console.error('Erreur création carte transhumance:', error);
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Erreur inconnue'
    };
  }
};

export const getTranshumanceStatus = async (reference: string): Promise<CarteTranshumanceResponse> => {
  try {
    if (!reference || !/^[a-zA-Z0-9_-]+$/.test(reference)) {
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
    return { success: true, ...result };
  } catch (error) {
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Erreur inconnue'
    };
  }
};