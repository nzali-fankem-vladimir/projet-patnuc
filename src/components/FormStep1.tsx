import React, { useState } from 'react';
import { User, Phone, Mail, MapPin, CreditCard } from 'lucide-react';

interface FormStep1Data {
  nom: string;
  prenom: string;
  telephone: string;
  email: string;
  adresseComplete: string;
}

interface FormStep1Props {
  data: FormStep1Data;
  onChange: (data: FormStep1Data) => void;
  onNext: () => void;
}

export default function FormStep1({ data, onChange, onNext }: FormStep1Props) {
  const [focusedField, setFocusedField] = useState<string | null>(null);

  const handleInputChange = (field: string, value: string) => {
    onChange({ ...data, [field]: value });
  };

  const isFormValid = () => {
    return data.nom && data.prenom && data.telephone && data.email && data.adresseComplete;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isFormValid()) {
      onNext();
    }
  };

  return (
    <div className="bg-white p-8 rounded-lg shadow-sm">
      <h2 className="text-xl font-semibold text-gray-800 mb-6">Identification du demandeur</h2>
      
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="relative">
          <User className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
          <input
            type="text"
            placeholder="Nom*"
            value={data.nom}
            onChange={(e) => handleInputChange('nom', e.target.value)}
            onFocus={() => setFocusedField('nom')}
            onBlur={() => setFocusedField(null)}
            className={`w-full pl-10 pr-4 py-3 border-2 rounded-lg focus:outline-none transition-colors
              ${focusedField === 'nom' || data.nom ? 'border-green-500' : 'border-gray-300'}
            `}
            required
          />
        </div>

        <div className="relative">
          <User className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
          <input
            type="text"
            placeholder="Prénom*"
            value={data.prenom}
            onChange={(e) => handleInputChange('prenom', e.target.value)}
            onFocus={() => setFocusedField('prenom')}
            onBlur={() => setFocusedField(null)}
            className={`w-full pl-10 pr-4 py-3 border-2 rounded-lg focus:outline-none transition-colors
              ${focusedField === 'prenom' || data.prenom ? 'border-green-500' : 'border-gray-300'}
            `}
            required
          />
        </div>

        <div className="relative">
          <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
          <input
            type="tel"
            placeholder="Numéro de téléphone*"
            value={data.telephone}
            onChange={(e) => handleInputChange('telephone', e.target.value)}
            onFocus={() => setFocusedField('telephone')}
            onBlur={() => setFocusedField(null)}
            className={`w-full pl-10 pr-4 py-3 border-2 rounded-lg focus:outline-none transition-colors
              ${focusedField === 'telephone' || data.telephone ? 'border-green-500' : 'border-gray-300'}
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
              ${focusedField === 'email' || data.email ? 'border-green-500' : 'border-gray-300'}
            `}
            required
          />
        </div>

        <div className="relative">
          <MapPin className="absolute left-3 top-3 text-gray-400 w-5 h-5" />
          <textarea
            placeholder="Adresse complète*"
            value={data.adresseComplete}
            onChange={(e) => handleInputChange('adresseComplete', e.target.value)}
            onFocus={() => setFocusedField('adresseComplete')}
            onBlur={() => setFocusedField(null)}
            className={`w-full pl-10 pr-4 py-3 border-2 rounded-lg focus:outline-none transition-colors resize-none h-20
              ${focusedField === 'adresseComplete' || data.adresseComplete ? 'border-green-500' : 'border-gray-300'}
            `}
            required
          />
        </div>

        <div className="pt-4">
          <button
            type="submit"
            disabled={!isFormValid()}
            className={`w-full py-3 rounded-lg font-semibold text-white transition-colors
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