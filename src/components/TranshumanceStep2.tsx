import React, { useState } from 'react';
import { User, MapPin } from 'lucide-react';

interface TranshumanceStep2Data {
  proprietaire: string;
  destination: string;
}

interface TranshumanceStep2Props {
  data: TranshumanceStep2Data;
  onChange: (data: TranshumanceStep2Data) => void;
  onNext: () => void;
  onPrevious: () => void;
}

export default function TranshumanceStep2({ data, onChange, onNext, onPrevious }: TranshumanceStep2Props) {
  const [focusedField, setFocusedField] = useState<string | null>(null);

  const handleInputChange = (field: string, value: string) => {
    onChange({ ...data, [field]: value });
  };

  const isFormValid = () => {
    return data.proprietaire && data.destination;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isFormValid()) {
      onNext();
    }
  };

  return (
    <div className="bg-white p-8 rounded-lg shadow-sm">
      <h2 className="text-xl font-semibold text-gray-800 mb-6">Informations de transhumance</h2>
      
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="relative">
          <User className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
          <input
            type="text"
            placeholder="Nom complet du propriétaire*"
            value={data.proprietaire}
            onChange={(e) => handleInputChange('proprietaire', e.target.value)}
            onFocus={() => setFocusedField('proprietaire')}
            onBlur={() => setFocusedField(null)}
            className={`w-full pl-10 pr-4 py-3 border-2 rounded-lg focus:outline-none transition-colors
              ${focusedField === 'proprietaire' || data.proprietaire ? 'border-blue-500' : 'border-gray-300'}
            `}
            required
          />
        </div>

        <div className="relative">
          <MapPin className="absolute left-3 top-3 text-gray-400 w-5 h-5" />
          <textarea
            placeholder="Destination de la transhumance*"
            value={data.destination}
            onChange={(e) => handleInputChange('destination', e.target.value)}
            onFocus={() => setFocusedField('destination')}
            onBlur={() => setFocusedField(null)}
            className={`w-full pl-10 pr-4 py-3 border-2 rounded-lg focus:outline-none transition-colors resize-none h-20
              ${focusedField === 'destination' || data.destination ? 'border-blue-500' : 'border-gray-300'}
            `}
            required
          />
        </div>

        <div className="bg-yellow-50 p-4 rounded-lg">
          <h3 className="font-medium text-yellow-800 mb-2">Important</h3>
          <p className="text-sm text-yellow-700">
            Assurez-vous que les informations du propriétaire correspondent exactement à celles des documents officiels.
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
                ? 'bg-blue-600 hover:bg-blue-700' 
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