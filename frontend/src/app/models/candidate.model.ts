export interface Candidate {
  _id?: string;
  name: string;
  surname: string;
  seniority: 'junior' | 'senior';
  years: number;
  availability: boolean;
  createdAt?: Date;
  updatedAt?: Date;
}

export interface CandidateFormData {
  name: string;
  surname: string;
  file: File | null;
}
