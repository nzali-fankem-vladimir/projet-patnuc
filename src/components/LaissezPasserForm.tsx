import React, { useState } from 'react';
import FormStep1 from './FormStep1';
import FormStep2 from './FormStep2';
import FormStep3 from './FormStep3';
import Notification from './Notification';
import { createLaissezPasser, LaissezPasserData } from '../services/api';

// Interface pour toutes les données du formulaire
interface FormData {
  // Étape 1
  nom: string;
  prenom: string;
  telephone: string;
  email: string;
  adresseComplete: string;
  
  // Étape 2
  typeCommerce: string;
  
  // Étape 3
  certificatSanitaire: File | null;
  declarationAnimaux: File | null;
  photocopieCNI: File | null;
  recuPaiement: File | null;
}

export default function LaissezPasserForm() {
  const [currentStep, setCurrentStep] = useState(2);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [notification, setNotification] = useState<{type: 'success' | 'error', message: string} | null>(null);
  
  // État centralisé pour toutes les données du formulaire
  const [formData, setFormData] = useState<FormData>({
    // Étape 1
    nom: '',
    prenom: '',
    telephone: '',
    email: '',
    adresseComplete: '',
    
    // Étape 2
    typeCommerce: '',
    
    // Étape 3
    certificatSanitaire: null,
    declarationAnimaux: null,
    photocopieCNI: null,
    recuPaiement: null,
  });

  // Fonction pour mettre à jour les données de l'étape 1
  const handleStep1Change = (data: Partial<FormData>) => {
    setFormData(prev => ({ ...prev, ...data }));
  };

  // Fonction pour mettre à jour les données de l'étape 2
  const handleStep2Change = (data: Partial<FormData>) => {
    setFormData(prev => ({ ...prev, ...data }));
  };

  // Fonction pour mettre à jour les données de l'étape 3
  const handleStep3Change = (data: Partial<FormData>) => {
    setFormData(prev => ({ ...prev, ...data }));
  };

  // Navigation entre les étapes
  const nextStep = () => setCurrentStep(prev => prev + 1);
  const prevStep = () => setCurrentStep(prev => prev - 1);

  // Soumission finale du formulaire
  const handleFinalSubmit = async () => {
    setIsSubmitting(true);
    try {
      const result = await createLaissezPasser(formData as LaissezPasserData);
      if (result?.success) {
        setNotification({
          type: 'success',
          message: `Demande créée avec succès! Référence: ${result.reference}`
        });
        // Réinitialiser le formulaire
        setCurrentStep(2);
        setFormData({
          nom: '', prenom: '', telephone: '', email: '', adresseComplete: '',
          typeCommerce: '',
          certificatSanitaire: null, declarationAnimaux: null,
          photocopieCNI: null, recuPaiement: null,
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
            Étape {currentStep - 1} sur 2
          </div>
        </div>

        {/* Rendu conditionnel des étapes */}
        {currentStep === 2 && (
          <FormStep2
            data={{
              typeCommerce: formData.typeCommerce,
            }}
            onChange={handleStep2Change}
            onNext={nextStep}
            onPrevious={() => {}} // Pas de précédent pour la première étape
          />
        )}

        {currentStep === 3 && (
          <FormStep3
            data={{
              certificatSanitaire: formData.certificatSanitaire,
              declarationAnimaux: formData.declarationAnimaux,
              photocopieCNI: formData.photocopieCNI,
              recuPaiement: formData.recuPaiement,
            }}
            onChange={handleStep3Change}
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