import React, { useState } from 'react';
import FormStep1 from './FormStep1';
import CertificatStep2 from './CertificatStep2';
import CertificatStep3 from './CertificatStep3';
import Notification from './Notification';
import { createCertificatSanitaire, CertificatSanitaireData } from '../services/certificatApi';

// Interface pour toutes les données du formulaire certificat
interface CertificatFormData {
  // Type de demande (requis)
  type_demande: string;
  
  // Documents requis
  declaration_denrees: File | null;
  carnet_vaccination: File | null;
  photocopie_cni: File | null;
  recu_paiement: File | null;
}

export default function CertificatSanitaireForm() {
  const [currentStep, setCurrentStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [notification, setNotification] = useState<{type: 'success' | 'error', message: string} | null>(null);
  
  // État centralisé pour toutes les données du formulaire
  const [formData, setFormData] = useState<CertificatFormData>({
    // Type de demande
    type_demande: '',
    
    // Documents
    declaration_denrees: null,
    carnet_vaccination: null,
    photocopie_cni: null,
    recu_paiement: null,
  });

  // Fonction unifiée pour mettre à jour les données
  const handleFormDataChange = (data: Partial<CertificatFormData>) => {
    setFormData(prev => ({ ...prev, ...data }));
  };

  // Navigation entre les étapes
  const nextStep = () => setCurrentStep(prev => prev + 1);
  const prevStep = () => setCurrentStep(prev => prev - 1);

  // Soumission finale du formulaire
  const handleFinalSubmit = async () => {
    setIsSubmitting(true);
    try {
      const result = await createCertificatSanitaire(formData as CertificatSanitaireData);
      if (result?.success) {
        setNotification({
          type: 'success',
          message: `Demande de certificat créée avec succès! Référence: ${result.reference}`
        });
        // Réinitialiser le formulaire
        setCurrentStep(1);
        setFormData({
          type_demande: '',
          declaration_denrees: null, carnet_vaccination: null,
          photocopie_cni: null, recu_paiement: null,
        });
      } else {
        setNotification({
          type: 'error',
          message: `Erreur: ${result?.error || 'Erreur inconnue'}`
        });
      }
    } catch (error) {
      setNotification({
        type: 'error',
        message: `Erreur de connexion: ${error}`
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-2xl mx-auto">
        {/* Indicateur de progression */}
        <div className="mb-8">
          <div className="flex items-center justify-center space-x-4">
            {[1, 2].map((step) => (
              <div key={step} className="flex items-center">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold
                  ${currentStep >= step + 1 ? 'bg-blue-600 text-white' : 'bg-gray-300 text-gray-600'}
                `}>
                  {step}
                </div>
                {step < 2 && (
                  <div className={`w-16 h-1 mx-2
                    ${currentStep > step + 1 ? 'bg-blue-600' : 'bg-gray-300'}
                  `} />
                )}
              </div>
            ))}
          </div>
          <div className="text-center mt-4 text-gray-600">
            Étape {currentStep} sur 2
          </div>
        </div>

        {/* Rendu conditionnel des étapes */}
        {currentStep === 1 && (
          <CertificatStep2
            data={{
              type_demande: formData.type_demande,
            }}
            onChange={handleFormDataChange}
            onNext={nextStep}
            onPrevious={() => {}}
          />
        )}

        {currentStep === 2 && (
          <CertificatStep3
            data={{
              declaration_denrees: formData.declaration_denrees,
              carnet_vaccination: formData.carnet_vaccination,
              photocopie_cni: formData.photocopie_cni,
              recu_paiement: formData.recu_paiement,
            }}
            typeObjet={formData.type_demande}
            onChange={handleFormDataChange}
            onNext={handleFinalSubmit}
            onPrevious={prevStep}
          />
        )}

        {/* Indicateur de chargement */}
        {isSubmitting && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white p-6 rounded-lg">
              <div className="flex items-center space-x-3">
                <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-blue-600"></div>
                <span>Envoi en cours...</span>
              </div>
            </div>
          </div>
        )}

        {/* Notifications */}
        {notification && (
          <Notification
            type={notification.type}
            message={notification.message}
            onClose={() => setNotification(null)}
          />
        )}
      </div>
    </div>
  );
}