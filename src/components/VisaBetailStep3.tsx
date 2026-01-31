import React, { useState } from 'react';
import { Upload, FileText, X, CheckCircle } from 'lucide-react';

interface VisaBetailStep3Data {
  stamped_request: File | null;
  patent_copy: File | null;
  export_license_copy: File | null;
  national_id_copy: File | null;
  medical_certificate: File | null;
  merchant_authorization: File | null;
  professional_card_copy: File | null;
  exploitation_tax_receipt: File | null;
}

interface VisaBetailStep3Props {
  data: VisaBetailStep3Data;
  onChange: (data: VisaBetailStep3Data) => void;
  onNext: () => void;
  onPrevious: () => void;
}

export default function VisaBetailStep3({ data, onChange, onNext, onPrevious }: VisaBetailStep3Props) {
  const [dragOver, setDragOver] = useState<string | null>(null);

  const handleFileUpload = (field: keyof VisaBetailStep3Data, file: File) => {
    onChange({ ...data, [field]: file });
  };

  const handleFileRemove = (field: keyof VisaBetailStep3Data) => {
    onChange({ ...data, [field]: null });
  };

  const handleDrop = (e: React.DragEvent, field: keyof VisaBetailStep3Data) => {
    e.preventDefault();
    setDragOver(null);
    const files = e.dataTransfer.files;
    if (files.length > 0) {
      handleFileUpload(field, files[0]);
    }
  };

  const isFormValid = () => {
    const requiredFields: (keyof VisaBetailStep3Data)[] = [
      'stamped_request', 'patent_copy', 'export_license_copy', 'national_id_copy',
      'medical_certificate', 'merchant_authorization', 'professional_card_copy', 'exploitation_tax_receipt'
    ];
    return requiredFields.every(field => data[field] !== null);
  };

  const FileUploadField = ({ 
    field, 
    label, 
    description 
  }: { 
    field: keyof VisaBetailStep3Data; 
    label: string; 
    description: string;
  }) => {
    const file = data[field];

    return (
      <div className="space-y-2">
        <label className="block text-sm font-medium text-gray-700">
          {label} <span className="text-red-500">*</span>
        </label>
        <p className="text-sm text-gray-600 mb-2">{description}</p>
        
        {!file ? (
          <div
            className={`border-2 border-dashed rounded-lg p-6 text-center transition-colors cursor-pointer
              ${dragOver === field ? 'border-green-500 bg-green-50' : 'border-gray-300 hover:border-gray-400'}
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
          field="stamped_request" 
          label="Demande timbrée" 
          description="Formulaire de demande officiel avec timbre fiscal"
        />
        
        <FileUploadField 
          field="patent_copy" 
          label="Copie de la patente" 
          description="Copie certifiée conforme de la patente d'exploitation"
        />
        
        <FileUploadField 
          field="export_license_copy" 
          label="Copie de la licence d'exportation" 
          description="Licence d'exportation délivrée par les autorités compétentes"
        />
        
        <FileUploadField 
          field="national_id_copy" 
          label="Copie de la CNI" 
          description="Copie de la carte nationale d'identité du demandeur"
        />
        
        <FileUploadField 
          field="medical_certificate" 
          label="Certificat médical" 
          description="Certificat médical attestant de l'aptitude du demandeur"
        />
        
        <FileUploadField 
          field="merchant_authorization" 
          label="Copie d'autorisation d'exercer" 
          description="Autorisation d'exercer l'activité commerciale"
        />
        
        <FileUploadField 
          field="professional_card_copy" 
          label="Copie carte professionnelle" 
          description="Carte professionnelle du secteur d'activité"
        />
        
        <FileUploadField 
          field="exploitation_tax_receipt" 
          label="Quittance de la taxe d'exploitation" 
          description="Preuve de paiement de la taxe d'exploitation"
        />

        <div className="bg-yellow-50 p-4 rounded-lg">
          <h3 className="font-medium text-yellow-800 mb-2">Important</h3>
          <p className="text-sm text-yellow-700">
            Assurez-vous que tous les documents sont lisibles et au format PDF, JPG ou PNG.
            La taille maximale par fichier est de 10MB. Tous les documents sont obligatoires pour le traitement de votre demande.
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
            Soumettre la demande
          </button>
        </div>
      </form>
    </div>
  );
}