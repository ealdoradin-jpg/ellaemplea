export enum ViewName {
  HOME = 'HOME',
  CREATE_CV = 'CREATE_CV',
  EVENTS = 'EVENTS',
  COMPANIES = 'COMPANIES',
  REPORT_ABUSE = 'REPORT_ABUSE'
}

export interface JobEvent {
  id: string;
  title: string;
  date: string;
  location: string;
  type: 'Feria' | 'Taller' | 'Capacitación';
  image: string;
}

export interface Company {
  id: string;
  name: string;
  sector: string;
  location: string;
  badges: string[];
  logo: string;
}

export interface CVData {
  fullName: string;
  education: string;
  experience: string;
  skills: string;
  generatedSummary: string;
}
