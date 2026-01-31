import React, { useState } from 'react';
import PermisPecheStep2 from './PermisPecheStep2';
import PermisPecheStep3 from './PermisPecheStep3';
import SuccessModal from './SuccessModal';
import Notification from './Notification';
import { createPermisPeche } from '../services/permisPecheApi';
import { PermisPecheData } from '../types/permis-peche';

export default function PermisPecheForm() {
  const [currentStep, setCurrentStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [notification, setNotification] = useState<{
    type: 'success' | 'error';
    message: string;
  } | null>(null);
  const [submissionResult, setSubmissionResult] = useState<{
    reference?: string;
    message?: string;
  }>({});

  const [formData, setFormData] = useState<PermisPecheData>({
    type_permit: 'continental',
    stamped_request: null,
    photos: null,
    fishing_gear_info: null,
    boat_info: null,
  });



  const handleStep1Change = (data: any) => {
    setFormData(prev => ({ ...prev, ...data }));
  };

  const handleStep2Change = (data: any) => {
    setFormData(prev => ({ ...prev, ...data }));
  };

  const handleStep3Change = (data: any) => {
    setFormData(prev => ({ ...prev, ...data }));
  };

  const handleNext = () => {
    if (currentStep < 3) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handlePrevious = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    } 
  };

  const handleSubmit = async () => {
    setIsSubmitting(true);
    
    try {
      const result = await createPermisPeche(formData);
      
      if (result.success) {
        setSubmissionResult({
          reference: result.reference,
          message: result.message
        });
        // setShowSuccess(true); // Désactivé temporairement
        setNotification({
          type: 'success',
          message: `Demande de permis soumise avec succès ! Référence: ${result.reference || 'N/A'}`
        });
      } else {
        setNotification({
          type: 'error',
          message: result.error || 'Erreur lors de la soumission'
        });
      }
    } catch (error) {
      setNotification({
        type: 'error',
        message: 'Erreur de connexion. Veuillez réessayer.'
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleSuccessClose = () => {
    setShowSuccess(false);
    // Reset form
    setFormData({
      type_permit: 'continental',
      stamped_request: null,
      photos: null,
      fishing_gear_info: null,
      boat_info: null,
    });
    setCurrentStep(1);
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
          <PermisPecheStep2
            data={{ type_permit: formData.type_permit }}
            onChange={handleStep2Change}
            onNext={handleNext}
            onPrevious={() => {}}
          />
        )}

        {currentStep === 2 && (
          <PermisPecheStep3
            data={{
              stamped_request: formData.stamped_request,
              photos: formData.photos,
              fishing_gear_info: formData.fishing_gear_info,
              boat_info: formData.boat_info
            }}
            onChange={handleStep3Change}
            onNext={handleSubmit}
            onPrevious={handlePrevious}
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

        {showSuccess && (
          <SuccessModal
            isOpen={showSuccess}
            onClose={handleSuccessClose}
            title="Demande de permis soumise !"
            message={submissionResult.message || 'Votre demande a été enregistrée avec succès.'}
            reference={submissionResult.reference}
          />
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