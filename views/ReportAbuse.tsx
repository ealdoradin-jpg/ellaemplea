import React, { useState } from 'react';
import { ArrowLeft, ShieldAlert, Lock, Info, Send } from 'lucide-react';
import { Input, TextArea } from '../components/Input';
import Button from '../components/Button';

interface ReportAbuseProps {
  onBack: () => void;
}

const ReportAbuse: React.FC<ReportAbuseProps> = ({ onBack }) => {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real app, this would send encrypted data to a secure server
    setTimeout(() => setSubmitted(true), 1000);
  };

  if (submitted) {
    return (
      <div className="h-full flex flex-col items-center justify-center p-8 bg-slate-50 text-center">
        <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mb-6">
          <ShieldAlert size={40} className="text-green-600" />
        </div>
        <h2 className="text-2xl font-bold text-slate-800 mb-2">Reporte Recibido</h2>
        <p className="text-slate-600 mb-8">
          Tu reporte ha sido enviado de forma segura y anónima. Nuestro equipo especializado revisará el caso y tomará las acciones necesarias.
        </p>
        <Button onClick={onBack} variant="primary">Volver al Inicio</Button>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full bg-slate-50">
      <div className="bg-red-50 border-b border-red-100 p-4 sticky top-0 z-10">
        <div className="flex items-center gap-4 mb-2">
           <button onClick={onBack} className="p-2 hover:bg-red-100 rounded-full transition-colors">
            <ArrowLeft size={24} className="text-red-700" />
          </button>
          <h1 className="text-xl font-bold text-red-700">Reportar Abuso</h1>
        </div>
        <p className="text-xs text-red-600 flex items-center gap-1">
          <Lock size={12} /> Este formulario es confidencial y seguro.
        </p>
      </div>

      <div className="p-6 overflow-y-auto pb-24">
        <div className="bg-orange-50 border border-orange-200 p-4 rounded-xl mb-6 flex gap-3">
          <Info className="text-orange-500 shrink-0" size={24} />
          <p className="text-xs text-orange-800">
            Si te encuentras en peligro inmediato, por favor llama a los servicios de emergencia locales (911) o sal del lugar inmediatamente.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-4">
            <h2 className="font-semibold text-slate-700">Detalles del Incidente</h2>
            <Input label="Empresa / Organización" placeholder="Nombre del lugar" />
            <Input label="Fecha del incidente" type="date" />
            <div className="mb-4">
              <label className="block text-sm font-medium text-slate-700 mb-1">Tipo de Incidente</label>
              <select className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-red-500 focus:ring-2 focus:ring-red-200 outline-none bg-white">
                <option>Acoso Laboral</option>
                <option>Discriminación de Género</option>
                <option>Brecha Salarial Injustificada</option>
                <option>Maltrato Verbal/Psicológico</option>
                <option>Otro</option>
              </select>
            </div>
            <TextArea 
              label="Descripción de los hechos" 
              placeholder="Describe lo sucedido con el mayor detalle posible..."
              rows={5}
            />
          </div>

          <div className="space-y-4">
             <h2 className="font-semibold text-slate-700">Contacto (Opcional)</h2>
             <p className="text-xs text-slate-500 -mt-3 mb-2">Puedes dejar esto en blanco para un reporte 100% anónimo.</p>
             <Input label="Tu Email o Teléfono" placeholder="Para dar seguimiento..." />
          </div>

          <Button type="submit" variant="danger" className="flex items-center justify-center gap-2">
            <Send size={20} /> Enviar Reporte Seguro
          </Button>
        </form>
      </div>
    </div>
  );
};

export default ReportAbuse;