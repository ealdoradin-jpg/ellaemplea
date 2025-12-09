import React from 'react';
import { ViewName } from '../types';
import { Briefcase, Calendar, ShieldCheck, AlertTriangle, User, ArrowRight } from 'lucide-react';

interface HomeProps {
  onNavigate: (view: ViewName) => void;
}

const Home: React.FC<HomeProps> = ({ onNavigate }) => {
  return (
    <div className="flex flex-col h-full">
      {/* Header Section */}
      <div className="bg-purple-600 text-white p-8 rounded-b-[2.5rem] shadow-xl mb-6 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-white opacity-10 rounded-full -mr-10 -mt-10 blur-2xl"></div>
        <div className="absolute bottom-0 left-0 w-24 h-24 bg-teal-400 opacity-20 rounded-full -ml-10 -mb-10 blur-xl"></div>
        
        <div className="flex justify-between items-center mb-6">
          <div>
            <h1 className="text-3xl font-bold">Hola, Amiga 👋</h1>
            <p className="text-purple-100 mt-1">Tu futuro comienza hoy.</p>
          </div>
          <div className="h-12 w-12 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm">
            <User size={24} />
          </div>
        </div>

        <div className="bg-white/10 backdrop-blur-md p-4 rounded-xl border border-white/20">
          <p className="text-sm font-medium mb-1">Tu progreso</p>
          <div className="w-full bg-purple-900/30 rounded-full h-2 mb-2">
            <div className="bg-teal-400 h-2 rounded-full" style={{ width: '65%' }}></div>
          </div>
          <p className="text-xs text-purple-100">CV completado al 65%</p>
        </div>
      </div>

      {/* Main Grid Navigation */}
      <div className="flex-1 px-6 pb-24 overflow-y-auto">
        <h2 className="text-lg font-bold text-slate-800 mb-4">¿Qué quieres hacer hoy?</h2>
        
        <div className="grid grid-cols-2 gap-4">
          <button 
            onClick={() => onNavigate(ViewName.CREATE_CV)}
            className="bg-white p-5 rounded-2xl shadow-sm border border-slate-100 flex flex-col items-center justify-center gap-3 active:scale-95 transition-transform hover:shadow-md"
          >
            <div className="h-12 w-12 bg-purple-100 text-purple-600 rounded-full flex items-center justify-center">
              <Briefcase size={24} />
            </div>
            <span className="font-semibold text-slate-700">Crear mi CV</span>
          </button>

          <button 
            onClick={() => onNavigate(ViewName.EVENTS)}
            className="bg-white p-5 rounded-2xl shadow-sm border border-slate-100 flex flex-col items-center justify-center gap-3 active:scale-95 transition-transform hover:shadow-md"
          >
            <div className="h-12 w-12 bg-teal-100 text-teal-600 rounded-full flex items-center justify-center">
              <Calendar size={24} />
            </div>
            <span className="font-semibold text-slate-700">Eventos</span>
          </button>

          <button 
            onClick={() => onNavigate(ViewName.COMPANIES)}
            className="bg-white p-5 rounded-2xl shadow-sm border border-slate-100 flex flex-col items-center justify-center gap-3 active:scale-95 transition-transform hover:shadow-md"
          >
            <div className="h-12 w-12 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center">
              <ShieldCheck size={24} />
            </div>
            <span className="font-semibold text-slate-700">Empresas Seguras</span>
          </button>

          <button 
            onClick={() => onNavigate(ViewName.REPORT_ABUSE)}
            className="bg-white p-5 rounded-2xl shadow-sm border border-slate-100 flex flex-col items-center justify-center gap-3 active:scale-95 transition-transform hover:shadow-md"
          >
            <div className="h-12 w-12 bg-red-100 text-red-600 rounded-full flex items-center justify-center">
              <AlertTriangle size={24} />
            </div>
            <span className="font-semibold text-slate-700">Reportar Abuso</span>
          </button>
        </div>

        {/* Featured Card */}
        <div className="mt-6 bg-gradient-to-r from-teal-500 to-emerald-500 p-5 rounded-2xl text-white shadow-lg relative overflow-hidden">
           <div className="relative z-10">
             <h3 className="font-bold text-lg mb-1">Consejo del día</h3>
             <p className="text-teal-50 text-sm mb-3">La confianza es tu mejor habilidad. Cree en ti misma.</p>
             <button className="text-xs bg-white/20 hover:bg-white/30 px-3 py-1 rounded-full flex items-center gap-1 transition-colors">
               Leer más <ArrowRight size={12} />
             </button>
           </div>
           <div className="absolute right-[-20px] bottom-[-20px] opacity-20 rotate-12">
             <Briefcase size={100} />
           </div>
        </div>
      </div>
    </div>
  );
};

export default Home;