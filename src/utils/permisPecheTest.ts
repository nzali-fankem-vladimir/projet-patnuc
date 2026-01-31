// Tests pour les permis de pêche artisanale
import { PermisPecheData } from '../types/permis-peche';
import { validatePermisPeche, validateFile } from './permisPecheValidation';

export const testPermisPecheValidation = () => {
  console.log('🧪 Test validation permis pêche...');
  
  // Test données valides
  const validData: PermisPecheData = {
    nom: 'Dupont',
    prenom: 'Jean',
    telephone: '+237123456789',
    email: 'jean.dupont@email.com',
    adresseComplete: '123 Rue de la Pêche, Douala',
    type_permit: 'maritime',
    stamped_request: new File(['test'], 'demande.pdf', { type: 'application/pdf' }),
    photos: new File(['test'], 'photos.jpg', { type: 'image/jpeg' }),
    fishing_gear_info: new File(['test'], 'engins.pdf', { type: 'application/pdf' }),
    boat_info: new File(['test'], 'embarcations.pdf', { type: 'application/pdf' })
  };
  
  const errors = validatePermisPeche(validData);
  console.log('✅ Données valides:', errors.length === 0 ? 'PASS' : 'FAIL');
  
  // Test données invalides
  const invalidData: PermisPecheData = {
    nom: '',
    prenom: '',
    telephone: 'invalid',
    email: 'invalid-email',
    adresseComplete: '',
    type_permit: '',
    stamped_request: null,
    photos: null,
    fishing_gear_info: null,
    boat_info: null
  };
  
  const invalidErrors = validatePermisPeche(invalidData);
  console.log('✅ Données invalides détectées:', invalidErrors.length > 0 ? 'PASS' : 'FAIL');
  
  return { validData, invalidData, errors: invalidErrors };
};

export const testFileValidation = () => {
  console.log('🧪 Test validation fichiers...');
  
  // Test fichier valide
  const validFile = new File(['test content'], 'test.pdf', { type: 'application/pdf' });
  const validErrors = validateFile(validFile);
  console.log('✅ Fichier PDF valide:', validErrors.length === 0 ? 'PASS' : 'FAIL');
  
  // Test fichier trop volumineux (simulation)
  const largeFile = new File(['x'.repeat(11 * 1024 * 1024)], 'large.pdf', { type: 'application/pdf' });
  const largeErrors = validateFile(largeFile);
  console.log('✅ Fichier trop volumineux détecté:', largeErrors.length > 0 ? 'PASS' : 'FAIL');
  
  // Test type invalide
  const invalidFile = new File(['test'], 'test.txt', { type: 'text/plain' });
  const typeErrors = validateFile(invalidFile);
  console.log('✅ Type fichier invalide détecté:', typeErrors.length > 0 ? 'PASS' : 'FAIL');
  
  return { validFile, largeFile, invalidFile };
};

export const runAllPermisPecheTests = () => {
  console.log('🚀 Démarrage tests permis pêche...');
  
  const validationTests = testPermisPecheValidation();
  const fileTests = testFileValidation();
  
  console.log('✅ Tests terminés');
  
  return {
    validation: validationTests,
    files: fileTests
  };
};