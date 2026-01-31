import React, { useState } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Header from './components/Header';
import Hero from './components/Hero';
import TabNavigation from './components/TabNavigation';
import SearchAndFilter from './components/SearchAndFilter';
import ProceduresList from './components/ProceduresList';
import HistoryList from './components/HistoryList';
import ProcedureDetail from './components/ProcedureDetail';
import Statistics from './components/Statistics';
import LoginPage from './components/auth/LoginPage';
import SignupPage from './components/auth/SignupPage';
import ForgotPasswordPage from './components/auth/ForgotPasswordPage';
import VerifyCodePage from './components/auth/VerifyCodePage';
import ProtectedRoute from './components/auth/ProtectedRoute';

import { ArrowLeft } from 'lucide-react';
import LaissezPasserForm from './components/LaissezPasserForm';
import CertificatSanitaireForm from './components/CertificatSanitaireForm';
import CarteTranshumanceForm from './components/CarteTranshumanceForm';
import PermisPecheForm from './components/PermisPecheForm';
import VisaBetailForm from './components/VisaBetailForm';

interface Procedure {
  id: string;
  title: string;
  icon: string;
}

interface HistoryItem {
  id: string;
  title: string;
  date: string;
  time: string;
  status: 'action-required' | 'in-progress' | 'validated';
  hasDocument?: boolean;
  details?: string;
}

function MainApp() {
  const [activeView, setActiveView] = useState('home');
  const [activeTab, setActiveTab] = useState('procedures');
  const [showProceduresDropdown, setShowProceduresDropdown] = useState(false);
  const [selectedProcedure, setSelectedProcedure] = useState<Procedure | HistoryItem | null>(null);
  const [selectedMinistry, setSelectedMinistry] = useState<'MINADER' | 'MINEPIA'>('MINEPIA');
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');

  const handleProcedureClick = (procedure: Procedure) => {
    setSelectedProcedure(procedure);
    setActiveView('form');
    setShowProceduresDropdown(false);
  };



  const handleHistoryItemClick = (item: HistoryItem) => {
    setSelectedProcedure(item);
    setActiveView('detail');
  };

  const handleTabChange = (tab: string) => {
    setActiveTab(tab);
    setActiveView('procedures');
    setShowProceduresDropdown(false);
    setSearchTerm('');
    setFilterStatus('all');
  };

  const handleBackToList = () => {
    setSelectedProcedure(null);
    setActiveView('procedures');
  };

  // Close dropdown when clicking outside
  React.useEffect(() => {
    const handleClickOutside = () => {
      setShowProceduresDropdown(false);
    };

    if (showProceduresDropdown) {
      document.addEventListener('click', handleClickOutside);
      return () => document.removeEventListener('click', handleClickOutside);
    }
  }, [showProceduresDropdown]);

  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-gray-50">
      <Header 
        showProceduresDropdown={showProceduresDropdown}
        setShowProceduresDropdown={setShowProceduresDropdown}
        activeView={activeView}
        setActiveView={setActiveView}
        onProcedureClick={handleProcedureClick}
      />
      
      <Hero 
        selectedMinistry={selectedMinistry}
        setSelectedMinistry={setSelectedMinistry}
      />
      
      {activeView !== 'detail' && activeView !== 'form' && (
        <TabNavigation activeTab={activeTab} setActiveTab={handleTabChange} />
      )}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {activeView === 'detail' && selectedProcedure ? (
          <ProcedureDetail 
            procedure={selectedProcedure} 
            onBack={handleBackToList}
          />
        ) : activeView === 'form' ? (
          <div>
            <div className="flex items-center space-x-2 text-sm text-gray-600 mb-6">
              <ArrowLeft className="w-4 h-4" />
              <span 
                onClick={handleBackToList}
                className="text-blue-600 hover:text-blue-700 cursor-pointer"
              >
                Procédures
              </span>
            </div>
            <h1 className="text-3xl font-bold text-gray-800 text-center mb-8">
              {selectedProcedure?.title || 'Procédure'}
            </h1>
            {selectedProcedure?.id === '1' ? (
              <LaissezPasserForm />
            ) : selectedProcedure?.id === '2' ? (
              <CertificatSanitaireForm />
            ) : selectedProcedure?.id === '3' ? (
              <CarteTranshumanceForm />
            ) : selectedProcedure?.id === '4' ? (
              <PermisPecheForm />
            ) : selectedProcedure?.title === 'procédure d\'obtention d\'un visa du passeport international pour bétail' ? (
              <VisaBetailForm />
            ) : (
              <LaissezPasserForm />
            )}
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              {(activeView === 'home' || activeView === 'procedures') && (
                <>
                  {activeView === 'procedures' && (
                    <SearchAndFilter 
                      searchTerm={searchTerm}
                      setSearchTerm={setSearchTerm}
                      filterStatus={filterStatus}
                      setFilterStatus={setFilterStatus}
                    />
                  )}
                  {activeTab === 'procedures' ? (
                    <ProceduresList 
                      onProcedureClick={handleProcedureClick}
                      searchTerm={searchTerm}
                      filterStatus={filterStatus}
                    />
                  ) : (
                    <HistoryList 
                      onItemClick={handleHistoryItemClick}
                      searchTerm={searchTerm}
                      filterStatus={filterStatus}
                    />
                  )}
                </>
              )}
            </div>
            
            <div className="lg:col-span-1">
              <Statistics />
            </div>
          </div>
        )}
      </div>
      </div>
    </ProtectedRoute>
  );
}

function App() {
  return (
    <Routes>
      <Route path="/connexion" element={<LoginPage />} />
      <Route path="/inscription" element={<SignupPage />} />
      <Route path="/mot-de-passe-oublie" element={<ForgotPasswordPage />} />
      <Route path="/verification-code" element={<VerifyCodePage />} />
      <Route path="/" element={<MainApp />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default App;