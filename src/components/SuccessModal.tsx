import React from 'react';
import { X } from 'lucide-react';

interface SuccessModalProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  message?: string;
  reference?: string;
}

export default function SuccessModal({ isOpen, onClose, title, message, reference }: SuccessModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg p-8 max-w-md w-full mx-4 relative">
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-500 hover:text-gray-700"
          aria-label="Fermer"
        >
          <X className="w-6 h-6" />
        </button>
        
        <h2 className="text-xl font-semibold text-gray-800 mb-4">{title || 'Succès'}</h2>
        
        <p className="text-gray-600 mb-6 leading-relaxed">
          {message || 'Votre demande a été traitée avec succès.'}
          {reference && (
            <><br /><strong>Référence : {reference}</strong></>
          )}
        </p>
        
        <button
          onClick={onClose}
          className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 px-6 rounded-lg font-semibold transition-colors"
        >
          Ok, j'ai compris
        </button>
      </div>
    </div>
  );
}