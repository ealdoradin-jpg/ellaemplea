import React, { useState } from 'react';
import { ArrowLeft, Sparkles, Download, Wand2 } from 'lucide-react';
import { ViewName, CVData } from '../types';
import { Input, TextArea } from '../components/Input';
import Button from '../components/Button';
import { generateProfessionalSummary } from '../services/geminiService';

interface CreateCVProps {
  onBack: () => void;
}

const CreateCV: React.FC<CreateCVProps> = ({ onBack }) => {
  const [formData, setFormData] = useState<CVData>({
    fullName: '',
    education: '',
    experience: '',
    skills: '',
    generatedSummary: ''
  });
  const [isGenerating, setIsGenerating] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleGenerateSummary = async () => {
    if (!formData.education || !formData.skills) {
      setError("Por favor completa al menos Educación y Habilidades para usar la IA.");
      return;
    }
    setError(null);
    setIsGenerating(true);
    try {
      const summary = await generateProfessionalSummary(formData);
      setFormData(prev => ({ ...prev, generatedSummary: summary }));
    } catch (err) {
      setError("Error al conectar con el asistente inteligente. Intenta de nuevo.");
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="flex flex-col h-full bg-slate-50">
      <div className="bg-white p-4 flex items-center gap-4 shadow-sm sticky top-0 z-10">
        <button onClick={onBack} className="p-2 hover:bg-slate-100 rounded-full transition-colors">
          <ArrowLeft size={24} className="text-slate-600" />
        </button>
        <h1 className="text-xl font-bold text-slate-800">Crear mi CV</h1>
      </div>

      <div className="flex-1 overflow-y-auto p-6 space-y-6 pb-32">
        <section className="space-y-4">
          <div className="flex items-center gap-2 mb-2">
            <span className="bg-purple-100 text-purple-700 text-xs font-bold px-2 py-1 rounded">Paso 1</span>
            <h2 className="text-lg font-semibold text-slate-700">Datos Personales</h2>
          </div>
          <Input 
            label="Nombre Completo" 
            name="fullName" 
            placeholder="Ej. Ana García" 
            value={formData.fullName}
            onChange={handleInputChange}
          />
        </section>

        <section className="space-y-4">
          <div className="flex items-center gap-2 mb-2">
            <span className="bg-purple-100 text-purple-700 text-xs font-bold px-2 py-1 rounded">Paso 2</span>
            <h2 className="text-lg font-semibold text-slate-700">Formación y Experiencia</h2>
          </div>
          <Input 
            label="Nivel de Estudios / Carrera" 
            name="education" 
            placeholder="Ej. Licenciatura en Administración, Cursando último año"
            value={formData.education}
            onChange={handleInputChange}
          />
          <TextArea 
            label="Experiencia Laboral (si tienes)" 
            name="experience" 
            placeholder="Ej. Prácticas en empresa X, Voluntariado en Y..."
            value={formData.experience}
            onChange={handleInputChange}
          />
        </section>

        <section className="space-y-4">
          <div className="flex items-center gap-2 mb-2">
            <span className="bg-purple-100 text-purple-700 text-xs font-bold px-2 py-1 rounded">Paso 3</span>
            <h2 className="text-lg font-semibold text-slate-700">Habilidades</h2>
          </div>
          <TextArea 
            label="Tus Habilidades" 
            name="skills" 
            placeholder="Ej. Liderazgo, Excel, Trabajo en equipo, Inglés Básico"
            value={formData.skills}
            onChange={handleInputChange}
          />
        </section>

        <section className="bg-gradient-to-br from-purple-50 to-indigo-50 p-6 rounded-2xl border border-purple-100 relative overflow-hidden">
          <div className="absolute top-0 right-0 p-4 opacity-10">
             <Sparkles size={100} className="text-purple-600" />
          </div>
          
          <div className="relative z-10">
            <h3 className="flex items-center gap-2 text-purple-800 font-bold mb-2">
              <Wand2 size={20} /> Asistente IA
            </h3>
            <p className="text-sm text-purple-700 mb-4">
              Déjanos redactar un perfil profesional impactante basado en tus datos anteriores.
            </p>
            
            {formData.generatedSummary ? (
              <div className="bg-white p-4 rounded-xl border border-purple-200 shadow-sm mb-4">
                 <p className="text-slate-700 text-sm leading-relaxed">{formData.generatedSummary}</p>
              </div>
            ) : null}

            {error && (
              <p className="text-red-500 text-xs mb-3 bg-red-50 p-2 rounded">{error}</p>
            )}

            <Button 
              variant="primary" 
              onClick={handleGenerateSummary} 
              isLoading={isGenerating}
              className="text-sm"
            >
              {formData.generatedSummary ? 'Regenerar Resumen' : 'Generar Perfil con IA'}
            </Button>
          </div>
        </section>
      </div>

      <div className="fixed bottom-0 left-0 right-0 p-4 bg-white border-t border-slate-100">
        <Button variant="secondary" className="flex items-center justify-center gap-2">
          <Download size={20} /> Descargar PDF
        </Button>
      </div>
    </div>
  );
};

export default CreateCV;