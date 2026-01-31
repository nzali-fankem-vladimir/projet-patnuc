// Service API pour l'autorisation d'exportation de bétail
import { API_CONFIG } from '../config/api';
import { VisaBetailData, VisaBetailResponse, ExportStructure, ExportProduct } from '../types/visa-betail';
import { validateVisaBetail, validateFile } from '../utils/visaBetailValidation';

export const createVisaBetail = async (
  data: VisaBetailData, 
  initiateurId: string = '1'
): Promise<VisaBetailResponse> => {
  try {
    // Validation des données
    const validationErrors = validateVisaBetail(data);
    if (validationErrors.length > 0) {
      return {
        success: false,
        error: validationErrors.map(e => e.message).join(', ')
      };
    }

    // Validation des fichiers
    const filesToValidate = [
      { file: data.stamped_request, name: 'Demande timbrée' },
      { file: data.patent_copy, name: 'Copie de la patente' },
      { file: data.export_license_copy, name: 'Copie licence d\'exportation' },
      { file: data.national_id_copy, name: 'Copie CNI' },
      { file: data.medical_certificate, name: 'Certificat médical' },
      { file: data.merchant_authorization, name: 'Autorisation d\'exercer' },
      { file: data.professional_card_copy, name: 'Carte professionnelle' },
      { file: data.exploitation_tax_receipt, name: 'Quittance taxe d\'exploitation' }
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
    formData.append('structure_id', data.structure_id?.toString() || '');
    formData.append('product_id', data.product_id?.toString() || '');
    formData.append('quantite', data.quantite?.toString() || '');
    formData.append('pays_destination', data.pays_destination);
    
    // Documents
    if (data.stamped_request) formData.append('stamped_request', data.stamped_request);
    if (data.patent_copy) formData.append('patent_copy', data.patent_copy);
    if (data.export_license_copy) formData.append('export_license_copy', data.export_license_copy);
    if (data.national_id_copy) formData.append('national_id_copy', data.national_id_copy);
    if (data.medical_certificate) formData.append('medical_certificate', data.medical_certificate);
    if (data.merchant_authorization) formData.append('merchant_authorization', data.merchant_authorization);
    if (data.professional_card_copy) formData.append('professional_card_copy', data.professional_card_copy);
    if (data.exploitation_tax_receipt) formData.append('exploitation_tax_receipt', data.exploitation_tax_receipt);

    const response = await fetch(`${API_CONFIG.BASE_URL}/api/export_authorization/create`, {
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
      authorization_id: result.authorization_id,
      message: result.message || 'Autorisation d\'exportation créée avec succès'
    };
    
  } catch (error) {
    console.error('Erreur création autorisation exportation:', error);
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Erreur inconnue'
    };
  }
};

export const getVisaBetailStatus = async (reference: string): Promise<VisaBetailResponse> => {
  try {
    if (!reference || !/^[a-zA-Z0-9_-]+$/.test(reference)) {
      return { success: false, error: 'Référence invalide' };
    }
    
    const response = await fetch(`${API_CONFIG.BASE_URL}/api/export_authorization/${encodeURIComponent(reference)}`, {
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

export const getExportStructures = async (): Promise<{ success: boolean; structures?: ExportStructure[]; error?: string }> => {
  try {
    const response = await fetch(`${API_CONFIG.BASE_URL}/api/export_structures`, {
      method: 'GET',
      headers: API_CONFIG.DEFAULT_HEADERS,
    });

    if (!response.ok) {
      throw new Error(`Erreur HTTP: ${response.status}`);
    }

    const result = await response.json();
    return { success: true, structures: result.structures };
  } catch (error) {
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Erreur inconnue'
    };
  }
};

export const getExportProducts = async (): Promise<{ success: boolean; products?: ExportProduct[]; error?: string }> => {
  try {
    const response = await fetch(`${API_CONFIG.BASE_URL}/api/export_products`, {
      method: 'GET',
      headers: API_CONFIG.DEFAULT_HEADERS,
    });

    if (!response.ok) {
      throw new Error(`Erreur HTTP: ${response.status}`);
    }

    const result = await response.json();
    return { success: true, products: result.products };
  } catch (error) {
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Erreur inconnue'
    };
  }
};