import React from 'react';
import { ArrowLeft, MapPin, Calendar as CalendarIcon, Filter } from 'lucide-react';
import { JOB_EVENTS } from '../constants';

interface EventsProps {
  onBack: () => void;
}

const Events: React.FC<EventsProps> = ({ onBack }) => {
  return (
    <div className="flex flex-col h-full bg-slate-50">
      <div className="bg-white p-4 flex items-center justify-between shadow-sm sticky top-0 z-10">
        <div className="flex items-center gap-4">
           <button onClick={onBack} className="p-2 hover:bg-slate-100 rounded-full transition-colors">
            <ArrowLeft size={24} className="text-slate-600" />
          </button>
          <h1 className="text-xl font-bold text-slate-800">Eventos</h1>
        </div>
        <button className="p-2 text-slate-400 hover:text-purple-600 transition-colors">
          <Filter size={20} />
        </button>
      </div>

      <div className="p-6 space-y-6 overflow-y-auto pb-24">
        <div className="flex gap-2 overflow-x-auto pb-2 no-scrollbar">
          <span className="bg-purple-600 text-white px-4 py-1.5 rounded-full text-sm font-medium whitespace-nowrap shadow-md shadow-purple-200">Todos</span>
          <span className="bg-white text-slate-600 border border-slate-200 px-4 py-1.5 rounded-full text-sm font-medium whitespace-nowrap">Ferias</span>
          <span className="bg-white text-slate-600 border border-slate-200 px-4 py-1.5 rounded-full text-sm font-medium whitespace-nowrap">Talleres</span>
          <span className="bg-white text-slate-600 border border-slate-200 px-4 py-1.5 rounded-full text-sm font-medium whitespace-nowrap">Online</span>
        </div>

        {JOB_EVENTS.map(event => (
          <div key={event.id} className="bg-white rounded-2xl overflow-hidden shadow-sm border border-slate-100 hover:shadow-md transition-shadow">
            <div className="h-32 w-full relative">
              <img src={event.image} alt={event.title} className="w-full h-full object-cover" />
              <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold text-purple-700 shadow-sm">
                {event.type}
              </div>
            </div>
            <div className="p-5">
              <h3 className="font-bold text-lg text-slate-800 mb-3 leading-tight">{event.title}</h3>
              <div className="flex flex-col gap-2 text-sm text-slate-500">
                <div className="flex items-center gap-2">
                  <CalendarIcon size={16} className="text-teal-500" />
                  <span>{event.date}</span>
                </div>
                <div className="flex items-center gap-2">
                  <MapPin size={16} className="text-teal-500" />
                  <span>{event.location}</span>
                </div>
              </div>
              <button className="mt-4 w-full py-2 bg-purple-50 text-purple-700 font-semibold rounded-lg text-sm hover:bg-purple-100 transition-colors">
                Ver Detalles
              </button>
            </div>
          </div>
        ))}

        <div className="text-center p-6 bg-purple-50 rounded-2xl border-dashed border-2 border-purple-200">
           <p className="text-purple-600 font-medium">¿Organizas un evento?</p>
           <button className="text-sm text-purple-500 underline mt-1">Contáctanos para publicarlo</button>
        </div>
      </div>
    </div>
  );
};

export default Events;