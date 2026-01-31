import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { User, Mail, Phone, Lock, Eye, EyeOff, ChevronDown, Building, MapPin, Home } from 'lucide-react';

const SignupPage = () => {
  const [formData, setFormData] = useState({
    userType: 'Personne physique',
    companyName: '',
    activityDomain: 'Élevage',
    location: '',
    fullName: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: ''
  });
  
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isUserTypeDropdownOpen, setIsUserTypeDropdownOpen] = useState(false);
  const [isDomainDropdownOpen, setIsDomainDropdownOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  React.useEffect(() => {
    if (localStorage.getItem('isAuthenticated') === 'true') {
      navigate('/');
    }
  }, [navigate]);

  const userTypes = ['Personne physique', 'Personne morale'];
  const activityDomains = ['Élevage', 'Pêche', 'Aquaculture', 'Industries animales'];

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const handleUserTypeChange = (type: string) => {
    setFormData(prev => ({ 
      ...prev, 
      userType: type,
      companyName: type === 'Personne physique' ? '' : prev.companyName,
      activityDomain: type === 'Personne physique' ? 'Élevage' : prev.activityDomain,
      location: type === 'Personne physique' ? '' : prev.location
    }));
    setIsUserTypeDropdownOpen(false);
  };

  const handleDomainChange = (domain: string) => {
    setFormData(prev => ({ ...prev, activityDomain: domain }));
    setIsDomainDropdownOpen(false);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (formData.password !== formData.confirmPassword) {
      alert('Les mots de passe ne correspondent pas');
      return;
    }
    
    setLoading(true);
    
    setTimeout(() => {
      alert('Inscription réussie ! Vous pouvez maintenant vous connecter.');
      navigate('/connexion');
      setLoading(false);
    }, 1000);
  };

  const isCompanyFieldsEnabled = formData.userType === 'Personne morale';

  return (
    <div className="h-screen flex">
      <div 
        className="w-1/2 relative bg-cover bg-center"
        style={{
          backgroundImage: `url('/src/assets/images/a1914dccfb47a9ac7ce89a01989cd1ae583744ae.jpg')`
        }}
      >
        <div className="absolute inset-0 bg-black bg-opacity-40"></div>
      </div>
      
      <div className="w-1/2 bg-white flex flex-col overflow-hidden">
        <div className="relative h-3 flex">
          <div className="flex-1 bg-green-500"></div>
          <div className="flex-1 bg-red-500 flex items-center justify-center">
            <span className="text-yellow-400" style={{fontSize: '8px'}}>⭐</span>
          </div>
          <div className="flex-1 bg-yellow-500"></div>
        </div>
        <div className="flex-1 p-4 overflow-y-auto">
            <div className="flex items-center justify-center mb-6">
              <div className="flex items-center space-x-3">
                <img src="/src/assets/images/sceaux cameroun.png" alt="République du Cameroun" className="h-10 w-10 rounded" />
                <img src="/src/assets/images/logo minepia.jpg" alt="MINEPIA" className="h-10 w-10 rounded" />
                <img src="/src/assets/images/logo patnuc.jpg" alt="PATNUC" className="h-10 w-10 rounded" />
              </div>
              <h1 className="text-xl font-bold text-gray-800 ml-4">Plateforme de téléprocédures</h1>
            </div>

            <div className="max-w-md mx-auto">
              <h2 className="text-xl font-bold text-center text-gray-800 mb-6">S'inscrire</h2>
              
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="relative">
                  <div 
                    className="w-full px-4 py-3 border border-gray-300 rounded-full bg-gray-50 flex items-center justify-between cursor-pointer"
                    onClick={() => setIsUserTypeDropdownOpen(!isUserTypeDropdownOpen)}
                  >
                    <div className="flex items-center">
                      <User className="w-5 h-5 text-gray-400 mr-3" />
                      <span className="text-gray-700">{formData.userType}</span>
                    </div>
                    <ChevronDown className={`w-5 h-5 text-gray-400 transition-transform ${isUserTypeDropdownOpen ? 'rotate-180' : ''}`} />
                  </div>
                  
                  {isUserTypeDropdownOpen && (
                    <div className="absolute top-full left-0 right-0 mt-1 bg-white border border-gray-300 rounded-lg shadow-lg z-10">
                      {userTypes.map((type) => (
                        <div
                          key={type}
                          className="px-4 py-3 hover:bg-gray-50 cursor-pointer"
                          onClick={() => handleUserTypeChange(type)}
                        >
                          {type}
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                <div className="space-y-3">
                  <div className="relative">
                    <Building className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <input
                      type="text"
                      name="companyName"
                      placeholder="Nom de l'entreprise"
                      value={formData.companyName}
                      onChange={handleInputChange}
                      disabled={!isCompanyFieldsEnabled}
                      className={`w-full pl-12 pr-4 py-3 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                        !isCompanyFieldsEnabled ? 'bg-gray-100 text-gray-400 cursor-not-allowed' : 'bg-white'
                      }`}
                    />
                  </div>

                  <div className="relative">
                    <div 
                      className={`w-full px-4 py-3 border border-gray-300 rounded-full flex items-center justify-between cursor-pointer ${
                        !isCompanyFieldsEnabled ? 'bg-gray-100 text-gray-400 cursor-not-allowed' : 'bg-white'
                      }`}
                      onClick={() => isCompanyFieldsEnabled && setIsDomainDropdownOpen(!isDomainDropdownOpen)}
                    >
                      <div className="flex items-center">
                        <Building className="w-5 h-5 text-gray-400 mr-3" />
                        <span className={isCompanyFieldsEnabled ? 'text-gray-700' : 'text-gray-400'}>
                          {isCompanyFieldsEnabled ? formData.activityDomain : 'Domaine d\'activité'}
                        </span>
                      </div>
                      <ChevronDown className={`w-5 h-5 text-gray-400 transition-transform ${isDomainDropdownOpen ? 'rotate-180' : ''}`} />
                    </div>
                    
                    {isDomainDropdownOpen && isCompanyFieldsEnabled && (
                      <div className="absolute top-full left-0 right-0 mt-1 bg-white border border-gray-300 rounded-lg shadow-lg z-10">
                        {activityDomains.map((domain) => (
                          <div
                            key={domain}
                            className="px-4 py-3 hover:bg-gray-50 cursor-pointer"
                            onClick={() => handleDomainChange(domain)}
                          >
                            {domain}
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  <div className="relative">
                    <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <input
                      type="text"
                      name="location"
                      placeholder="Localisation ou siège"
                      value={formData.location}
                      onChange={handleInputChange}
                      disabled={!isCompanyFieldsEnabled}
                      className={`w-full pl-12 pr-4 py-3 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                        !isCompanyFieldsEnabled ? 'bg-gray-100 text-gray-400 cursor-not-allowed' : 'bg-white'
                      }`}
                    />
                  </div>
                </div>

                <div className="relative">
                  <User className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type="text"
                    name="fullName"
                    placeholder="Nom complet*"
                    value={formData.fullName}
                    onChange={handleInputChange}
                    className="w-full pl-12 pr-4 py-3 border-2 border-blue-500 rounded-full focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    required
                  />
                </div>

                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type="email"
                    name="email"
                    placeholder="Email*"
                    value={formData.email}
                    onChange={handleInputChange}
                    className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    required
                  />
                </div>

                <div className="relative">
                  <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type="tel"
                    name="phone"
                    placeholder="Numéro de téléphone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>

                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type={showPassword ? "text" : "password"}
                    name="password"
                    placeholder="Mot de passe*"
                    value={formData.password}
                    onChange={handleInputChange}
                    className="w-full pl-12 pr-12 py-3 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                  >
                    {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                  </button>
                </div>

                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type={showConfirmPassword ? "text" : "password"}
                    name="confirmPassword"
                    placeholder="Confirmer mot de passe*"
                    value={formData.confirmPassword}
                    onChange={handleInputChange}
                    className="w-full pl-12 pr-12 py-3 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                  >
                    {showConfirmPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                  </button>
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-blue-600 text-white py-3 rounded-full font-semibold hover:bg-blue-700 transition duration-200 disabled:opacity-50"
                >
                  {loading ? 'Inscription...' : 'S\'inscrire'}
                </button>

                <div className="text-center">
                  <span className="text-gray-600">Vous avez déjà un compte ? </span>
                  <Link to="/connexion" className="text-blue-600 hover:text-blue-700 font-medium">
                    Connectez-vous
                  </Link>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
  );
};

export default SignupPage;