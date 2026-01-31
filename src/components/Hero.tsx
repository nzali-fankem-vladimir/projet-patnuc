import React from 'react';

interface HeroProps {
  selectedMinistry: 'MINADER' | 'MINEPIA';
  setSelectedMinistry: (ministry: 'MINADER' | 'MINEPIA') => void;
}

const Hero: React.FC<HeroProps> = (
  // { selectedMinistry, setSelectedMinistry }
) => {
  return (
    <div className="bg-blue-700 text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          <div className='bg-white/30 p-4 rounded-lg text-center'>
            <h2 className="text-2xl font-bold">MINISTÈRE DE L'ELEVAGE, DES PECHES</h2>
            <h2 className="text-2xl font-bold">ET DES INDUSTRIES ANIMALES</h2>
          </div>
          <div className="flex space-x-0 bg-white rounded-full p-1">
            {/* <button 
              onClick={() => setSelectedMinistry('MINADER')}
              className={`px-6 py-2 rounded-full font-medium transition-colors ${
                selectedMinistry === 'MINADER' 
                  ? 'bg-blue-600 text-white' 
                  : 'text-green-950 hover:bg-gray-100'
              }`}
            >
              MINADER
            </button>
            <button 
              onClick={() => setSelectedMinistry('MINEPIA')}
              className={`px-6 py-2 rounded-full font-medium transition-colors ${
                selectedMinistry === 'MINEPIA' 
                  ? 'bg-blue-600 text-white' 
                  : 'text-blue-600 hover:bg-gray-100'
              }`}
            >
              MINEPIA
            </button> */}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;