import React from 'react';
import { FileText, ChevronRight } from 'lucide-react';

interface Procedure {
  id: string;
  title: string;
  icon: string;
}

interface ProceduresListProps {
  onProcedureClick: (procedure: Procedure) => void;
  searchTerm: string;
  filterStatus: string;
}

const procedures: Procedure[] = [
  {
    id: '1',
    title: 'Obtenir un laisser passer pour le commerce du bétail',
    icon: '📄'
  },
  {
    id: '2',
    title: 'procédure d\'obtention d\'un certificat sanitaire pour le bétail',
    icon: '📋'
  },
  {
    id: '3',
    title: 'procédure d\'obtention d\'un certificat de transhumance du bétail',
    icon: '📋'
  },
  {
    id: '4',
    title: 'procédure d\'Obtention d\'un permis de pêche artisanale',
    icon: '📋'
  },
  {
    id: '5',
    title: 'procédure d\'obtention d\'un visa du passeport international pour bétail',
    icon: '📋'
  }
];

const ProceduresList: React.FC<ProceduresListProps> = ({ onProcedureClick, searchTerm
  // , filterStatus 
}) => {
  const filteredProcedures = procedures.filter(procedure => {
    const matchesSearch = procedure.title.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesSearch;
  });

  return (
    <div className="space-y-4">
      {filteredProcedures.map((procedure) => (
        <div 
          key={procedure.id}
          onClick={() => onProcedureClick(procedure)}
          className="bg-white border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow cursor-pointer group"
        >
          <div className="flex items-center justify-between">
            <div className="flex items-start space-x-4">
              <div className="bg-gray-800 text-white p-3 rounded">
                <FileText className="h-6 w-6" />
              </div>
              <div className="flex-1">
                <h3 className="font-medium text-gray-900 group-hover:text-blue-600 transition-colors text-base leading-relaxed">
                  {procedure.title}
                </h3>
              </div>
            </div>
            <ChevronRight className="h-6 w-6 text-gray-400 group-hover:text-blue-600 transition-colors flex-shrink-0" />
          </div>
        </div>
      ))}
    </div>
  );
};

export default ProceduresList;