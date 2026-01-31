import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { User, Lock, Eye, EyeOff, Home } from 'lucide-react';

const LoginPage = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  React.useEffect(() => {
    if (localStorage.getItem('isAuthenticated') === 'true') {
      navigate('/');
    }
  }, [navigate]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    
    setTimeout(() => {
      localStorage.setItem('isAuthenticated', 'true');
      localStorage.setItem('user', JSON.stringify({ id: 1, name: 'Utilisateur Test', email }));
      navigate('/');
      setLoading(false);
    }, 1000);
  };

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
      
      <div className="w-1/2 bg-white flex flex-col">
        <div className="relative h-3 flex">
          <div className="flex-1 bg-green-500"></div>
          <div className="flex-1 bg-red-500 flex items-center justify-center">
            <span className="text-yellow-400" style={{fontSize: '8px'}}>⭐</span>
          </div>
          <div className="flex-1 bg-yellow-500"></div>
        </div>
        
        <div className="p-6 border-b border-gray-100">
          <div className="flex flex-col space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <img src="/src/assets/images/sceaux cameroun.png" alt="République du Cameroun" className="h-10 w-10 rounded" />
                <img src="/src/assets/images/logo minepia.jpg" alt="MINEPIA" className="h-10 w-10 rounded" />
                <img src="/src/assets/images/logo patnuc.jpg" alt="PATNUC" className="h-10 w-10 rounded" />
              </div>
              <Link 
                to="/connexion" 
                className="p-2 rounded-full bg-gray-100 hover:bg-gray-200 transition-colors group"
                title="Retour à l'accueil"
              >
                <Home className="w-4 h-4 text-gray-600 group-hover:text-gray-800" />
              </Link>
            </div>
            <h1 className="text-gray-800 text-2xl font-semibold text-center">Plateforme de téléprocédures</h1>
          </div>
        </div>
        
        <div className="flex-1 flex items-center justify-center p-8">
          <div className="w-full max-w-sm">
            <h2 className="text-xl font-bold text-gray-800 mb-6 text-center">Connexion</h2>
            
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <User className="h-5 w-5 text-gray-400" />
                </div>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Votre email*"
                  className="w-full pl-10 pr-4 py-3 border-2 border-blue-500 rounded-full focus:outline-none focus:border-blue-600 transition-colors"
                  required
                />
              </div>
              
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Lock className="h-5 w-5 text-gray-400" />
                </div>
                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Entrer votre mot de passe*"
                  className="w-full pl-10 pr-12 py-3 border-2 border-gray-300 rounded-full focus:outline-none focus:border-blue-600 transition-colors"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute inset-y-0 right-0 pr-3 flex items-center"
                >
                  {showPassword ? (
                    <EyeOff className="h-5 w-5 text-gray-400 hover:text-gray-600" />
                  ) : (
                    <Eye className="h-5 w-5 text-gray-400 hover:text-gray-600" />
                  )}
                </button>
              </div>
              
              <div className="text-right">
                <Link to="/mot-de-passe-oublie" className="text-blue-600 hover:underline text-sm">
                  Mot de passe oublié ?
                </Link>
              </div>
              
              <button
                type="submit"
                disabled={loading}
                className="w-full bg-blue-600 text-white py-3 rounded-full font-semibold hover:bg-blue-700 transition-colors disabled:opacity-50"
              >
                {loading ? 'Connexion...' : 'Se connecter'}
              </button>
              
              <div className="text-center text-sm text-gray-600">
                Vous n'avez pas de compte ?{' '}
                <Link to="/inscription" className="text-blue-600 hover:text-blue-700 font-medium">
                  Inscrivez-vous
                </Link>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;