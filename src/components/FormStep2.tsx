import React, { useState } from 'react';
import { Wheat, Leaf, ChevronDown } from 'lucide-react';

interface FormStep2Data {
  typeCommerce: string;
}

interface FormStep2Props {
  data: FormStep2Data;
  onChange: (data: FormStep2Data) => void;
  onNext: () => void;
  onPrevious: () => void;
}

export default function FormStep2({ data, onChange, onNext, onPrevious }: FormStep2Props) {
  const [focusedField, setFocusedField] = useState<string | null>(null);

  const handleInputChange = (field: string, value: string) => {
    onChange({ ...data, [field]: value });
  };

  const isFormValid = () => {
    return data.typeCommerce;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isFormValid()) {
      onNext();
    }
  };

  return (
    <div className="bg-white p-8 rounded-lg shadow-sm">
      <h2 className="text-xl font-semibold text-gray-800 mb-6">Informations sur le commerce</h2>
      
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="relative">
          <Wheat className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
          <select
            value={data.typeCommerce}
            onChange={(e) => handleInputChange('typeCommerce', e.target.value)}
            onFocus={() => setFocusedField('typeCommerce')}
            onBlur={() => setFocusedField(null)}
            aria-label="Type de commerce"
            className={`w-full pl-10 pr-4 py-3 border-2 rounded-lg focus:outline-none transition-colors appearance-none bg-white
              ${focusedField === 'typeCommerce' || data.typeCommerce ? 'border-green-500' : 'border-gray-300'}
            `}
            required
          >
            <option value="">Type de commerce*</option>
            <option value="animaux">Animaux</option>
            <option value="denrees">Denrées d'origine animale</option>
            <option value="halieutique">Denrées halieutiques</option>
          </select>
          <ChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5 pointer-events-none" />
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