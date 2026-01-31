import React from 'react';
import { Check, Circle, AlertTriangle } from 'lucide-react';

interface ProcedureDetailProps {
  procedure: {
    id: string;
    title: string;
  };
  onBack: () => void;
}

const ProcedureDetail: React.FC<ProcedureDetailProps> = ({ procedure, onBack }) => {
  const steps = [
    { id: 1, title: 'Étape de validation 1', status: 'completed' },
    { id: 2, title: 'Étape de validation 2', status: 'completed' },
    { id: 3, title: 'Étape de validation 3', status: 'current' },
    { id: 4, title: 'Étape de validation 4', status: 'pending' }
  ];

  const getStepIcon = (status: string) => {
    switch (status) {
      case 'completed': return <Check className="h-5 w-5 text-white" />;
      case 'current': return <Circle className="h-5 w-5 text-white fill-current" />;
      case 'pending': return <Circle className="h-5 w-5 text-gray-400" />;
      default: return null;
    }
  };

  const getStepBgColor = (status: string) => {
    switch (status) {
      case 'completed': return 'bg-green-500';
      case 'current': return 'bg-blue-500';
      case 'pending': return 'bg-gray-200';
      default: return 'bg-gray-200';
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
      <button
        onClick={onBack}
        className="mb-6 text-blue-600 hover:text-blue-700 font-medium"
      >
        ← Retour à la liste
      </button>

      <div className="bg-orange-50 border border-orange-200 rounded-lg p-4 mb-6">
        <div className="flex justify-between items-start">
          <div>
            <h2 className="text-lg font-semibold text-gray-900 mb-2">Procédure :</h2>
            <h3 className="text-gray-800 font-medium">{procedure.title}</h3>
          </div>
        </div>
        
        <div className="grid grid-cols-2 gap-4 mt-4 text-sm">
          <div>
            <span className="text-gray-600">Initiée le :</span>
            <div className="font-medium">08/08/2025 - 11:45</div>
          </div>
          <div>
            <span className="text-gray-600">Statut de la demande :</span>
            <div className="font-medium">En attente - Action requise</div>
          </div>
        </div>
      </div>

      <div className="space-y-4">
        {steps.map((step
        // , index
      ) => (
          <div key={step.id} className="flex items-center space-x-4">
            <div className={`w-10 h-10 rounded-full flex items-center justify-center ${getStepBgColor(step.status)}`}>
              {getStepIcon(step.status)}
            </div>
            <div className="flex-1">
              <h4 className="font-medium text-gray-900">{step.title}</h4>
            </div>
          </div>
        ))}
        
        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 flex items-center space-x-3">
          <AlertTriangle className="h-5 w-5 text-yellow-600" />
          <span className="text-yellow-800">Besoin d'un pdf clair de la cni</span>
        </div>
      </div>

      <div className="mt-8">
        <button className="w-full bg-black text-white py-3 px-6 rounded-lg font-medium hover:bg-gray-800 transition-colors">
          Intervenir
        </button>
      </div>
    </div>
  );
};

export default ProcedureDetail;