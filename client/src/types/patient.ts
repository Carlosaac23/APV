export interface Patient {
  _id: string;
  name: string;
  owner: string;
  email: string;
  discharged: string;
  symptoms: string;
  veterinarian?: string;
}

export type PatientInput = Omit<Patient, '_id' | 'veterinarian'> & {
  id: string | null;
};
