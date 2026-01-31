import React, { useState } from 'react';
import { Package, ChevronDown } from 'lucide-react';

interface PermisPecheStep2Data {
  type_permit: string;
}

interface PermisPecheStep2Props {
  data: PermisPecheStep2Data;
  onChange: (data: PermisPecheStep2Data) => void;
  onNext: () => void;
  onPrevious: () => void;
}

export default function PermisPecheStep2({ data, onChange, onNext, onPrevious }: PermisPecheStep2Props) {
  const [focusedField, setFocusedField] = useState<string | null>(null);

  const handleInputChange = (field: string, value: string) => {
    onChange({ ...data, [field]: value });
  };

  const isFormValid = () => {
    return data.type_permit;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isFormValid()) {
      onNext();
    }
  };

  return (
    <div className="bg-white p-8 rounded-lg shadow-sm">
      <h2 className="text-xl font-semibold text-gray-800 mb-6">Type de permis de pêche</h2>
      
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="relative">
          <Package className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
          <select
            value={data.type_permit}
            onChange={(e) => handleInputChange('type_permit', e.target.value)}
            onFocus={() => setFocusedField('type_permit')}
            onBlur={() => setFocusedField(null)}
            className={`w-full pl-10 pr-4 py-3 border-2 rounded-lg focus:outline-none transition-colors appearance-none bg-white
              ${focusedField === 'type_permit' || data.type_permit ? 'border-green-500' : 'border-gray-300'}
            `}
            required
          >
            <option value="">Sélectionnez le type de permis*</option>
            <option value="continental">Continental</option>
            <option value="maritime">Maritime</option>
          </select>
          <ChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5 pointer-events-none" />
        </div>

        <div className="bg-blue-50 p-4 rounded-lg">
          <h3 className="font-medium text-blue-800 mb-2">Information</h3>
          <p className="text-sm text-blue-700">
            {data.type_permit === 'continental' && 'Permis pour la pêche en eaux continentales (rivières, lacs, étangs).'}
            {data.type_permit === 'maritime' && 'Permis pour la pêche en eaux maritimes (océan, mer, zones côtières).'}
            {!data.type_permit && 'Sélectionnez le type de permis pour voir les informations spécifiques.'}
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