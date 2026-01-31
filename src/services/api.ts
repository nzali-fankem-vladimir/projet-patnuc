// Service API pour communiquer avec le backend Odoo
import { API_CONFIG, DEMANDE_TYPES, DemandeType } from '../config/api';
import { CertificatSanitaireData, CertificatSanitaireResponse } from '../types/certificat-sanitaire';

// Interface pour les données du formulaire complet
export interface LaissezPasserData {
  // Étape 1
  nom: string;
  prenom: string;
  telephone: string;
  email: string;
  adresseComplete: string;
  
  // Étape 2
  typeCommerce: string;
  destinationCommerce: string;
  
  // Étape 3
  adresse: string;
  superficie: string;
  certificatSanitaire: File | null;
  declarationAnimaux: File | null;
  photocopieCNI: File | null;
  recuPaiement: File | null;
}

// Fonction pour créer une demande de laissez-passer
export const createLaissezPasser = async (data: LaissezPasserData, initiateurId: string = '1'): Promise<any> => {
  try {
    // Créer un FormData pour envoyer les fichiers
    const formData = new FormData();
    
    // Ajouter toutes les données du formulaire
    formData.append('initiateur_id', initiateurId);
    formData.append('type_demande', data.typeCommerce);
    formData.append('nom', data.nom);
    formData.append('prenom', data.prenom);
    formData.append('telephone', data.telephone);
    formData.append('email', data.email);
    formData.append('adresse_complete', data.adresseComplete);
    formData.append('destination_commerce', data.destinationCommerce);
    formData.append('adresse_parcelle', data.adresse);
    formData.append('superficie', data.superficie);
    
    // Ajouter les fichiers
    if (data.certificatSanitaire) {
      formData.append('certificat_sanitaire', data.certificatSanitaire);
    }
    if (data.declarationAnimaux) {
      formData.append('declaration_denree', data.declarationAnimaux);
    }
    if (data.photocopieCNI) {
      formData.append('photocopie_cni', data.photocopieCNI);
    }
    if (data.recuPaiement) {
      formData.append('recu_paiement', data.recuPaiement);
    }

    const response = await fetch(`${API_CONFIG.BASE_URL}${API_CONFIG.ENDPOINTS.CREATE_LAISSEZ_PASSER}`, {
      method: 'POST',
      body: formData,
    });

    if (!response.ok) {
      throw new Error(`Erreur HTTP: ${response.status}`);
    }

    const result = await response.json();
    return result;
    
  } catch (error) {
    console.error('Erreur lors de la création du laissez-passer:', error);
    throw error;
  }
};

// Fonction pour récupérer le statut d'une demande
export const getLaissezPasserStatus = async (id: number): Promise<any> => {
  try {
    const response = await fetch(`${API_CONFIG.BASE_URL}${API_CONFIG.ENDPOINTS.GET_LAISSEZ_PASSER}/${id}`, {
      method: 'GET',
      headers: API_CONFIG.DEFAULT_HEADERS,
    });

    if (!response.ok) {
      throw new Error(`Erreur HTTP: ${response.status}`);
    }

    return await response.json();
  } catch (error) {
    console.error('Erreur lors de la récupération du statut:', error);
    throw error;
  }
};

// Fonction pour récupérer toutes les demandes d'un utilisateur
export const getUserDemandes = async (userId: string): Promise<any> => {
  try {
    const response = await fetch(`${API_CONFIG.BASE_URL}${API_CONFIG.ENDPOINTS.GET_USER_DEMANDES}?user_id=${userId}`, {
      method: 'GET',
      headers: API_CONFIG.DEFAULT_HEADERS,
    });

    if (!response.ok) {
      throw new Error(`Erreur HTTP: ${response.status}`);
    }

    return await response.json();
  } catch (error) {
    console.error('Erreur lors de la récupération des demandes:', error);
    throw error;
  }
};

// Fonction pour télécharger un document
export const downloadDocument = async (documentId: string): Promise<Blob> => {
  try {
    const response = await fetch(`${API_CONFIG.BASE_URL}${API_CONFIG.ENDPOINTS.DOWNLOAD_DOCUMENT}/${documentId}`, {
      method: 'GET',
    });

    if (!response.ok) {
      throw new Error(`Erreur HTTP: ${response.status}`);
    }

    return await response.blob();
  } catch (error) {
    console.error('Erreur lors du téléchargement:', error);
    throw error;
  }
};

// Fonction pour valider un fichier avant upload
export const validateFile = (file: File, maxSize: number = 5 * 1024 * 1024): boolean => {
  const allowedTypes = ['application/pdf', 'image/jpeg', 'image/png', 'image/jpg'];
  
  if (!allowedTypes.includes(file.type)) {
    throw new Error('Type de fichier non autorisé. Seuls les PDF et images sont acceptés.');
  }
  
  if (file.size > maxSize) {
    throw new Error(`Le fichier est trop volumineux. Taille maximum: ${maxSize / (1024 * 1024)}MB`);
  }
  
  return true;
};

// === CERTIFICAT SANITAIRE VÉTÉRINAIRE ===

// Fonction pour créer une demande de certificat sanitaire
export const createCertificatSanitaire = async (data: CertificatSanitaireData): Promise<CertificatSanitaireResponse> => {
  try {
    const formData = new FormData();
    
    formData.append('initiateur_id', data.initiateur_id);
    formData.append('type_demande', data.type_demande);
    
    if (data.declaration_denrees) {
      formData.append('declaration_denrees', data.declaration_denrees);
    }
    if (data.photocopie_cni) {
      formData.append('photocopie_cni', data.photocopie_cni);
    }
    if (data.recu_paiement) {
      formData.append('recu_paiement', data.recu_paiement);
    }
    if (data.carnet_vaccination && data.type_demande === 'animaux') {
      formData.append('carnet_vaccination', data.carnet_vaccination);
    }

    const response = await fetch(`${API_CONFIG.BASE_URL}/api/vet-certificate`, {
      method: 'POST',
      body: formData,
    });

    if (!response.ok) {
      throw new Error(`Erreur HTTP: ${response.status}`);
    }

    return await response.json();
  } catch (error) {
    console.error('Erreur lors de la création du certificat sanitaire:', error);
    throw error;
  }
};

// Fonction pour récupérer le statut d'un certificat sanitaire
export const getCertificatSanitaireStatus = async (id: number): Promise<CertificatSanitaireResponse> => {
  try {
    const response = await fetch(`${API_CONFIG.BASE_URL}/api/vet-certificate/${id}`, {
      method: 'GET',
      headers: API_CONFIG.DEFAULT_HEADERS,
    });

    if (!response.ok) {
      throw new Error(`Erreur HTTP: ${response.status}`);
    }

    return await response.json();
  } catch (error) {
    console.error('Erreur lors de la récupération du certificat sanitaire:', error);
    throw error;
  }
};

// Fonction pour récupérer tous les certificats sanitaires d'un utilisateur
export const getUserCertificatsSanitaires = async (userId: string): Promise<CertificatSanitaireResponse[]> => {
  try {
    const response = await fetch(`${API_CONFIG.BASE_URL}/api/vet-certificate?user_id=${userId}`, {
      method: 'GET',
      headers: API_CONFIG.DEFAULT_HEADERS,
    });

    if (!response.ok) {
      throw new Error(`Erreur HTTP: ${response.status}`);
    }

    return await response.json();
  } catch (error) {
    console.error('Erreur lors de la récupération des certificats sanitaires:', error);
    throw error;
  }
};