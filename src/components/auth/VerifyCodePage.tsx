import React, { useRef, useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Home } from 'lucide-react';

const VerifyCodePage = () => {
  const [code, setCode] = useState(['', '', '', '']);
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const inputs = [useRef<HTMLInputElement>(null), useRef<HTMLInputElement>(null), useRef<HTMLInputElement>(null), useRef<HTMLInputElement>(null)];

  const handleChange = (index: number, value: string) => {
    if (!/^\d?$/.test(value)) return;
    const newCode = [...code];
    newCode[index] = value;
    setCode(newCode);

    if (value && index < 3) {
      inputs[index + 1].current?.focus();
    }
    if (!value && index > 0) {
      inputs[index - 1].current?.focus();
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (code.some(c => c === '')) {
      setError('Veuillez saisir le code complet.');
      return;
    }
    setError('');
    navigate('/connexion');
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
            <h2 className="text-xl font-bold text-center text-gray-800 mb-4">Vérification du code</h2>
            <p className="text-gray-600 mb-6 text-center">
              Nous avons envoyé un code à votre adresse e-mail.<br />
              Veuillez saisir le code à 4 chiffres pour continuer.
            </p>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="flex justify-center space-x-3 mb-2">
                {code.map((value, idx) => (
                  <input
                    key={idx}
                    ref={inputs[idx]}
                    type="text"
                    inputMode="numeric"
                    maxLength={1}
                    value={value}
                    onChange={e => handleChange(idx, e.target.value)}
                    className="w-12 h-12 text-center text-2xl border-2 border-blue-500 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
                  />
                ))}
              </div>
              {error && <div className="text-red-500 text-center text-sm">{error}</div>}
              <button
                type="submit"
                className="w-full bg-blue-600 text-white py-3 rounded-full font-semibold hover:bg-blue-700 transition duration-200"
              >
                Vérifier le code
              </button>
              <div className="text-center">
                <Link to="/mot-de-passe-oublie" className="text-blue-600 hover:text-blue-700 font-medium">
                  Renvoyer le code
                </Link>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VerifyCodePage;