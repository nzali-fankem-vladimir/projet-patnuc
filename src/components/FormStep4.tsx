import React, { useState } from 'react';

interface FormStep4Data {
  certification: boolean;
}

interface FormStep4Props {
  data: FormStep4Data;
  onChange: (data: FormStep4Data) => void;
  onSubmit: () => void;
  onPrevious: () => void;
}

export default function FormStep4({ data, onChange, onSubmit, onPrevious }: FormStep4Props) {
  const handleCheckboxChange = (checked: boolean) => {
    onChange({ ...data, certification: checked });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (data.certification) {
      onSubmit();
    }
  };

  return (
    <div className="bg-white p-8 rounded-lg shadow-sm">
      <h2 className="text-xl font-semibold text-gray-800 mb-6">Validation & Engagement</h2>
      
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="flex items-start space-x-3">
          <input
            type="checkbox"
            id="certification"
            checked={data.certification}
            onChange={(e) => handleCheckboxChange(e.target.checked)}
            className="mt-1 w-4 h-4 text-green-600 border-gray-300 rounded focus:ring-green-500"
          />
          <label htmlFor="certification" className="text-gray-700 leading-relaxed">
            Je certifie que les informations fournies sont exactes
          </label>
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
            disabled={!data.certification}
            className={`flex-1 py-3 rounded-lg font-semibold text-white transition-colors
              ${data.certification 
                ? 'bg-green-600 hover:bg-green-700' 
                : 'bg-gray-400 cursor-not-allowed'
              }`}
          >
            Soumettre
          </button>
        </div>
      </form>
    </div>
  );
}