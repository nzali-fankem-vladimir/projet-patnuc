import React, { useState, useEffect } from 'react';
import { Building, Package, Hash, Globe, ChevronDown } from 'lucide-react';
import { getExportStructures, getExportProducts } from '../services/visaBetailApi';
import { ExportStructure, ExportProduct } from '../types/visa-betail';

interface VisaBetailStep2Data {
  structure_id: number | null;
  product_id: number | null;
  quantite: number | null;
  pays_destination: string;
}

interface VisaBetailStep2Props {
  data: VisaBetailStep2Data;
  onChange: (data: VisaBetailStep2Data) => void;
  onNext: () => void;
  onPrevious: () => void;
}

export default function VisaBetailStep2({ data, onChange, onNext, onPrevious }: VisaBetailStep2Props) {
  const [focusedField, setFocusedField] = useState<string | null>(null);
  const [structures, setStructures] = useState<ExportStructure[]>([]);
  const [products, setProducts] = useState<ExportProduct[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      try {
        const [structuresResult, productsResult] = await Promise.all([
          getExportStructures(),
          getExportProducts()
        ]);

        if (structuresResult.success && structuresResult.structures) {
          setStructures(structuresResult.structures);
        }

        if (productsResult.success && productsResult.products) {
          setProducts(productsResult.products);
        }
      } catch (error) {
        console.error('Erreur lors du chargement des données:', error);
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, []);

  const handleInputChange = (field: keyof VisaBetailStep2Data, value: any) => {
    onChange({ ...data, [field]: value });
  };

  const isFormValid = () => {
    return data.structure_id && data.product_id && data.quantite && data.quantite > 0 && data.pays_destination.trim();
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isFormValid()) {
      onNext();
    }
  };

  if (loading) {
    return (
      <div className="bg-white p-8 rounded-lg shadow-sm">
        <div className="flex items-center justify-center py-8">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
          <span className="ml-3">Chargement des données...</span>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white p-8 rounded-lg shadow-sm">
      <h2 className="text-xl font-semibold text-gray-800 mb-6">Informations sur l'exportation</h2>
      
      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Structure exportatrice */}
        <div className="relative">
          <Building className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
          <select
            value={data.structure_id || ''}
            onChange={(e) => handleInputChange('structure_id', e.target.value ? parseInt(e.target.value) : null)}
            onFocus={() => setFocusedField('structure_id')}
            onBlur={() => setFocusedField(null)}
            className={`w-full pl-10 pr-4 py-3 border-2 rounded-lg focus:outline-none transition-colors appearance-none bg-white
              ${focusedField === 'structure_id' || data.structure_id ? 'border-green-500' : 'border-gray-300'}
            `}
            required
          >
            <option value="">Sélectionnez la structure exportatrice*</option>
            {structures.map((structure) => (
              <option key={structure.id} value={structure.id}>
                {structure.name} {structure.agrement_numero && `(${structure.agrement_numero})`}
              </option>
            ))}
          </select>
          <ChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5 pointer-events-none" />
        </div>

        {/* Produit à exporter */}
        <div className="relative">
          <Package className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
          <select
            value={data.product_id || ''}
            onChange={(e) => handleInputChange('product_id', e.target.value ? parseInt(e.target.value) : null)}
            onFocus={() => setFocusedField('product_id')}
            onBlur={() => setFocusedField(null)}
            className={`w-full pl-10 pr-4 py-3 border-2 rounded-lg focus:outline-none transition-colors appearance-none bg-white
              ${focusedField === 'product_id' || data.product_id ? 'border-green-500' : 'border-gray-300'}
            `}
            required
          >
            <option value="">Sélectionnez le produit à exporter*</option>
            {products.map((product) => (
              <option key={product.id} value={product.id}>
                {product.name} ({product.type_produit})
              </option>
            ))}
          </select>
          <ChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5 pointer-events-none" />
        </div>

        {/* Quantité */}
        <div className="relative">
          <Hash className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
          <input
            type="number"
            min="1"
            value={data.quantite || ''}
            onChange={(e) => handleInputChange('quantite', e.target.value ? parseInt(e.target.value) : null)}
            onFocus={() => setFocusedField('quantite')}
            onBlur={() => setFocusedField(null)}
            placeholder="Quantité demandée*"
            className={`w-full pl-10 pr-4 py-3 border-2 rounded-lg focus:outline-none transition-colors
              ${focusedField === 'quantite' || data.quantite ? 'border-green-500' : 'border-gray-300'}
            `}
            required
          />
        </div>

        {/* Pays de destination */}
        <div className="relative">
          <Globe className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
          <input
            type="text"
            value={data.pays_destination}
            onChange={(e) => handleInputChange('pays_destination', e.target.value)}
            onFocus={() => setFocusedField('pays_destination')}
            onBlur={() => setFocusedField(null)}
            placeholder="Pays de destination*"
            className={`w-full pl-10 pr-4 py-3 border-2 rounded-lg focus:outline-none transition-colors
              ${focusedField === 'pays_destination' || data.pays_destination ? 'border-green-500' : 'border-gray-300'}
            `}
            required
          />
        </div>

        <div className="bg-blue-50 p-4 rounded-lg">
          <h3 className="font-medium text-blue-800 mb-2">Information</h3>
          <p className="text-sm text-blue-700">
            Cette autorisation permet l'exportation de bétail vers les pays étrangers conformément à la réglementation en vigueur.
            Tous les documents requis doivent être fournis pour le traitement de votre demande.
          </p>
        </div>

        <div className="flex space-x-4 pt-4">
          <button
            type="button"
            onClick={onPrevious}
            className="flex-1 py-3 px-6 border-2 border-gray-300 text-gray-700 rounded-lg font-semibold hover:border-gray-400 transition-colors"
          >
            ← Précédent
          </button>
          <button
            type="submit"
            disabled={!isFormValid()}
            className={`flex-1 py-3 rounded-lg font-semibold text-white transition-colors
              ${isFormValid() 
                ? 'bg-green-600 hover:bg-green-700' 
                : 'bg-gray-400 cursor-not-allowed'
              }`}
          >
            Suivant
          </button>
        </div>
      </form>
    </div>
  );
}