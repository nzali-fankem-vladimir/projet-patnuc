import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Mail, Home } from 'lucide-react';

const ForgotPasswordPage = () => {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    
    setTimeout(() => {
      setSubmitted(true);
      setLoading(false);
      setTimeout(() => {
        navigate('/verification-code');
      }, 2000);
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
                to="/" 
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
            <h2 className="text-xl font-bold text-center text-gray-800 mb-6">Mot de passe oublié</h2>
              
            {!submitted ? (
              <>
                <p className="text-gray-600 mb-6 text-center">
                  Entrez votre adresse e-mail et nous vous enverrons un lien pour réinitialiser votre mot de passe.
                </p>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <input
                      type="email"
                      name="email"
                      placeholder="Adresse e-mail*"
                      value={email}
                      onChange={e => setEmail(e.target.value)}
                      required
                      className="w-full pl-12 pr-4 py-3 border-2 border-blue-500 rounded-full focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full bg-blue-600 text-white py-3 rounded-full font-semibold hover:bg-blue-700 transition duration-200 disabled:opacity-50"
                  >
                    {loading ? 'Envoi...' : 'Envoyer le lien'}
                  </button>
                  
                  <div className="text-center">
                    <Link to="/connexion" className="text-blue-600 hover:text-blue-700 font-medium">
                      Retour à la connexion
                    </Link>
                  </div>
                </form>
              </>
            ) : (
              <div className="text-center">
                <div className="mb-4">
                  <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Mail className="w-8 h-8 text-blue-600" />
                  </div>
                </div>
                <p className="text-blue-600 mb-6">
                  Si un compte existe avec cet e-mail, un lien de réinitialisation a été envoyé à <strong>{email}</strong>.
                </p>
                <p className="text-gray-600 text-sm mb-6">
                  Vérifiez votre boîte de réception et suivez les instructions dans l'e-mail.
                </p>
                <Link 
                  to="/connexion" 
                  className="inline-block bg-blue-600 text-white py-3 px-6 rounded-full font-semibold hover:bg-blue-700 transition duration-200"
                >
                  Retour à la connexion
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ForgotPasswordPage;