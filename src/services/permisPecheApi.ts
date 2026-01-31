// Service API pour les permis de pêche artisanale
import { API_CONFIG } from '../config/api';
import { PermisPecheData, PermisPecheResponse } from '../types/permis-peche';
import { validatePermisPeche, validateFile } from '../utils/permisPecheValidation';

export const createPermisPeche = async (
  data: PermisPecheData, 
  initiateurId: string = '1'
): Promise<PermisPecheResponse> => {
  try {
    // Validation des données
    const validationErrors = validatePermisPeche(data);
    if (validationErrors.length > 0) {
      return {
        success: false,
        error: validationErrors.map(e => e.message).join(', ')
      };
    }

    // Validation des fichiers
    const filesToValidate = [
      { file: data.stamped_request, name: 'Demande timbrée' },
      { file: data.photos, name: 'Photos d\'identité' },
      { file: data.fishing_gear_info, name: 'Désignation des engins' },
      { file: data.boat_info, name: 'Désignation des embarcations' }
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
    
    formData.append('applicant_id', initiateurId);
    formData.append('type_permit', data.type_permit);
    
    // Documents
    if (data.stamped_request) formData.append('stamped_request', data.stamped_request);
    if (data.photos) formData.append('photos', data.photos);
    if (data.fishing_gear_info) formData.append('fishing_gear_info', data.fishing_gear_info);
    if (data.boat_info) formData.append('boat_info', data.boat_info);

    const response = await fetch(`${API_CONFIG.BASE_URL}/api/permis_peche/create`, {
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
      permit_id: result.permit_id,
      message: result.message || 'Permis de pêche créé avec succès'
    };
    
  } catch (error) {
    console.error('Erreur création permis pêche:', error);
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Erreur inconnue'
    };
  }
};

export const getPermisPecheStatus = async (reference: string): Promise<PermisPecheResponse> => {
  try {
    if (!reference || !/^[a-zA-Z0-9_-]+$/.test(reference)) {
      return { success: false, error: 'Référence invalide' };
    }
    
    const response = await fetch(`${API_CONFIG.BASE_URL}/api/permis_peche/${encodeURIComponent(reference)}`, {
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