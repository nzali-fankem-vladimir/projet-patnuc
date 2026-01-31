import React from 'react';
import { Download } from 'lucide-react';

interface HistoryItem {
  id: string;
  title: string;
  date: string;
  time: string;
  status: 'action-required' | 'in-progress' | 'validated';
  hasDocument?: boolean;
  details?: string;
}

interface HistoryListProps {
  onItemClick: (item: HistoryItem) => void;
  searchTerm: string;
  filterStatus: string;
}

const historyItems: HistoryItem[] = [
  {
    id: '1',
    title: 'Obtenir un laisser passer pour le commerce du bétail',
    date: '08/08/2025',
    time: '11:45',
    status: 'action-required',
    details: 'Action requise'
  },
  {
    id: '2',
    title: 'Obtenir un laisser passer pour le commerce du bétail',
    date: '08/08/2025',
    time: '11:45',
    status: 'in-progress',
    details: 'En cours'
  },
  {
    id: '3',
    title: 'Obtenir un laisser passer pour le commerce du bétail',
    date: '09/07/2025',
    time: '16:41',
    status: 'validated',
    hasDocument: true,
    details: 'Validée'
  },
  {
    id: '4',
    title: 'Obtenir un laisser passer pour le commerce du bétail',
    date: '08/08/2025',
    time: '11:45',
    status: 'action-required',
    details: 'Action requise'
  }
];

const getStatusColor = (status: string) => {
  switch (status) {
    case 'action-required': return 'border-l-orange-500';
    case 'in-progress': return 'border-l-blue-500';
    case 'validated': return 'border-l-green-500';
    default: return 'border-l-gray-300';
  }
};

const getStatusBadgeColor = (status: string) => {
  switch (status) {
    case 'action-required': return 'bg-orange-100 text-orange-800';
    case 'in-progress': return 'bg-blue-100 text-blue-800';
    case 'validated': return 'bg-green-100 text-green-800';
    default: return 'bg-gray-100 text-gray-800';
  }
};

const getStatusText = (status: string) => {
  switch (status) {
    case 'action-required': return 'Action requise •';
    case 'in-progress': return 'En cours •';
    case 'validated': return 'Validée •';
    default: return '';
  }
};

const HistoryList: React.FC<HistoryListProps> = ({ onItemClick, searchTerm, filterStatus }) => {
  const filteredItems = historyItems.filter(item => {
    const matchesSearch = item.title.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = filterStatus === 'all' || item.status === filterStatus;
    return matchesSearch && matchesFilter;
  });

  const groupedItems = filteredItems.reduce((groups: { [key: string]: HistoryItem[] }, item) => {
    const dateKey = item.date === '08/08/2025' ? 'Jeudi, 08 août 2025' : 'Lundi, 09 juillet 2025';
    if (!groups[dateKey]) {
      groups[dateKey] = [];
    }
    groups[dateKey].push(item);
    return groups;
  }, {});

  return (
    <div className="space-y-6">
      {Object.entries(groupedItems).map(([dateGroup, items]) => (
        <div key={dateGroup}>
          <div className="text-sm text-gray-600 font-medium mb-4">{dateGroup}</div>
          
          <div className="space-y-4">
            {items.map((item, index) => {
              const isFirstItem = dateGroup === 'Jeudi, 08 août 2025' && index === 0;
              
              return (
                <div 
                  key={item.id}
                  onClick={() => onItemClick(item)}
                  className={`rounded-lg p-4 cursor-pointer transition-all border-l-4 ${
                    isFirstItem 
                      ? 'bg-green-600 text-white hover:bg-green-700' 
                      : 'bg-white border border-gray-200 hover:shadow-md'
                  } ${getStatusColor(item.status)}`}
                >
                  <div className="flex justify-between items-start">
                    <div className="flex-1">
                      <h3 className={`font-medium ${isFirstItem ? 'text-white' : 'text-gray-900'}`}>
                        {item.title}
                      </h3>
                      <p className={`text-sm mt-1 ${
                        isFirstItem ? 'text-green-100' : 'text-gray-600'
                      }`}>
                        {item.status === 'validated' ? 'Délivrée' : 'Initiée'} le {item.date} - {item.time}
                      </p>
                      
                      {!isFirstItem && item.status !== 'validated' && (
                        <button className="text-blue-600 text-sm mt-2 hover:underline">
                          Cliquez pour avoir plus d'informations
                        </button>
                      )}
                      
                      {item.hasDocument && (
                        <button className="flex items-center space-x-2 bg-gray-800 text-white px-3 py-2 rounded text-sm mt-3 hover:bg-gray-900 transition-colors">
                          <Download className="h-4 w-4" />
                          <span>Télécharger le document</span>
                        </button>
                      )}
                    </div>
                    
                    <span className={`px-3 py-1 rounded text-sm font-medium flex-shrink-0 ${
                      isFirstItem 
                        ? 'bg-orange-200 text-orange-800' 
                        : getStatusBadgeColor(item.status)
                    }`}>
                      {getStatusText(item.status)}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );
};

export default HistoryList;