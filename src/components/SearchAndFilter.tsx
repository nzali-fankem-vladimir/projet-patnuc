import React, { useState } from 'react';
import { Search, ChevronDown } from 'lucide-react';

interface SearchAndFilterProps {
  searchTerm: string;
  setSearchTerm: (term: string) => void;
  filterStatus: string;
  setFilterStatus: (status: string) => void;
}

const SearchAndFilter: React.FC<SearchAndFilterProps> = ({
  searchTerm,
  setSearchTerm,
  filterStatus,
  setFilterStatus
}) => {
  const [showFilterDropdown, setShowFilterDropdown] = useState(false);

  const filterOptions = [
    { value: 'all', label: 'Tout' },
    { value: 'action-required', label: 'Action requise' },
    { value: 'in-progress', label: 'En cours' },
    { value: 'validated', label: 'Validée' }
  ];

  return (
    <div className="flex flex-col sm:flex-row gap-4 mb-6">
      <div className="flex-1 relative">
        <input
          type="text"
          placeholder="Rechercher une procédure"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full pl-4 pr-10 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
        />
        <Search className="absolute right-3 top-3.5 h-5 w-5 text-gray-400" />
      </div>
      
      <div className="relative">
        <div className="relative">
          <label className="absolute -top-2 left-3 text-xs text-gray-600 bg-white px-1">
            Filtrer par :
          </label>
          <button
            onClick={() => setShowFilterDropdown(!showFilterDropdown)}
            className="appearance-none bg-white border border-gray-300 rounded-lg px-4 py-3 pr-10 focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm min-w-[120px] text-left"
          >
            {filterOptions.find(opt => opt.value === filterStatus)?.label || 'Tout'}
          </button>
          <ChevronDown className="absolute right-3 top-3.5 h-5 w-5 text-gray-400 pointer-events-none" />
        </div>
        
        {showFilterDropdown && (
          <div className="absolute top-full left-0 mt-1 w-full bg-white border border-gray-200 rounded-lg shadow-lg z-10">
            {filterOptions.map((option) => (
              <button
                key={option.value}
                onClick={() => {
                  setFilterStatus(option.value);
                  setShowFilterDropdown(false);
                }}
                className="w-full text-left px-4 py-2 text-sm hover:bg-gray-50 first:rounded-t-lg last:rounded-b-lg"
              >
                {option.label}
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default SearchAndFilter;