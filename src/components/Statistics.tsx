import React from 'react';
import { ArrowRight, Shield, UserCheck, ClipboardList, Bell } from 'lucide-react';

const Statistics: React.FC = () => {
  return (
    <div className="bg-white rounded-lg p-6 shadow-sm">
      <div className="text-center mb-6">
        <div className="text-4xl font-bold text-gray-900">23</div>
        <div className="text-sm text-gray-600">Total procédures</div>
      </div>
      
      <div className="grid grid-cols-3 gap-4 mb-8">
        <div className="text-center">
          <div className="text-2xl font-bold text-blue-600">02</div>
          <div className="text-xs text-gray-600">en cours</div>
        </div>
        <div className="text-center">
          <div className="text-2xl font-bold text-green-600">18</div>
          <div className="text-xs text-gray-600">validées</div>
        </div>
        <div className="text-center">
          <div className="text-2xl font-bold text-orange-600">03</div>
          <div className="text-xs text-gray-600">en attentes</div>
        </div>
      </div>

      <div>
        <h3 className="font-semibold text-gray-900 mb-4">
          Concrètement, comment la plateforme marche ?
        </h3>
        
        <div className="space-y-4">
          <div className="flex items-start space-x-3 p-3 bg-blue-50 rounded-lg">
            <div className="bg-blue-600 text-white rounded p-2">
              <ArrowRight className="h-4 w-4" />
            </div>
            <div>
              <h4 className="font-medium text-blue-900">Rediriger vous vers le ministère concerner</h4>
              <p className="text-sm text-blue-700">Vos informations sont protégées grâce à un système de connexion fiable.</p>
            </div>
          </div>

          <div className="flex items-start space-x-3 p-3 bg-blue-50 rounded-lg">
            <div className="bg-blue-600 text-white rounded p-2">
              <Shield className="h-4 w-4" />
            </div>
            <div>
              <h4 className="font-medium text-blue-900">Créez un compte sécurisé</h4>
              <p className="text-sm text-blue-700">Vos informations sont protégées grâce à un système de connexion fiable.</p>
            </div>
          </div>

          <div className="flex items-start space-x-3 p-3 bg-blue-50 rounded-lg">
            <div className="bg-blue-600 text-white rounded p-2">
              <ClipboardList className="h-4 w-4" />
            </div>
            <div>
              <h4 className="font-medium text-blue-900">Choisissez et remplissez votre démarche</h4>
              <p className="text-sm text-blue-700">Formulaires clairs, pièces jointes faciles à télécharger.</p>
            </div>
          </div>

          <div className="flex items-start space-x-3 p-3 bg-blue-50 rounded-lg">
            <div className="bg-blue-600 text-white rounded p-2">
              <Bell className="h-4 w-4" />
            </div>
            <div>
              <h4 className="font-medium text-blue-900">Suivez et recevez des notifications</h4>
              <p className="text-sm text-blue-700">Chaque étape vous est notifiée par email ou SMS, jusqu'à la validation finale.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Statistics;