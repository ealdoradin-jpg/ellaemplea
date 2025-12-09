import React from 'react';
import { ArrowLeft, CheckCircle, MapPin, Search } from 'lucide-react';
import { SAFE_COMPANIES } from '../constants';

interface CompaniesProps {
  onBack: () => void;
}

const Companies: React.FC<CompaniesProps> = ({ onBack }) => {
  return (
    <div className="flex flex-col h-full bg-slate-50">
       <div className="bg-white p-4 shadow-sm sticky top-0 z-10 space-y-4">
        <div className="flex items-center gap-4">
          <button onClick={onBack} className="p-2 hover:bg-slate-100 rounded-full transition-colors">
            <ArrowLeft size={24} className="text-slate-600" />
          </button>
          <h1 className="text-xl font-bold text-slate-800">Empresas Seguras</h1>
        </div>
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
          <input 
            type="text" 
            placeholder="Buscar por sector o nombre..." 
            className="w-full pl-10 pr-4 py-2.5 bg-slate-100 rounded-xl text-sm focus:ring-2 focus:ring-purple-200 outline-none"
          />
        </div>
      </div>

      <div className="p-6 space-y-4 overflow-y-auto pb-24">
        <div className="bg-teal-50 border border-teal-100 p-4 rounded-xl flex gap-3">
          <CheckCircle className="text-teal-600 shrink-0" size={24} />
          <div>
            <h3 className="font-bold text-teal-800 text-sm">Verificado por EllaEmplea</h3>
            <p className="text-xs text-teal-700 mt-1">Todas las empresas listadas han firmado nuestro compromiso de igualdad salarial y cero tolerancia al acoso.</p>
          </div>
        </div>

        {SAFE_COMPANIES.map(company => (
          <div key={company.id} className="bg-white p-5 rounded-2xl shadow-sm border border-slate-100 flex gap-4 hover:shadow-md transition-all">
            <img src={company.logo} alt={company.name} className="w-16 h-16 rounded-xl object-cover bg-slate-100" />
            <div className="flex-1">
              <h3 className="font-bold text-slate-800">{company.name}</h3>
              <p className="text-sm text-slate-500 mb-2">{company.sector}</p>
              
              <div className="flex items-center gap-1 text-xs text-slate-400 mb-3">
                <MapPin size={12} />
                {company.location}
              </div>

              <div className="flex flex-wrap gap-2">
                {company.badges.map((badge, idx) => (
                  <span key={idx} className="bg-purple-50 text-purple-700 text-[10px] font-bold px-2 py-1 rounded-md uppercase tracking-wider">
                    {badge}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Companies;