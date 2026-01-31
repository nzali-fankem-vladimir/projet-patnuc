import React, { useState } from 'react';
import TranshumanceStep1 from './TranshumanceStep1';
import TranshumanceStep2 from './TranshumanceStep2';
import TranshumanceStep3 from './TranshumanceStep3';
import Notification from './Notification';
import { createCarteTranshumance, CarteTranshumanceData } from '../services/carteTranshumanceApi';

interface TranshumanceFormData {
  // Informations transhumance (requis)
  proprietaire: string;
  destination: string;
  
  // Documents requis
  demande_timbree: File | null;
  photocopie_cni_proprietaire: File | null;
  photocopie_cni_berger: File | null;
  certificat_sanitaire: File | null;
  laisser_passer_sanitaire: File | null;
  recu_paiement_taxe: File | null;
}

export default function CarteTranshumanceForm() {
  const [currentStep, setCurrentStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [notification, setNotification] = useState<{type: 'success' | 'error', message: string} | null>(null);
  
  const [formData, setFormData] = useState<TranshumanceFormData>({
    proprietaire: '',
    destination: '',
    demande_timbree: null,
    photocopie_cni_proprietaire: null,
    photocopie_cni_berger: null,
    certificat_sanitaire: null,
    laisser_passer_sanitaire: null,
    recu_paiement_taxe: null,
  });

  const handleFormDataChange = (data: Partial<TranshumanceFormData>) => {
    setFormData(prev => ({ ...prev, ...data }));
  };

  const nextStep = () => setCurrentStep(prev => prev + 1);
  const prevStep = () => setCurrentStep(prev => prev - 1);

  const handleFinalSubmit = async () => {
    setIsSubmitting(true);
    try {
      const result = await createCarteTranshumance(formData as CarteTranshumanceData);
      if (result?.success) {
        setNotification({
          type: 'success',
          message: `Demande de carte de transhumance créée avec succès! Référence: ${result.reference}`
        });
        setCurrentStep(1);
        setFormData({
          proprietaire: '', destination: '',
          demande_timbree: null, photocopie_cni_proprietaire: null,
          photocopie_cni_berger: null, certificat_sanitaire: null,
          laisser_passer_sanitaire: null, recu_paiement_taxe: null,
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

        {currentStep === 1 && (
          <TranshumanceStep2
            data={{
              proprietaire: formData.proprietaire,
              destination: formData.destination,
            }}
            onChange={handleFormDataChange}
            onNext={nextStep}
            onPrevious={() => {}}
          />
        )}

        {currentStep === 2 && (
          <TranshumanceStep3
            data={{
              demande_timbree: formData.demande_timbree,
              photocopie_cni_proprietaire: formData.photocopie_cni_proprietaire,
              photocopie_cni_berger: formData.photocopie_cni_berger,
              certificat_sanitaire: formData.certificat_sanitaire,
              laisser_passer_sanitaire: formData.laisser_passer_sanitaire,
              recu_paiement_taxe: formData.recu_paiement_taxe,
            }}
            onChange={handleFormDataChange}
            onNext={handleFinalSubmit}
            onPrevious={prevStep}
          />
        )}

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