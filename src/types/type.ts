export type Gender = 'Male' | 'Female' | 'Other';

export interface Client {
  id: string;
  fullName: string;
  age: number;
  gender: Gender;
  weight: number; // in kg
  height: number; // in cm
  startDate: string; // YYYY-MM-DD
  endDate?: string; // YYYY-MM-DD
  goal: string;
  plan?: string;
  notes?: string;
}
