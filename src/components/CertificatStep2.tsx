import React, { useState } from 'react';
import { Package, ChevronDown } from 'lucide-react';

interface CertificatStep2Data {
  type_demande: string;
}

interface CertificatStep2Props {
  data: CertificatStep2Data;
  onChange: (data: Partial<CertificatStep2Data>) => void;
  onNext: () => void;
  onPrevious: () => void;
}

export default function CertificatStep2({ data, onChange, onNext, onPrevious }: CertificatStep2Props) {
  const [focusedField, setFocusedField] = useState<string | null>(null);

  const handleInputChange = (field: string, value: string) => {
    onChange({ [field]: value });
  };

  const isFormValid = () => {
    return data.type_demande;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isFormValid()) {
      onNext();
    }
  };

  return (
    <div className="bg-white p-8 rounded-lg shadow-sm">
      <h2 className="text-xl font-semibold text-gray-800 mb-6">Objet de la demande</h2>
      
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="relative">
          <Package className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
          <select
            value={data.type_demande}
            onChange={(e) => handleInputChange('type_demande', e.target.value)}
            onFocus={() => setFocusedField('type_demande')}
            onBlur={() => setFocusedField(null)}
            className={`w-full pl-10 pr-4 py-3 border-2 rounded-lg focus:outline-none transition-colors appearance-none bg-white
              ${focusedField === 'type_demande' || data.type_demande ? 'border-green-500' : 'border-gray-300'}
            `}
            required
          >
            <option value="">Sélectionnez l'objet de la demande*</option>
            <option value="animaux">Animaux</option>
            <option value="denrees">Denrées d'origine animale</option>
            <option value="halieutique">Denrées halieutiques</option>
          </select>
          <ChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5 pointer-events-none" />
        </div>

        <div className="bg-blue-50 p-4 rounded-lg">
          <h3 className="font-medium text-blue-800 mb-2">Information</h3>
          <p className="text-sm text-blue-700">
            {data.type_demande === 'animaux' && 'Pour les animaux, vous devrez fournir un carnet de vaccination en plus des autres documents.'}
            {data.type_demande === 'denrees' && 'Pour les denrées d\'origine animale, assurez-vous que tous les documents sont conformes aux normes sanitaires.'}
            {data.type_demande === 'halieutique' && 'Pour les denrées halieutiques, vérifiez que les documents respectent les réglementations spécifiques.'}
            {!data.type_demande && 'Sélectionnez le type de demande pour voir les informations spécifiques.'}
          </p>
        </div>

        <div className="flex space-x-4 pt-4">
          <button
            type="button"
            onClick={onPrevious}
            className="flex-1 py-3 px-6 border-2 border-gray-300 text-gray-700 rounded-lg font-semibold hover:border-gray-400 transition-colors"
          >
            ← Précédent
          </button>
          <button
            type="submit"
            disabled={!isFormValid()}
            className={`flex-1 py-3 rounded-lg font-semibold text-white transition-colors
              ${isFormValid() 
                ? 'bg-green-600 hover:bg-green-700' 
                : 'bg-gray-400 cursor-not-allowed'
              }`}
          >
            Suivant
          </button>
        </div>
      </form>
    </div>
  );
}