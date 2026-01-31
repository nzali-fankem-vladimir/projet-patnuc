// Configuration de l'API
export const API_CONFIG = {
  // URL de base du backend Odoo
  BASE_URL: 'http://localhost:8006',
  
  // Endpoints disponibles
  ENDPOINTS: {
    CREATE_LAISSEZ_PASSER: '/api/laissez_passer/create',
    GET_LAISSEZ_PASSER: '/api/laissez_passer',
    LIST_LAISSEZ_PASSER: '/api/laissez_passer/list',
    CREATE_PERMIS_PECHE: '/api/permis_peche/create',
    GET_PERMIS_PECHE: '/api/permis_peche',
  },
  
  // Configuration des timeouts
  TIMEOUT: 20000, // 30 secondes
  
  // Headers par défaut
  DEFAULT_HEADERS: {
    'Accept': 'application/json',
  }
};

// Types de demande disponibles selon le backend
export const DEMANDE_TYPES = {
  ANIMAUX: 'animaux',
  DENREES: 'denrees',
  HALIEUTIQUE: 'halieutique'
} as const;

export type DemandeType = typeof DEMANDE_TYPES[keyof typeof DEMANDE_TYPES];