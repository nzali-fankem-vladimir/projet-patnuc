import React, { useState } from 'react';
import { Upload, FileText, X, CheckCircle } from 'lucide-react';

interface TranshumanceStep3Data {
  demande_timbree: File | null;
  photocopie_cni_proprietaire: File | null;
  photocopie_cni_berger: File | null;
  certificat_sanitaire: File | null;
  laisser_passer_sanitaire: File | null;
  recu_paiement_taxe: File | null;
}

interface TranshumanceStep3Props {
  data: TranshumanceStep3Data;
  onChange: (data: TranshumanceStep3Data) => void;
  onNext: () => void;
  onPrevious: () => void;
}

export default function TranshumanceStep3({ data, onChange, onNext, onPrevious }: TranshumanceStep3Props) {
  const [dragOver, setDragOver] = useState<string | null>(null);

  const handleFileUpload = (field: keyof TranshumanceStep3Data, file: File) => {
    onChange({ ...data, [field]: file });
  };

  const handleFileRemove = (field: keyof TranshumanceStep3Data) => {
    onChange({ ...data, [field]: null });
  };

  const handleDrop = (e: React.DragEvent, field: keyof TranshumanceStep3Data) => {
    e.preventDefault();
    setDragOver(null);
    const files = e.dataTransfer.files;
    if (files.length > 0) {
      handleFileUpload(field, files[0]);
    }
  };

  const isFormValid = () => {
    return Object.values(data).every(file => file !== null);
  };

  const FileUploadField = ({ 
    field, 
    label 
  }: { 
    field: keyof TranshumanceStep3Data; 
    label: string; 
  }) => {
    const file = data[field];

    return (
      <div className="space-y-2">
        <label className="block text-sm font-medium text-gray-700">
          {label} <span className="text-red-500">*</span>
        </label>
        
        {!file ? (
          <div
            className={`border-2 border-dashed rounded-lg p-6 text-center transition-colors cursor-pointer
              ${dragOver === field ? 'border-blue-500 bg-blue-50' : 'border-gray-300 hover:border-gray-400'}
            `}
            onDragOver={(e) => {
              e.preventDefault();
              setDragOver(field);
            }}
            onDragLeave={() => setDragOver(null)}
            onDrop={(e) => handleDrop(e, field)}
            onClick={() => {
              const input = document.createElement('input');
              input.type = 'file';
              input.accept = '.pdf,.jpg,.jpeg,.png';
              input.onchange = (e) => {
                const file = (e.target as HTMLInputElement).files?.[0];
                if (file) handleFileUpload(field, file);
              };
              input.click();
            }}
          >
            <Upload className="mx-auto h-8 w-8 text-gray-400 mb-2" />
            <p className="text-sm text-gray-600">
              Cliquez ou glissez-déposez votre fichier
            </p>
            <p className="text-xs text-gray-500 mt-1">
              PDF, JPG, PNG (max 10MB)
            </p>
          </div>
        ) : (
          <div className="flex items-center justify-between p-3 bg-green-50 border border-green-200 rounded-lg">
            <div className="flex items-center space-x-2">
              <CheckCircle className="h-5 w-5 text-green-600" />
              <FileText className="h-5 w-5 text-gray-600" />
              <span className="text-sm text-gray-700 truncate">{file.name}</span>
            </div>
            <button
              type="button"
              onClick={() => handleFileRemove(field)}
              className="text-red-500 hover:text-red-700"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        )}
      </div>
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isFormValid()) {
      onNext();
    }
  };

  return (
    <div className="bg-white p-8 rounded-lg shadow-sm">
      <h2 className="text-xl font-semibold text-gray-800 mb-6">Documents requis</h2>
      
      <form onSubmit={handleSubmit} className="space-y-6">
        <FileUploadField 
          field="demande_timbree" 
          label="Demande timbrée au tarif en vigueur" 
        />
        
        <FileUploadField 
          field="photocopie_cni_proprietaire" 
          label="Photocopie CNI du propriétaire" 
        />
        
        <FileUploadField 
          field="photocopie_cni_berger" 
          label="Photocopie CNI du berger" 
        />
        
        <FileUploadField 
          field="certificat_sanitaire" 
          label="Certificat sanitaire" 
        />
        
        <FileUploadField 
          field="laisser_passer_sanitaire" 
          label="Laisser-passer sanitaire" 
        />
        
        <FileUploadField 
          field="recu_paiement_taxe" 
          label="Reçu de paiement de la taxe d'inspection sanitaire" 
        />

        <div className="bg-yellow-50 p-4 rounded-lg">
          <h3 className="font-medium text-yellow-800 mb-2">Important</h3>
          <p className="text-sm text-yellow-700">
            Tous les documents sont obligatoires. Assurez-vous qu'ils sont lisibles et au format PDF, JPG ou PNG.
            La taille maximale par fichier est de 10MB.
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
            Soumettre
          </button>
        </div>
      </form>
    </div>
  );
}