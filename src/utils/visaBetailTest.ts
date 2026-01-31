// Tests unitaires pour la validation du visa bétail
import { validateVisaBetail, validateFile } from './visaBetailValidation';
import { VisaBetailData } from '../types/visa-betail';

// Test des données valides
export const testValidData = () => {
  const validData: VisaBetailData = {
    structure_id: 1,
    product_id: 1,
    quantite: 50,
    pays_destination: 'Nigeria',
    stamped_request: new File(['test'], 'test.pdf', { type: 'application/pdf' }),
    patent_copy: new File(['test'], 'test.pdf', { type: 'application/pdf' }),
    export_license_copy: new File(['test'], 'test.pdf', { type: 'application/pdf' }),
    national_id_copy: new File(['test'], 'test.pdf', { type: 'application/pdf' }),
    medical_certificate: new File(['test'], 'test.pdf', { type: 'application/pdf' }),
    merchant_authorization: new File(['test'], 'test.pdf', { type: 'application/pdf' }),
    professional_card_copy: new File(['test'], 'test.pdf', { type: 'application/pdf' }),
    exploitation_tax_receipt: new File(['test'], 'test.pdf', { type: 'application/pdf' }),
  };

  const errors = validateVisaBetail(validData);
  console.log('Test données valides:', errors.length === 0 ? 'PASS' : 'FAIL', errors);
};

// Test des données invalides
export const testInvalidData = () => {
  const invalidData: VisaBetailData = {
    structure_id: null,
    product_id: null,
    quantite: null,
    pays_destination: '',
    stamped_request: null,
    patent_copy: null,
    export_license_copy: null,
    national_id_copy: null,
    medical_certificate: null,
    merchant_authorization: null,
    professional_card_copy: null,
    exploitation_tax_receipt: null,
  };

  const errors = validateVisaBetail(invalidData);
  console.log('Test données invalides:', errors.length > 0 ? 'PASS' : 'FAIL', `${errors.length} erreurs trouvées`);
};

// Test validation fichier
export const testFileValidation = () => {
  // Fichier valide
  const validFile = new File(['test'], 'test.pdf', { type: 'application/pdf' });
  const validErrors = validateFile(validFile);
  console.log('Test fichier valide:', validErrors.length === 0 ? 'PASS' : 'FAIL');

  // Fichier invalide (type)
  const invalidFile = new File(['test'], 'test.txt', { type: 'text/plain' });
  const invalidErrors = validateFile(invalidFile);
  console.log('Test fichier invalide:', invalidErrors.length > 0 ? 'PASS' : 'FAIL');
};

// Exécuter tous les tests
export const runAllTests = () => {
  console.log('=== TESTS VISA BÉTAIL ===');
  testValidData();
  testInvalidData();
  testFileValidation();
  console.log('=== FIN TESTS ===');
};