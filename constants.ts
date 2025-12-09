import { JobEvent, Company } from './types';

export const JOB_EVENTS: JobEvent[] = [
  {
    id: '1',
    title: 'Networking | Maestría en Gerencia de Servicios de Salud',
    date: '11 de Diciembre - 19:00 a 22:00',
    location: 'ESAN Graduate School of Business, Surco, Lima',
    type: 'Capacitación',
    image: 'https://picsum.photos/400/200?random=4'
  },
  {
    id: '2',
    title: 'IMPULSAMAX LIVE 2026',
    date: '17 de Enero - 7:00 PM a 9:00 PM',
    location: 'DoubleTree by Hilton, Miraflores, Lima',
    type: 'Taller',
    image: 'https://picsum.photos/400/200?random=5'
  }
];

export const SAFE_COMPANIES: Company[] = [
  {
    id: '1',
    name: 'I.E.P Pequeñas Manitos Kids',
    sector: 'Educación',
    location: 'Victor Castro Iglesias 1149, SJM, Lima',
    badges: ['Cuidado Infantil', 'Buen Trato'],
    logo: 'https://picsum.photos/100/100?random=10'
  },
  {
    id: '2',
    name: 'Arikapuy',
    sector: 'Textil y Artesanía',
    location: 'Villa El Salvador, Lima',
    badges: ['Comercio Justo', 'Mujeres Emprendedoras'],
    logo: 'https://picsum.photos/100/100?random=11'
  }
];