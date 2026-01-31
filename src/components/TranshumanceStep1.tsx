import React, { useState } from 'react';
import { User, Mail, Lock, Phone } from 'lucide-react';

interface TranshumanceStep1Data {
  nom: string;
  email: string;
  mot_de_passe: string;
  telephone?: string;
}

interface TranshumanceStep1Props {
  data: TranshumanceStep1Data;
  onChange: (data: TranshumanceStep1Data) => void;
  onNext: () => void;
  onPrevious: () => void;
}

export default function TranshumanceStep1({ data, onChange, onNext }: TranshumanceStep1Props) {
  const [focusedField, setFocusedField] = useState<string | null>(null);

  const handleInputChange = (field: string, value: string) => {
    onChange({ ...data, [field]: value });
  };

  const isFormValid = () => {
    return data.nom && data.email && data.mot_de_passe && data.mot_de_passe.length >= 6;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isFormValid()) {
      onNext();
    }
  };

  return (
    <div className="bg-white p-8 rounded-lg shadow-sm">
      <h2 className="text-xl font-semibold text-gray-800 mb-6">Informations d'authentification</h2>
      
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="relative">
          <User className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
          <input
            type="text"
            placeholder="Nom complet*"
            value={data.nom}
            onChange={(e) => handleInputChange('nom', e.target.value)}
            onFocus={() => setFocusedField('nom')}
            onBlur={() => setFocusedField(null)}
            className={`w-full pl-10 pr-4 py-3 border-2 rounded-lg focus:outline-none transition-colors
              ${focusedField === 'nom' || data.nom ? 'border-blue-500' : 'border-gray-300'}
            `}
            required
          />
        </div>

        <div className="relative">
          <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
          <input
            type="email"
            placeholder="Email*"
            value={data.email}
            onChange={(e) => handleInputChange('email', e.target.value)}
            onFocus={() => setFocusedField('email')}
            onBlur={() => setFocusedField(null)}
            className={`w-full pl-10 pr-4 py-3 border-2 rounded-lg focus:outline-none transition-colors
              ${focusedField === 'email' || data.email ? 'border-blue-500' : 'border-gray-300'}
            `}
            required
          />
        </div>

        <div className="relative">
          <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
          <input
            type="password"
            placeholder="Mot de passe* (min. 6 caractères)"
            value={data.mot_de_passe}
            onChange={(e) => handleInputChange('mot_de_passe', e.target.value)}
            onFocus={() => setFocusedField('mot_de_passe')}
            onBlur={() => setFocusedField(null)}
            className={`w-full pl-10 pr-4 py-3 border-2 rounded-lg focus:outline-none transition-colors
              ${focusedField === 'mot_de_passe' || data.mot_de_passe ? 'border-blue-500' : 'border-gray-300'}
            `}
            required
            minLength={6}
          />
        </div>

        <div className="relative">
          <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
          <input
            type="tel"
            placeholder="Téléphone (optionnel)"
            value={data.telephone || ''}
            onChange={(e) => handleInputChange('telephone', e.target.value)}
            onFocus={() => setFocusedField('telephone')}
            onBlur={() => setFocusedField(null)}
            className={`w-full pl-10 pr-4 py-3 border-2 rounded-lg focus:outline-none transition-colors
              ${focusedField === 'telephone' || data.telephone ? 'border-blue-500' : 'border-gray-300'}
            `}
          />
        </div>

        <div className="bg-blue-50 p-4 rounded-lg">
          <h3 className="font-medium text-blue-800 mb-2">Information</h3>
          <p className="text-sm text-blue-700">
            Ces informations serviront à créer votre compte utilisateur pour suivre votre demande.
          </p>
        </div>

        <div className="pt-4">
          <button
            type="submit"
            disabled={!isFormValid()}
            className={`w-full py-3 rounded-lg font-semibold text-white transition-colors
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