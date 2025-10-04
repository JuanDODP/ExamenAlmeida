export interface Course {
  id: string;
  name: string;
  duration: number; // por horas 
  level: 'Básico' | 'Intermedio' | 'Avanzado';
  quarter: number; // cuatrimestre
}
