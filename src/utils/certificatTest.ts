// Tests de validation pour le certificat sanitaire
import { CertificatSanitaireData } from '../types/certificat-sanitaire';
import { validateCertificatSanitaire, isFormStepValid } from './certificatValidation';

// Données de test valides
export const validCertificatData: CertificatSanitaireData = {
  nom: 'Dupont',
  prenom: 'Jean',
  telephone: '+237123456789',
  email: 'jean.dupont@email.com',
  adresseComplete: '123 Rue de la Paix, Yaoundé',
  type_demande: 'animaux',
  declaration_denrees: new File(['test'], 'declaration.pdf', { type: 'application/pdf' }),
  carnet_vaccination: new File(['test'], 'vaccination.pdf', { type: 'application/pdf' }),
  photocopie_cni: new File(['test'], 'cni.jpg', { type: 'image/jpeg' }),
  recu_paiement: new File(['test'], 'recu.pdf', { type: 'application/pdf' }),
};

// Données de test invalides
export const invalidCertificatData: CertificatSanitaireData = {
  nom: '',
  prenom: '',
  telephone: 'invalid',
  email: 'invalid-email',
  adresseComplete: '',
  type_demande: 'invalid' as any,
  declaration_denrees: null,
  carnet_vaccination: null,
  photocopie_cni: null,
  recu_paiement: null,
};

// Fonction de test
export const runCertificatTests = () => {
  console.log('🧪 Tests de validation du certificat sanitaire');
  
  // Test 1: Données valides
  const validErrors = validateCertificatSanitaire(validCertificatData);
  console.log('✅ Test données valides:', validErrors.length === 0 ? 'PASS' : 'FAIL');
  if (validErrors.length > 0) {
    console.log('Erreurs:', validErrors);
  }
  
  // Test 2: Données invalides
  const invalidErrors = validateCertificatSanitaire(invalidCertificatData);
  console.log('✅ Test données invalides:', invalidErrors.length > 0 ? 'PASS' : 'FAIL');
  console.log('Erreurs trouvées:', invalidErrors.length);
  
  // Test 3: Validation par étapes
  console.log('✅ Test validation étape 1:', isFormStepValid(1, validCertificatData) ? 'PASS' : 'FAIL');
  console.log('✅ Test validation étape 2:', isFormStepValid(2, validCertificatData) ? 'PASS' : 'FAIL');
  console.log('✅ Test validation étape 3:', isFormStepValid(3, validCertificatData) ? 'PASS' : 'FAIL');
  
  // Test 4: Validation spécifique animaux
  const dataAnimaux = { ...validCertificatData, type_demande: 'animaux' as const };
  const animauxErrors = validateCertificatSanitaire(dataAnimaux);
  console.log('✅ Test spécifique animaux:', animauxErrors.length === 0 ? 'PASS' : 'FAIL');
  
  // Test 5: Validation denrées (sans carnet vaccination)
  const dataDenrees = { 
    ...validCertificatData, 
    type_demande: 'denrees' as const,
    carnet_vaccination: null 
  };
  const denreesErrors = validateCertificatSanitaire(dataDenrees);
  console.log('✅ Test spécifique denrées:', denreesErrors.length === 0 ? 'PASS' : 'FAIL');
  
  console.log('🏁 Tests terminés');
};